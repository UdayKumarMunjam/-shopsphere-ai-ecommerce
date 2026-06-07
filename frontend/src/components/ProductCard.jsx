import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";
import useCartStore from "../store/useCartStore";

function ProductCard({ product }) {
  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const handleAddToCart =
    async (e) => {
      e.preventDefault();

      const result =
        await addToCart(
          product._id,
          1
        );

      if (result.success) {
        toast.success(
          "Added to cart"
        );
      }
    };

  return (
    <Link
      to={`/product/${product._id}`}
      className="group bg-white border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 w-full"
    >
      {/* Product Image */}

      <div className="h-52 overflow-hidden bg-gray-100">
        <img
          src={
            product.images?.[0]
              ?.url ||
            product.image ||
            "https://via.placeholder.com/400"
          }
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Info */}

      <div className="p-3">

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500 truncate">
            {product.brand}
          </p>

          <span className="text-yellow-500 text-xs font-medium">
            ⭐ {product.rating || 4.5}
          </span>
        </div>

        <h3 className="font-semibold text-gray-900 mt-2 text-sm line-clamp-2 min-h-[40px]">
          {product.title}
        </h3>

        <p className="text-xs text-gray-500 mt-1">
          {product.category}
        </p>

        <div className="flex items-center justify-between mt-3">

          <span className="text-xl font-bold text-gray-900">
            ₹{product.price}
          </span>

          {product.stock > 0 ? (
            <span className="text-green-600 text-xs font-medium">
              In Stock
            </span>
          ) : (
            <span className="text-red-500 text-xs font-medium">
              Out Of Stock
            </span>
          )}

        </div>

        <button
          onClick={
            handleAddToCart
          }
          disabled={
            product.stock === 0
          }
          className={`mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-sm transition ${
            product.stock === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          <ShoppingCart
            size={16}
          />

          {product.stock === 0
            ? "Unavailable"
            : "Add To Cart"}
        </button>

      </div>
    </Link>
  );
}

export default ProductCard;