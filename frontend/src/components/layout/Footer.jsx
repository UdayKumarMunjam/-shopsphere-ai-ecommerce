import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">

      <div className="max-w-7xl mx-auto px-4 py-10">

        <div className="grid md:grid-cols-3 gap-8">

          {/* Brand */}

          <div>

            <h3 className="text-white text-2xl font-bold mb-3">
              <span className="text-blue-500">
                Shop
              </span>
              Sphere
            </h3>

            <p className="text-sm leading-6">
              AI-powered e-commerce platform
              that helps users discover,
              compare and purchase products
              with intelligent shopping
              recommendations.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h4 className="text-white font-semibold mb-3">
              Quick Links
            </h4>

            <ul className="space-y-2 text-sm">

              <li>
                <Link
                  to="/"
                  className="hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="hover:text-white"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/orders"
                  className="hover:text-white"
                >
                  Orders
                </Link>
              </li>

              <li>
                <Link
                  to="/ai"
                  className="hover:text-white"
                >
                  AI Assistant
                </Link>
              </li>

            </ul>

          </div>

          {/* Customer Support */}

          <div>

            <h4 className="text-white font-semibold mb-3">
              Customer Support
            </h4>

            <ul className="space-y-2 text-sm">

              <li>
                Contact Us
              </li>

              <li>
                Shipping Policy
              </li>

              <li>
                Returns & Refunds
              </li>

              <li>
                Help Center
              </li>

            </ul>

          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">

          © 2026 ShopSphere.
          All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}

export default Footer;