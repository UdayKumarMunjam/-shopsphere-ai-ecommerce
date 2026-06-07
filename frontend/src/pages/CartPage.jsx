import { useEffect } from "react";

import { Link } from "react-router-dom";

import toast from "react-hot-toast";

import useCartStore from "../store/useCartStore";

import Loader from "../components/Loader";

function CartPage() {
  const {
    cart,
    loading,
    fetchCart,
    removeFromCart,
    clearCart,
  } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove =
    async (productId) => {
      const result =
        await removeFromCart(
          productId
        );

      if (result.success) {
        toast.success(
          "Item removed"
        );
      } else {
        toast.error(
          result.message
        );
      }
    };

  const handleClearCart =
    async () => {
      const confirmed =
        window.confirm(
          "Clear entire cart?"
        );

      if (!confirmed) return;

      const result =
        await clearCart();

      if (result.success) {
        toast.success(
          "Cart cleared"
        );
      } else {
        toast.error(
          result.message
        );
      }
    };

  if (loading) {
    return <Loader />;
  }

  if (
    !cart ||
    !cart.items ||
    cart.items.length === 0
  ) {
    return (
      <div className="max-w-5xl mx-auto p-6">

        <div className="bg-white border rounded-2xl p-12 text-center">

          <h2 className="text-3xl font-bold mb-3">
            Your Cart Is Empty
          </h2>

          <p className="text-gray-500 mb-6">
            Add products to continue shopping.
          </p>

          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
          >
            Continue Shopping
          </Link>

        </div>

      </div>
    );
  }

  const total =
    cart.items.reduce(
      (sum, item) =>
        sum +
        item.product.price *
          item.quantity,
      0
    );

  const itemCount =
    cart.items.reduce(
      (sum, item) =>
        sum + item.quantity,
      0
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Cart Items */}

        <div className="lg:col-span-2 space-y-4">

          {cart.items.map(
            (item) => (
              <div
                key={
                  item.product._id
                }
                className="bg-white border rounded-2xl p-4 flex gap-4"
              >
                <img
                  src={
                    item.product
                      ?.images?.[0]
                      ?.url ||
                    "https://via.placeholder.com/150"
                  }
                  alt={
                    item.product.title
                  }
                  className="w-24 h-24 object-cover rounded-xl border"
                />

                <div className="flex-1">

                  <h3 className="font-semibold text-lg">
                    {
                      item.product
                        .title
                    }
                  </h3>

                  <p className="text-sm text-gray-500">
                    {
                      item.product
                        .brand
                    }
                  </p>

                  <p className="font-bold mt-2">
                    ₹
                    {
                      item.product
                        .price
                    }
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Quantity:
                    {" "}
                    {
                      item.quantity
                    }
                  </p>

                  <p className="text-sm text-gray-500">
                    Subtotal:
                    {" "}
                    ₹
                    {(
                      item.product
                        .price *
                      item.quantity
                    ).toFixed(2)}
                  </p>

                </div>

                <button
                  onClick={() =>
                    handleRemove(
                      item.product
                        ._id
                    )
                  }
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  Remove
                </button>

              </div>
            )
          )}

        </div>

        {/* Summary */}

        <div>

          <div className="bg-white border rounded-2xl p-6 sticky top-24">

            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>
                Items
              </span>

              <span>
                {itemCount}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span>
                Shipping
              </span>

              <span>
                Free
              </span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between text-xl font-bold">
              <span>
                Total
              </span>

              <span>
                ₹
                {total.toFixed(2)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="block text-center mt-6 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
            >
              Proceed To Checkout
            </Link>

            <button
              onClick={
                handleClearCart
              }
              className="w-full mt-3 border border-red-500 text-red-500 py-3 rounded-xl hover:bg-red-50"
            >
              Clear Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CartPage;