import { motion } from "motion/react";


export function StatCard({ title, value, change, changeType, icon: Icon }) {
  const changeColors = {
    positive: "text-green-600 dark:text-green-500",
    negative: "text-red-600 dark:text-red-500",
    neutral: "text-muted-foreground",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <h3 className="mt-2 text-3xl font-semibold text-card-foreground">{value}</h3>
          <p className={`mt-2 text-sm ${changeColors[changeType]}`}>
            {change}
          </p>
        </div>
        <div className="rounded-lg bg-primary/10 p-3">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </motion.div>
  );
}