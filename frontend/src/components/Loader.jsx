import { ShoppingBag } from "lucide-react";

function Loader() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">

      <div className="text-center">

        <div className="relative flex items-center justify-center">

          <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>

          <ShoppingBag
            size={28}
            className="absolute text-blue-600"
          />

        </div>

        <h2 className="mt-6 text-xl font-semibold">
          Loading
        </h2>

        <p className="text-gray-500 mt-1">
          Please wait...
        </p>

      </div>

    </div>
  );
}

export default Loader;