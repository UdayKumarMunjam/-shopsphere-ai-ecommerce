import { create } from "zustand";

import toast from "react-hot-toast";

import api from "../services/axios";

const useCartStore = create(
  (set, get) => ({
    cart: {
      items: [],
    },

    loading: false,
    error: null,

    fetchCart: async () => {
      try {
        set({
          loading: true,
          error: null,
        });

        const res =
          await api.get("/cart");

        set({
          cart:
            res.data.cart || {
              items: [],
            },
          loading: false,
        });
      } catch (error) {
        set({
          loading: false,
          error:
            error.response?.data
              ?.message ||
            "Failed to load cart",
        });
      }
    },

    addToCart: async (
      productId,
      quantity = 1
    ) => {
      try {
        await api.post(
          "/cart/add",
          {
            productId,
            quantity,
          }
        );

        await get().fetchCart();

        toast.success(
          "Added to cart"
        );

        return {
          success: true,
        };
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "Failed to add item";

        toast.error(message);

        return {
          success: false,
          message,
        };
      }
    },

    updateCartItem: async (
      productId,
      quantity
    ) => {
      try {
        await api.put(
          `/cart/update/${productId}`,
          {
            quantity,
          }
        );

        await get().fetchCart();

        toast.success(
          "Cart updated"
        );

        return {
          success: true,
        };
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "Failed to update cart";

        toast.error(message);

        return {
          success: false,
          message,
        };
      }
    },

    removeFromCart: async (
      productId
    ) => {
      try {
        await api.delete(
          `/cart/remove/${productId}`
        );

        await get().fetchCart();

        toast.success(
          "Item removed"
        );

        return {
          success: true,
        };
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "Failed to remove item";

        toast.error(message);

        return {
          success: false,
          message,
        };
      }
    },

    clearCart: async () => {
      try {
        await api.delete(
          "/cart/clear"
        );

        set({
          cart: {
            items: [],
          },
        });

        toast.success(
          "Cart cleared"
        );

        return {
          success: true,
        };
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "Failed to clear cart";

        toast.error(message);

        return {
          success: false,
          message,
        };
      }
    },

    getCartCount: () => {
      const cart =
        get().cart;

      return (
        cart?.items?.reduce(
          (total, item) =>
            total +
            item.quantity,
          0
        ) || 0
      );
    },

    getCartTotal: () => {
      const cart =
        get().cart;

      return (
        cart?.items?.reduce(
          (total, item) =>
            total +
            item.product.price *
              item.quantity,
          0
        ) || 0
      );
    },

    clearError: () => {
      set({
        error: null,
      });
    },
  })
);

export default useCartStore;