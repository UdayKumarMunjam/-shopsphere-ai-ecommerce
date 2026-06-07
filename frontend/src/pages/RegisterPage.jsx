import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  Eye,
  EyeOff,
  ShoppingBag,
} from "lucide-react";

import toast from "react-hot-toast";

import useAuthStore from "../store/useAuthStore";

function RegisterPage() {
  const navigate = useNavigate();

  const register = useAuthStore(
    (state) => state.register
  );

  const loading = useAuthStore(
    (state) => state.loading
  );

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      setError("");

      if (
        !formData.name ||
        !formData.email ||
        !formData.password
      ) {
        const message =
          "Please fill all fields";

        setError(message);
        toast.error(message);

        return;
      }

      if (
        formData.password.length <
        6
      ) {
        const message =
          "Password must be at least 6 characters";

        setError(message);
        toast.error(message);

        return;
      }

      const result =
        await register(formData);

      if (result.success) {
        toast.success(
          "Account Created Successfully"
        );

        navigate("/");
      } else {
        setError(
          result.message ||
            "Registration Failed"
        );

        toast.error(
          result.message ||
            "Registration Failed"
        );
      }
    };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        {/* Logo */}

        <div className="text-center mb-8">

          <div className="flex justify-center mb-3">
            <div className="bg-blue-600 text-white p-3 rounded-xl">
              <ShoppingBag size={28} />
            </div>
          </div>

          <h1 className="text-3xl font-bold">
            ShopSphere
          </h1>

          <p className="text-gray-500 mt-2">
            Create your account
          </p>

        </div>

        {/* Card */}

        <div className="bg-white border rounded-2xl p-8 shadow-sm">

          <h2 className="text-2xl font-bold text-center mb-2">
            Create Account
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Start shopping today
          </p>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <form
            onSubmit={
              handleSubmit
            }
            className="space-y-4"
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={
                formData.email
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            />

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
                className="w-full border rounded-lg px-4 py-3 pr-12 outline-none focus:border-blue-500"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-3.5 text-gray-500"
              >
                {showPassword ? (
                  <EyeOff
                    size={18}
                  />
                ) : (
                  <Eye
                    size={18}
                  />
                )}
              </button>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

          </form>

          <p className="text-center mt-6 text-gray-600">

            Already have an account?

            <Link
              to="/login"
              className="text-blue-600 font-medium ml-1"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default RegisterPage;