import { Search, Bell, User } from "lucide-react";

export function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div className="flex items-center gap-4 ml-6">
        <button className="flex items-center gap-3 rounded-lg p-1.5 pr-3 hover:bg-accent transition-colors">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
            <User className="h-4 w-4 text-white" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-sm font-medium">Admin User</div>
            <div className="text-xs text-muted-foreground">admin@metricflow.io</div>
          </div>
        </button>
      </div>
    </header>
  );
}