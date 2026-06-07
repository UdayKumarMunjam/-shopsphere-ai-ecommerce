import { create } from "zustand";

import toast from "react-hot-toast";

import api from "../services/axios";

const useProductStore = create(
  (set) => ({
    products: [],
    featuredProducts: [],
    product: null,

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
        const message =
          error.response?.data
            ?.message ||
          "Failed to load products";

        set({
          loading: false,
          error: message,
        });

        toast.error(message);
      }
    },

    fetchProduct: async (id) => {
      try {
        set({
          loading: true,
          error: null,
        });

        const res =
          await api.get(
            `/products/${id}`
          );

        set({
          product:
            res.data.product,
          loading: false,
        });
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "Product not found";

        set({
          loading: false,
          error: message,
        });

        toast.error(message);
      }
    },

    searchProducts: async (
      search
    ) => {
      try {
        set({
          loading: true,
          error: null,
        });

        const res =
          await api.get(
            `/products?search=${search}`
          );

        set({
          products:
            res.data.products ||
            [],
          loading: false,
        });
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "Search failed";

        set({
          loading: false,
          error: message,
        });

        toast.error(message);
      }
    },

    filterByCategory:
      async (category) => {
        try {
          set({
            loading: true,
          });

          const res =
            await api.get(
              `/products?category=${category}`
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
          });
        }
      },

    clearProduct: () => {
      set({
        product: null,
      });
    },

    clearError: () => {
      set({
        error: null,
      });
    },
  })
);

export default useProductStore;