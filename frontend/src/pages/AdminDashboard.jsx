import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import useAdminStore from "../store/useAdminStore";

function AdminDashboard() {
  const {
    products,
    fetchProducts,
    createProduct,
    deleteProduct,
    loading,
  } = useAdminStore();

  const [showModal, setShowModal] =
    useState(false);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      category: "",
      brand: "",
      price: "",
      stock: "",
      image: "",
    });

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      if (
        !formData.title ||
        !formData.description ||
        !formData.category ||
        !formData.brand ||
        !formData.price ||
        !formData.stock
      ) {
        toast.error(
          "Please fill all fields"
        );
        return;
      }

      const result =
        await createProduct({
          ...formData,
          price: Number(
            formData.price
          ),
          stock: Number(
            formData.stock
          ),
        });

      if (result.success) {
        toast.success(
          "Product created successfully"
        );

        setShowModal(false);

        setFormData({
          title: "",
          description: "",
          category: "",
          brand: "",
          price: "",
          stock: "",
          image: "",
        });

        fetchProducts();
      } else {
        toast.error(
          result.message ||
            "Failed to create product"
        );
      }
    };

  const handleDelete =
    async (id) => {
      const confirmed =
        window.confirm(
          "Delete this product?"
        );

      if (!confirmed) return;

      const result =
        await deleteProduct(id);

      if (result?.success !== false) {
        toast.success(
          "Product deleted"
        );
      }
    };

  const totalProducts =
    products.length;

  const totalInventory =
    products.reduce(
      (total, product) =>
        total +
        (product.stock || 0),
      0
    );

  const totalValue =
    products.reduce(
      (total, product) =>
        total +
        product.price *
          product.stock,
      0
    );

  const categories =
    new Set(
      products.map(
        (p) => p.category
      )
    ).size;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Manage products and inventory
          </p>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
        >
          Add Product
        </button>

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-white border rounded-2xl p-6">
          <p className="text-gray-500">
            Products
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {totalProducts}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-6">
          <p className="text-gray-500">
            Inventory
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {totalInventory}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-6">
          <p className="text-gray-500">
            Categories
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {categories}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-6">
          <p className="text-gray-500">
            Inventory Value
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹
            {totalValue.toLocaleString()}
          </h2>
        </div>

      </div>

      {/* Products Table */}

      <div className="bg-white border rounded-2xl overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-50 border-b">

                <th className="text-left p-4">
                  Product
                </th>

                <th className="text-left p-4">
                  Category
                </th>

                <th className="text-left p-4">
                  Brand
                </th>

                <th className="text-left p-4">
                  Price
                </th>

                <th className="text-left p-4">
                  Stock
                </th>

                <th className="text-left p-4">
                  Action
                </th>

              </tr>
            </thead>

            <tbody>

              {products.map(
                (product) => (
                  <tr
                    key={
                      product._id
                    }
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-4">

                      <div className="flex items-center gap-3">

                        <img
                          src={
                            product
                              ?.images?.[0]
                              ?.url ||
                            product.image ||
                            "https://via.placeholder.com/60"
                          }
                          alt={
                            product.title
                          }
                          className="w-14 h-14 rounded-lg object-cover border"
                        />

                        <div>
                          <p className="font-medium">
                            {
                              product.title
                            }
                          </p>

                          <p className="text-xs text-gray-500">
                            {
                              product._id
                            }
                          </p>
                        </div>

                      </div>

                    </td>

                    <td className="p-4">
                      {
                        product.category
                      }
                    </td>

                    <td className="p-4">
                      {
                        product.brand
                      }
                    </td>

                    <td className="p-4 font-medium">
                      ₹
                      {
                        product.price
                      }
                    </td>

                    <td className="p-4">
                      {
                        product.stock
                      }
                    </td>

                    <td className="p-4">

                      <button
                        onClick={() =>
                          handleDelete(
                            product._id
                          )
                        }
                        className="text-red-600 hover:text-red-700 font-medium"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Add Product Modal */}

      {/* Add Product Modal */}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">

          <div className="min-h-screen flex items-start justify-center p-4 pt-6">

            <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-5 md:p-6 max-h-[90vh] overflow-y-auto">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-2xl font-bold">
                  Add Product
                </h2>

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="text-2xl font-bold text-gray-500 hover:text-red-500"
                >
                  ×
                </button>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                <input
                  type="text"
                  name="title"
                  placeholder="Product Title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                />

                <textarea
                  name="description"
                  placeholder="Description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  type="text"
                  name="brand"
                  placeholder="Brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  type="number"
                  name="stock"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  type="text"
                  name="image"
                  placeholder="Image URL"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                />

                <div className="flex justify-end gap-3 pt-2">

                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="border px-5 py-2 rounded-xl hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
                  >
                    {loading
                      ? "Creating..."
                      : "Create Product"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default AdminDashboard;