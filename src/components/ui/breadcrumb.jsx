import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "./utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function Breadcrumb({
  ...props
}) {
    "data-slot": "breadcrumb-list",
    className: cn("text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5", className),
    ...props
  });
}
function BreadcrumbItem({
  className,
  ...props
}) {
    "data-slot": "breadcrumb-link",
    className: cn("hover:text-foreground transition-colors", className),
    ...props
  });
}
function BreadcrumbPage({
  className,
  ...props
}) {
    "data-slot": "breadcrumb-separator",
    role: "presentation",
    "aria-hidden": "true",
    className: cn("[&>svg]:size-3.5", className),
    ...props,
    "data-slot": "breadcrumb-ellipsis",
    role: "presentation",
    "aria-hidden": "true",
    className: cn("flex size-9 items-center justify-center", className),
    ...props,
      className: "sr-only",
      children: "More"
    })]
  });
}
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis };
