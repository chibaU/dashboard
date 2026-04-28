import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import { cn } from "./utils";
import { buttonVariants } from "./button";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function Pagination({
  className,
  ...props
}) {
    "data-slot": "pagination-content",
    className: cn("flex flex-row items-center gap-1", className),
    ...props
  });
}
function PaginationItem({
  ...props
}) {
    "aria-current": isActive ? "page" : undefined,
    "data-slot": "pagination-link",
    "data-active": isActive,
    className: cn(buttonVariants({
      variant: isActive ? "outline" : "ghost",
      size
    }), className),
    ...props
  });
}
function PaginationPrevious({
  className,
  ...props
}) {
      className: "hidden sm:block",
      children: "Previous"
    })]
  });
}
function PaginationNext({
  className,
  ...props
}) {
      className: "hidden sm:block",
      children: "Next"
    "aria-hidden": true,
    "data-slot": "pagination-ellipsis",
    className: cn("flex size-9 items-center justify-center", className),
    ...props,
      className: "sr-only",
      children: "More pages"
    })]
  });
}
export { Pagination, PaginationContent, PaginationLink, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis };
