import { useState } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import useCartStore from "../store/useCartStore";
import useOrderStore from "../store/useOrderStore";

function CheckoutPage() {
  const navigate = useNavigate();

  const cart = useCartStore(
    (state) => state.cart
  );

  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  const createOrder = useOrderStore(
    (state) => state.createOrder
  );

  const loading = useOrderStore(
    (state) => state.loading
  );

  const [formData, setFormData] =
    useState({
      fullName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      country: "India",
      postalCode: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  if (
    !cart ||
    !cart.items ||
    cart.items.length === 0
  ) {
    return (
      <div className="max-w-4xl mx-auto p-6">

        <div className="bg-white border rounded-2xl p-12 text-center">

          <h2 className="text-2xl font-bold mb-3">
            Cart Is Empty
          </h2>

          <p className="text-gray-500">
            Add products before checkout.
          </p>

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

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      if (
        !formData.fullName ||
        !formData.phone ||
        !formData.address ||
        !formData.city ||
        !formData.state ||
        !formData.postalCode
      ) {
        toast.error(
          "Please fill all fields"
        );

        return;
      }

      const result =
        await createOrder(
          formData
        );

      if (result.success) {
        toast.success(
          "Order placed successfully"
        );

        await clearCart();

        navigate("/orders");
      } else {
        toast.error(
          result.message ||
            "Failed to place order"
        );
      }
    };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Shipping Form */}

        <form
          onSubmit={
            handleSubmit
          }
          className="bg-white border rounded-2xl p-6"
        >

          <h2 className="text-xl font-bold mb-6">
            Shipping Address
          </h2>

          <div className="space-y-4">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={
                formData.fullName
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl p-3"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={
                formData.phone
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl p-3"
            />

            <textarea
              name="address"
              placeholder="Address"
              rows="4"
              value={
                formData.address
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl p-3"
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={
                formData.city
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl p-3"
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={
                formData.state
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl p-3"
            />

            <input
              type="text"
              name="postalCode"
              placeholder="Postal Code"
              value={
                formData.postalCode
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl p-3"
            />

            <input
              type="text"
              name="country"
              value={
                formData.country
              }
              onChange={
                handleChange
              }
              className="w-full border rounded-xl p-3"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60"
            >
              {loading
                ? "Placing Order..."
                : "Place Order"}
            </button>

          </div>

        </form>

        {/* Order Summary */}

        <div className="bg-white border rounded-2xl p-6 h-fit">

          <h2 className="text-xl font-bold mb-6">
            Order Summary
          </h2>

          {cart.items.map(
            (item) => (
              <div
                key={
                  item.product._id
                }
                className="flex justify-between py-4 border-b"
              >

                <div>

                  <p className="font-medium">
                    {
                      item.product
                        .title
                    }
                  </p>

                  <p className="text-sm text-gray-500">
                    Qty:
                    {" "}
                    {
                      item.quantity
                    }
                  </p>

                </div>

                <span className="font-medium">
                  ₹
                  {(
                    item.product
                      .price *
                    item.quantity
                  ).toFixed(2)}
                </span>

              </div>
            )
          )}

          <div className="flex justify-between mt-6 pt-4 border-t text-xl font-bold">

            <span>Total</span>

            <span>
              ₹
              {total.toFixed(
                2
              )}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CheckoutPage;