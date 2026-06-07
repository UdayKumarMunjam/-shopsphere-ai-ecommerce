import { Link } from "react-router-dom";

import { Home, ArrowLeft } from "lucide-react";

function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">

      <div className="text-center max-w-lg">

        <h1 className="text-8xl font-bold text-blue-600">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-4">
          Sorry, the page you're looking
          for doesn't exist or has been
          moved.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            <Home size={18} />
            Back To Home
          </Link>

          <button
            onClick={() =>
              window.history.back()
            }
            className="flex items-center justify-center gap-2 border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-50 transition"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

        </div>

      </div>

    </div>
  );
}

export default NotFoundPage;