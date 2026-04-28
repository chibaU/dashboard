import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable } from "../components/dashboard/DataTable";
import { motion } from "motion/react";

const productsData = [
  {
    id: "1",
    name: "Wireless Headphones",
    category: "Electronics",
    price: "$129.99",
    stock: 84,
    sales: 1248,
    status: "Active",
  },
  {
    id: "2",
    name: "Smart Watch Pro",
    category: "Electronics",
    price: "$299.99",
    stock: 42,
    sales: 856,
    status: "Active",
  },
  {
    id: "3",
    name: "Laptop Stand",
    category: "Accessories",
    price: "$49.99",
    stock: 156,
    sales: 2134,
    status: "Active",
  },
  {
    id: "4",
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: "$159.99",
    stock: 8,
    sales: 643,
    status: "Low Stock",
  },
  {
    id: "5",
    name: "USB-C Hub",
    category: "Accessories",
    price: "$79.99",
    stock: 0,
    sales: 1892,
    status: "Out of Stock",
  },
  {
    id: "6",
    name: "Ergonomic Mouse",
    category: "Electronics",
    price: "$69.99",
    stock: 124,
    sales: 1567,
    status: "Active",
  },
  {
    id: "7",
    name: "Monitor Arm",
    category: "Accessories",
    price: "$119.99",
    stock: 67,
    sales: 892,
    status: "Active",
  },
  {
    id: "8",
    name: "Webcam HD Pro",
    category: "Electronics",
    price: "$89.99",
    stock: 95,
    sales: 1234,
    status: "Active",
  },
];

export function Products() {
  const [showForm, setShowForm] = useState(false);

  const columns = [
    { key: "name", label: "Product Name" },
    { key: "category", label: "Category" },
    { key: "price", label: "Price" },
    { 
      key: "stock", 
      label: "Stock",
      render: (value) => (
        <span className={value === 0 ? "text-red-600 dark:text-red-500" : value < 20 ? "text-orange-600 dark:text-orange-500" : ""}>
          {value}
        </span>
      ),
    },
    { key: "sales", label: "Sales" },
    {
      key: "status",
      label: "Status",
      render: (value) => {
        const statusColors = {
          Active: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
          "Low Stock": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
          "Out of Stock": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
        };
        return (
          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[value]}`}>
            {value}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Products</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your product inventory and catalog
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:scale-105"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Add Product Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border bg-card p-6 shadow-sm"
        >
          <h3 className="mb-4 font-semibold text-card-foreground">Add New Product</h3>
          <form className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-foreground">Product Name</label>
              <input
                type="text"
                placeholder="Enter product name"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-foreground">Category</label>
              <select className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/20">
                <option>Electronics</option>
                <option>Accessories</option>
                <option>Clothing</option>
                <option>Home & Garden</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-foreground">Price</label>
              <input
                type="text"
                placeholder="$0.00"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-foreground">Stock Quantity</label>
              <input
                type="number"
                placeholder="0"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div className="sm:col-span-2 space-y-2">
              <label className="text-sm text-foreground">Description</label>
              <textarea
                rows={3}
                placeholder="Enter product description"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div className="sm:col-span-2 flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
              >
                Add Product
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Products Table */}
      <DataTable
        columns={columns}
        data={productsData}
        onEdit={(row) => console.log("Edit", row)}
        onDelete={(row) => console.log("Delete", row)}
      />
    </div>
  );
}