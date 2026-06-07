import { create } from "zustand";
import api from "../services/axios";

const useAdminStore = create(
  (set) => ({
    products: [],
    loading: false,
    error: null,

    fetchProducts: async () => {
      try {
        set({
          loading: true,
          error: null,
        });

        const res =
          await api.get(
            "/products"
          );

        set({
          products:
            res.data.products ||
            [],
          loading: false,
        });
      } catch (error) {
        set({
          loading: false,
          error:
            error.response?.data
              ?.message ||
            "Failed to fetch products",
        });
      }
    },

    createProduct: async (
      productData
    ) => {
      try {
        set({
          loading: true,
        });

        const res =
          await api.post(
            "/products",
            productData
          );

        set((state) => ({
          products: [
            res.data.product,
            ...state.products,
          ],
          loading: false,
        }));

        return {
          success: true,
        };
      } catch (error) {
        set({
          loading: false,
        });

        console.error(
          "CREATE PRODUCT ERROR:",
          error.response?.data
        );

        return {
          success: false,
          message:
            error.response?.data
              ?.message ||
            "Failed to create product",
        };
      }
    },

    deleteProduct: async (
      id
    ) => {
      try {
        await api.delete(
          `/products/${id}`
        );

        set((state) => ({
          products:
            state.products.filter(
              (product) =>
                product._id !==
                id
            ),
        }));

        return {
          success: true,
        };
      } catch (error) {
        return {
          success: false,
          message:
            error.response?.data
              ?.message,
        };
      }
    },
  })
);

export default useAdminStore;