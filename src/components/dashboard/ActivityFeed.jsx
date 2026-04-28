import { Package, ShoppingCart, TrendingUp, User } from "lucide-react";


const activities = [
  {
    id: "1",
    type: "order",
    title: "New order received",
    description: "Order #12847 from John Smith",
    timestamp: "2 min ago",
  },
  {
    id: "2",
    type: "product",
    title: "Product updated",
    description: "Wireless Headphones - Stock updated",
    timestamp: "15 min ago",
  },
  {
    id: "3",
    type: "user",
    title: "New user registered",
    description: "sarah.johnson@email.com joined",
    timestamp: "1 hour ago",
  },
  {
    id: "4",
    type: "revenue",
    title: "Revenue milestone",
    description: "Reached $50,000 monthly revenue",
    timestamp: "3 hours ago",
  },
  {
    id: "5",
    type: "order",
    title: "Order shipped",
    description: "Order #12839 has been dispatched",
    timestamp: "5 hours ago",
  },
];

const iconMap = {
  order: ShoppingCart,
  product: Package,
  user: User,
  revenue: TrendingUp,
};

const colorMap = {
  order: "bg-blue-500/10 text-blue-600 dark:text-blue-500",
  product: "bg-purple-500/10 text-purple-600 dark:text-purple-500",
  user: "bg-green-500/10 text-green-600 dark:text-green-500",
  revenue: "bg-orange-500/10 text-orange-600 dark:text-orange-500",
};

export function ActivityFeed() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h3 className="mb-4 font-semibold text-card-foreground">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = iconMap[activity.type];
          return (
            <div key={activity.id} className="flex gap-4">
              <div className={`rounded-lg p-2 ${colorMap[activity.type]}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-card-foreground">
                  {activity.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {activity.timestamp}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}