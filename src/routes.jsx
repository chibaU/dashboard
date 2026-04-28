import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { Analytics } from "./pages/Analytics";
import { Products } from "./pages/Products";
import { Orders } from "./pages/Orders";
import { Settings } from "./pages/Settings";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "analytics", Component: Analytics },
      { path: "products", Component: Products },
      { path: "orders", Component: Orders },
      { path: "settings", Component: Settings },
      { path: "*", Component: NotFound },
    ],
  },
]);