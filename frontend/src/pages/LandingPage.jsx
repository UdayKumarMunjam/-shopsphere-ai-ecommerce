import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}

      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">

        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="grid md:grid-cols-2 gap-10 items-center">

            <div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Shop Smarter With AI
              </h1>

              <p className="mt-6 text-lg text-blue-100">
                Discover the best products,
                compare prices, get AI-powered
                recommendations and enjoy a
                seamless shopping experience.
              </p>

              <div className="flex gap-4 mt-8">

                <Link
                  to="/products"
                  className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold"
                >
                  Shop Now
                </Link>

                <Link
                  to="/ai"
                  className="border border-white px-6 py-3 rounded-xl"
                >
                  Try AI Assistant
                </Link>

              </div>

            </div>

            <div>

              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000"
                alt="Shopping"
                className="rounded-3xl shadow-2xl"
              />

            </div>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Shop With Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="border rounded-2xl p-8 text-center">

              <h3 className="text-xl font-bold mb-3">
                AI Recommendations
              </h3>

              <p className="text-gray-600">
                Get intelligent product
                suggestions tailored to your
                needs.
              </p>

            </div>

            <div className="border rounded-2xl p-8 text-center">

              <h3 className="text-xl font-bold mb-3">
                Fast Delivery
              </h3>

              <p className="text-gray-600">
                Quick and reliable delivery
                for all your orders.
              </p>

            </div>

            <div className="border rounded-2xl p-8 text-center">

              <h3 className="text-xl font-bold mb-3">
                Secure Payments
              </h3>

              <p className="text-gray-600">
                Safe and secure checkout
                experience.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Categories */}

      <section className="bg-gray-50 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Shop By Category
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {[
              "Laptops",
              "Phones",
              "Watches",
              "Accessories",
            ].map((item) => (
              <div
                key={item}
                className="bg-white p-8 rounded-2xl border text-center font-semibold hover:shadow-lg transition"
              >
                {item}
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Ready To Start Shopping?
          </h2>

          <p className="text-gray-600 mt-4">
            Explore our products and let
            our AI assistant help you find
            the perfect choice.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl"
          >
            Browse Products
          </Link>

        </div>

      </section>

    </div>
  );
}

export default LandingPage;