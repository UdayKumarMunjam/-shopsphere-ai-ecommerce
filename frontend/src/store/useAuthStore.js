import { create } from "zustand";

import toast from "react-hot-toast";

import api from "../services/axios";

const useAuthStore = create(
  (set, get) => ({
    user: null,

    token:
      localStorage.getItem(
        "token"
      ) || null,

    loading: false,

    register: async (data) => {
      try {
        set({
          loading: true,
        });

        const res =
          await api.post(
            "/auth/register",
            data
          );

        localStorage.setItem(
          "token",
          res.data.token
        );

        set({
          user: res.data.user,
          token:
            res.data.token,
          loading: false,
        });

        toast.success(
          "Account created successfully"
        );

        return {
          success: true,
        };
      } catch (error) {
        set({
          loading: false,
        });

        const message =
          error.response?.data
            ?.message ||
          "Registration failed";

        toast.error(message);

        return {
          success: false,
          message,
        };
      }
    },

    login: async (data) => {
      try {
        set({
          loading: true,
        });

        const res =
          await api.post(
            "/auth/login",
            data
          );

        localStorage.setItem(
          "token",
          res.data.token
        );

        set({
          user: res.data.user,
          token:
            res.data.token,
          loading: false,
        });

        toast.success(
          `Welcome ${res.data.user.name}`
        );

        return {
          success: true,
        };
      } catch (error) {
        set({
          loading: false,
        });

        const message =
          error.response?.data
            ?.message ||
          "Login failed";

        toast.error(message);

        return {
          success: false,
          message,
        };
      }
    },

    fetchProfile:
      async () => {
        try {
          const token =
            localStorage.getItem(
              "token"
            );

          if (!token) return;

          set({
            loading: true,
          });

          const res =
            await api.get(
              "/auth/profile"
            );

          set({
            user: res.data.user,
            loading: false,
          });
        } catch (error) {
          localStorage.removeItem(
            "token"
          );

          set({
            user: null,
            token: null,
            loading: false,
          });
        }
      },

    logout: () => {
      localStorage.removeItem(
        "token"
      );

      set({
        user: null,
        token: null,
      });

      toast.success(
        "Logged out successfully"
      );
    },

    updateUser: (userData) => {
      set({
        user: userData,
      });
    },

    isAdmin: () => {
      return (
        get().user?.role ===
        "admin"
      );
    },
  })
);

export default useAuthStore;