import { create } from "zustand";
import toast from "react-hot-toast";
import api from "../services/axios";

const useOrderStore = create((set) => ({
  orders: [],
  order: null,

  loading: false,
  error: null,

  createOrder: async (orderData) => {
    try {
      set({
        loading: true,
        error: null,
      });

      const res = await api.post(
        "/orders",
        orderData
      );

      set({
        loading: false,
      });

      toast.success(
        "Order placed successfully"
      );

      return {
        success: true,
        order: res.data.order,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to place order";

      set({
        loading: false,
        error: message,
      });

      toast.error(message);

      return {
        success: false,
        message,
      };
    }
  },

  fetchOrders: async () => {
    try {
      set({
        loading: true,
        error: null,
      });

      const res = await api.get(
        "/orders/my-orders"
      );

      set({
        orders:
          res.data.orders || [],
        loading: false,
      });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to fetch orders";

      set({
        loading: false,
        error: message,
      });

      toast.error(message);
    }
  },

  fetchOrderById: async (id) => {
    try {
      set({
        loading: true,
        error: null,
      });

      const res = await api.get(
        `/orders/${id}`
      );

      set({
        order: res.data.order,
        loading: false,
      });

      return {
        success: true,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Order not found";

      set({
        loading: false,
        error: message,
      });

      toast.error(message);

      return {
        success: false,
        message,
      };
    }
  },

  clearOrder: () => {
    set({
      order: null,
    });
  },

  clearError: () => {
    set({
      error: null,
    });
  },
}));

export default useOrderStore;