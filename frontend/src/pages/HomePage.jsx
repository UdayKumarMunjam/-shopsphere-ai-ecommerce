import { useEffect } from "react";

import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";

import useProductStore from "../store/useProductStore";

function HomePage() {
  const {
    products,
    loading,
    fetchProducts,
  } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Hero Section */}

      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white mb-10">

        <div className="max-w-2xl">

          <h1 className="text-5xl font-bold leading-tight">
            Discover Amazing Products
          </h1>

          <p className="mt-4 text-lg text-blue-100">
            Shop electronics,
            fashion, accessories,
            gadgets and much more.
          </p>

          <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
            Start Shopping
          </button>

        </div>

      </section>

      {/* Categories */}

      <section className="mb-10">

        <h2 className="text-3xl font-bold mb-6">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="bg-white border rounded-2xl p-6 text-center hover:shadow-md transition">
            📱
            <p className="mt-2 font-medium">
              Electronics
            </p>
          </div>

          <div className="bg-white border rounded-2xl p-6 text-center hover:shadow-md transition">
            👕
            <p className="mt-2 font-medium">
              Fashion
            </p>
          </div>

          <div className="bg-white border rounded-2xl p-6 text-center hover:shadow-md transition">
            ⌚
            <p className="mt-2 font-medium">
              Accessories
            </p>
          </div>

          <div className="bg-white border rounded-2xl p-6 text-center hover:shadow-md transition">
            💻
            <p className="mt-2 font-medium">
              Gadgets
            </p>
          </div>

        </div>

      </section>

      {/* Products */}

      <section>

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-3xl font-bold">
            Latest Products
          </h2>

          <span className="text-gray-500">
            {products.length} Products
          </span>

        </div>

        {products.length === 0 ? (
          <div className="bg-white border rounded-2xl p-12 text-center">

            <h3 className="text-2xl font-bold mb-2">
              No Products Found
            </h3>

            <p className="text-gray-500">
              Products will appear here.
            </p>

          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {products.map(
              (product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              )
            )}

          </div>
        )}

      </section>

    </div>
  );
}

export default HomePage;