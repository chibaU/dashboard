import { DataTable } from "../components/dashboard/DataTable";
import { Package, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { StatCard } from "../components/dashboard/StatCard";

const ordersData = [
  {
    id: "12847",
    customer: "John Smith",
    email: "john.smith@email.com",
    product: "Wireless Headphones",
    total: "$129.99",
    status: "Delivered",
    date: "Apr 12, 2026",
  },
  {
    id: "12846",
    customer: "Emma Wilson",
    email: "emma.w@email.com",
    product: "Smart Watch Pro",
    total: "$299.99",
    status: "Processing",
    date: "Apr 12, 2026",
  },
  {
    id: "12845",
    customer: "Michael Chen",
    email: "m.chen@email.com",
    product: "Laptop Stand",
    total: "$49.99",
    status: "Delivered",
    date: "Apr 11, 2026",
  },
  {
    id: "12844",
    customer: "Sarah Johnson",
    email: "sarah.j@email.com",
    product: "Mechanical Keyboard",
    total: "$159.99",
    status: "Shipped",
    date: "Apr 11, 2026",
  },
  {
    id: "12843",
    customer: "David Lee",
    email: "david.lee@email.com",
    product: "USB-C Hub",
    total: "$79.99",
    status: "Delivered",
    date: "Apr 10, 2026",
  },
  {
    id: "12842",
    customer: "Lisa Anderson",
    email: "lisa.a@email.com",
    product: "Ergonomic Mouse",
    total: "$69.99",
    status: "Cancelled",
    date: "Apr 10, 2026",
  },
  {
    id: "12841",
    customer: "Robert Taylor",
    email: "r.taylor@email.com",
    product: "Monitor Arm",
    total: "$119.99",
    status: "Shipped",
    date: "Apr 9, 2026",
  },
  {
    id: "12840",
    customer: "Jessica Brown",
    email: "jess.brown@email.com",
    product: "Webcam HD Pro",
    total: "$89.99",
    status: "Delivered",
    date: "Apr 9, 2026",
  },
];

export function Orders() {
  const columns = [
    { key: "id", label: "Order ID" },
    { 
      key: "customer", 
      label: "Customer",
      render: (_, row) => (
        <div>
          <div className="font-medium">{row.customer}</div>
          <div className="text-xs text-muted-foreground">{row.email}</div>
        </div>
      ),
    },
    { key: "product", label: "Product" },
    { key: "total", label: "Total" },
    {
      key: "status",
      label: "Status",
      render: (value) => {
        const statusColors = {
          Delivered: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
          Processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
          Shipped: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
          Cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
        };
        return (
          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[value]}`}>
            {value}
          </span>
        );
      },
    },
    { key: "date", label: "Date" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Orders</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track and manage all customer orders
        </p>
      </div>

      {/* Order Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Orders"
          value="567"
          change="+12 new today"
          changeType="positive"
          icon={Package}
        />
        <StatCard
          title="Completed"
          value="482"
          change="85% completion rate"
          changeType="positive"
          icon={CheckCircle}
        />
        <StatCard
          title="In Progress"
          value="67"
          change="8 awaiting shipment"
          changeType="neutral"
          icon={Clock}
        />
        <StatCard
          title="Avg Order Value"
          value="$127.50"
          change="+5.2% from last month"
          changeType="positive"
          icon={TrendingUp}
        />
      </div>

      {/* Orders Table */}
      <DataTable
        columns={columns}
        data={ordersData}
        onEdit={(row) => console.log("Edit", row)}
        onDelete={(row) => console.log("Delete", row)}
      />
    </div>
  );
}