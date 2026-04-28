import { DollarSign, Users, ShoppingCart, TrendingUp } from "lucide-react";
import { StatCard } from "../components/dashboard/StatCard";
import { ChartCard } from "../components/dashboard/ChartCard";
import { DataTable } from "../components/dashboard/DataTable";
import { ActivityFeed } from "../components/dashboard/ActivityFeed";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const revenueData = [
  { id: "rev-1", month: "Jan", revenue: 12400, orders: 248 },
  { id: "rev-2", month: "Feb", revenue: 15800, orders: 312 },
  { id: "rev-3", month: "Mar", revenue: 18200, orders: 385 },
  { id: "rev-4", month: "Apr", revenue: 21500, orders: 428 },
  { id: "rev-5", month: "May", revenue: 24300, orders: 495 },
  { id: "rev-6", month: "Jun", revenue: 28900, orders: 567 },
];

const performanceData = [
  { id: "perf-1", category: "Electronics", sales: 45230 },
  { id: "perf-2", category: "Clothing", sales: 38100 },
  { id: "perf-3", category: "Home & Garden", sales: 29400 },
  { id: "perf-4", category: "Sports", sales: 24800 },
  { id: "perf-5", category: "Books", sales: 18500 },
];

const recentOrders = [
  {
    id: "12847",
    customer: "John Smith",
    product: "Wireless Headphones",
    amount: "$129.99",
    status: "Completed",
    date: "Apr 12, 2026",
  },
  {
    id: "12846",
    customer: "Emma Wilson",
    product: "Smart Watch Pro",
    amount: "$299.99",
    status: "Processing",
    date: "Apr 12, 2026",
  },
  {
    id: "12845",
    customer: "Michael Chen",
    product: "Laptop Stand",
    amount: "$49.99",
    status: "Completed",
    date: "Apr 11, 2026",
  },
  {
    id: "12844",
    customer: "Sarah Johnson",
    product: "Mechanical Keyboard",
    amount: "$159.99",
    status: "Shipped",
    date: "Apr 11, 2026",
  },
  {
    id: "12843",
    customer: "David Lee",
    product: "USB-C Hub",
    amount: "$79.99",
    status: "Completed",
    date: "Apr 10, 2026",
  },
];

export function Dashboard() {
  const columns = [
    { key: "id", label: "Order ID" },
    { key: "customer", label: "Customer" },
    { key: "product", label: "Product" },
    { key: "amount", label: "Amount" },
    {
      key: "status",
      label: "Status",
      render: (value) => {
        const statusColors = {
          Completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
          Processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
          Shipped: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$28,945"
          change="+12.5% from last month"
          changeType="positive"
          icon={DollarSign}
        />
        <StatCard
          title="Total Users"
          value="12,485"
          change="+8.2% from last month"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          title="Total Orders"
          value="567"
          change="+3.1% from last month"
          changeType="positive"
          icon={ShoppingCart}
        />
        <StatCard
          title="Conversion Rate"
          value="3.24%"
          change="-0.4% from last month"
          changeType="negative"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h3 className="mb-4 font-semibold text-foreground">Recent Orders</h3>
          <DataTable
            columns={columns}
            data={recentOrders}
            onEdit={(row) => console.log("Edit", row)}
            onDelete={(row) => console.log("Delete", row)}
          />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}