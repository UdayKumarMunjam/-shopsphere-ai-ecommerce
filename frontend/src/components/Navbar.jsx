import { useEffect, useState } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Package,
  Bot,
  LogOut,
  LayoutDashboard,
  Home,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import useAuthStore from "../store/useAuthStore";
import useCartStore from "../store/useCartStore";
import useProductStore from "../store/useProductStore";

function Navbar() {
  const navigate = useNavigate();

  const { user, logout } =
    useAuthStore();

  const {
    cart,
    fetchCart,
  } = useCartStore();

  const searchProducts =
    useProductStore(
      (state) =>
        state.searchProducts
    );

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user]);

  const cartCount =
    cart?.items?.reduce(
      (total, item) =>
        total + item.quantity,
      0
    ) || 0;

  const handleSearch =
    async (e) => {
      e.preventDefault();

      if (!search.trim()) return;

      await searchProducts(
        search
      );

      navigate("/products");

      setSearch("");
    };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-4">

        <div className="h-16 flex items-center justify-between gap-4">

          {/* Logo */}

          <Link
            to="/"
            className="text-2xl font-bold flex items-center"
          >
            <span className="text-blue-600">
              Shop
            </span>
            Sphere
          </Link>

          {/* Search */}

          <form
            onSubmit={
              handleSearch
            }
            className="hidden md:flex flex-1 max-w-xl"
          >
            <div className="relative w-full">

              <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl outline-none focus:border-blue-500"
              />

            </div>
          </form>

          {/* Navigation */}

          <div className="flex items-center gap-5">

            {/* Home */}

            <Link
              to="/"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
            >
              <Home size={20} />
              Home
            </Link>

            {/* Products */}

            <Link
              to="/products"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
            >
              <ShoppingCart size={20} />
              Products
            </Link>

            {/* Admin */}

            {user?.role ===
              "admin" && (
              <Link
                to="/admin"
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
              >
                <LayoutDashboard
                  size={20}
                />
                Admin
              </Link>
            )}

            {/* Orders */}

            {user && (
              <Link
                to="/orders"
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
              >
                <Package
                  size={20}
                />
                Orders
              </Link>
            )}

            {/* AI */}

            {user && (
              <Link
                to="/ai"
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
              >
                <Bot
                  size={20}
                />
                AI
              </Link>
            )}

            {/* Cart */}

            {user && (
              <Link
                to="/cart"
                className="relative text-gray-700 hover:text-blue-600"
              >
                <ShoppingCart
                  size={24}
                />

                {cartCount >
                  0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs min-w-[18px] h-[18px] rounded-full flex items-center justify-center">
                    {
                      cartCount
                    }
                  </span>
                )}
              </Link>
            )}

            {/* User */}

            {user ? (
              <div className="flex items-center gap-3">

                <div>

                  <p className="text-sm font-medium">
                    {user.name}
                  </p>

                  <p className="text-xs text-gray-500 capitalize">
                    {user.role}
                  </p>

                </div>

                <button
                  onClick={logout}
                  className="text-gray-700 hover:text-red-500"
                >
                  <LogOut
                    size={20}
                  />
                </button>

              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
              >
                <User
                  size={18}
                />
                Login
              </Link>
            )}

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;