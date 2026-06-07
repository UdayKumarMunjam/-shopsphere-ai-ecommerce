import { useEffect } from "react";

import {
  Package,
  Calendar,
  IndianRupee,
} from "lucide-react";

import useOrderStore from "../store/useOrderStore";

function OrdersPage() {
  const orders = useOrderStore(
    (state) => state.orders
  );

  const loading =
    useOrderStore(
      (state) => state.loading
    );

  const fetchOrders =
    useOrderStore(
      (state) =>
        state.fetchOrders
    );

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (
    status
  ) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Shipped":
        return "bg-blue-100 text-blue-700";

      case "Processing":
        return "bg-yellow-100 text-yellow-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white border rounded-2xl p-10 text-center">
          Loading orders...
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-6xl mx-auto p-6">

        <div className="bg-white border rounded-2xl p-12 text-center">

          <Package
            size={60}
            className="mx-auto text-gray-300 mb-4"
          />

          <h2 className="text-2xl font-bold mb-2">
            No Orders Yet
          </h2>

          <p className="text-gray-500">
            Your placed orders will
            appear here.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          My Orders
        </h1>

        <p className="text-gray-500 mt-2">
          Track and manage all your
          purchases
        </p>

      </div>

      {/* Orders */}

      <div className="space-y-6">

        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border rounded-2xl overflow-hidden"
          >

            {/* Header */}

            <div className="border-b p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>

                <h2 className="font-bold text-lg">
                  {
                    order.orderNumber
                  }
                </h2>

                <div className="flex items-center gap-2 text-gray-500 mt-1">

                  <Calendar
                    size={16}
                  />

                  <span>
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </span>

                </div>

              </div>

              <span
                className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                  order.status
                )}`}
              >
                {order.status}
              </span>

            </div>

            {/* Items */}

            <div className="p-5">

              {order.items?.map(
                (item, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-3 border-b last:border-b-0"
                  >

                    <div>

                      <h3 className="font-medium">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Qty:{" "}
                        {
                          item.quantity
                        }
                      </p>

                    </div>

                    <div className="font-medium">
                      ₹
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(
                        2
                      )}
                    </div>

                  </div>
                )
              )}

            </div>

            {/* Footer */}

            <div className="bg-gray-50 p-5 flex justify-between items-center">

              <div className="flex items-center gap-2 text-gray-700">

                <IndianRupee
                  size={18}
                />

                <span className="font-semibold">
                  Total
                </span>

              </div>

              <span className="text-xl font-bold">
                ₹
                {
                  order.totalAmount
                }
              </span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default OrdersPage;