import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import toast from "react-hot-toast";

import Loader from "../components/Loader";

import useProductStore from "../store/useProductStore";
import useCartStore from "../store/useCartStore";

function ProductDetailsPage() {
  const { id } = useParams();

  const {
    product,
    loading,
    fetchProduct,
    clearProduct,
  } = useProductStore();

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const [quantity, setQuantity] =
    useState(1);

  useEffect(() => {
    fetchProduct(id);

    return () => {
      clearProduct();
    };
  }, [id]);

  const handleAddToCart =
    async () => {
      const result =
        await addToCart(
          product._id,
          quantity
        );

      if (result.success) {
        toast.success(
          "Added to cart"
        );
      } else {
        toast.error(
          result.message ||
            "Failed to add item"
        );
      }
    };

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">
          Product Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

        <div className="grid lg:grid-cols-2 gap-10 p-6 lg:p-10">

          {/* Product Image */}

          <div>

            <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden border">

              <img
                src={
                  product.images?.[0]
                    ?.url ||
                  "https://via.placeholder.com/600"
                }
                alt={product.title}
                className="w-full h-full object-cover"
              />

            </div>

          </div>

          {/* Product Info */}

          <div>

            <p className="text-sm text-gray-500 uppercase tracking-wide">
              {product.brand}
            </p>

            <h1 className="text-4xl font-bold text-gray-900 mt-2">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 mt-4">

              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>

              <span className="text-yellow-500 font-medium">
                ⭐ {product.rating || 4.5}
              </span>

            </div>

            <p className="text-gray-600 leading-7 mt-6">
              {product.description}
            </p>

            <div className="mt-8">

              <h2 className="text-4xl font-bold">
                ₹{product.price}
              </h2>

              <p
                className={`mt-2 font-medium ${
                  product.stock > 0
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : "Out of stock"}
              </p>

            </div>

            {product.stock > 0 && (

              <div className="mt-8">

                <label className="block mb-2 font-medium">
                  Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="border border-gray-300 rounded-lg px-4 py-2 w-28"
                />

              </div>

            )}

            <div className="mt-8">

              <button
                disabled={
                  product.stock === 0
                }
                onClick={
                  handleAddToCart
                }
                className={`px-8 py-3 rounded-xl font-medium text-white transition ${
                  product.stock === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {product.stock === 0
                  ? "Out Of Stock"
                  : "Add To Cart"}
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetailsPage;