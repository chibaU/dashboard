import { NavLink } from "react-router";
import { 
  LayoutDashboard, 
  BarChart3, 
  Package, 
  ShoppingCart, 
  Settings,
  ChevronLeft,
  TrendingUp
} from "lucide-react";


const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/products", label: "Products", icon: Package },
  { to: "/orders", label: "Orders", icon: ShoppingCart },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ isCollapsed, onToggleCollapse }) {
  return (
    <aside 
      className={`relative border-r border-sidebar-border bg-sidebar transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Logo & Brand */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-sidebar-foreground">MetricFlow</span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="rounded-md p-1.5 hover:bg-sidebar-accent text-sidebar-foreground transition-colors"
        >
          <ChevronLeft 
            className={`h-4 w-4 transition-transform ${isCollapsed ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`
            }
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Upgrade Banner */}
      {!isCollapsed && (
        <div className="absolute bottom-4 left-3 right-3 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 p-4 text-white">
          <h4 className="mb-1 text-sm font-semibold">Upgrade to Pro</h4>
          <p className="mb-3 text-xs text-white/80">
            Get advanced analytics and unlimited products
          </p>
          <button className="w-full rounded-md bg-white px-3 py-1.5 text-sm font-medium text-gray-900 transition-transform hover:scale-105">
            Upgrade Now
          </button>
        </div>
      )}
    </aside>
  );
}