"use client";

import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";
import { cn } from "./utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function Drawer({
  ...props
}) {
    "data-slot": "drawer-trigger",
    ...props
  });
}
function DrawerPortal({
  ...props
}) {
    "data-slot": "drawer-close",
    ...props
  });
}
function DrawerOverlay({
  className,
  ...props
}) {
    "data-slot": "drawer-portal",
        className: "bg-muted mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full group-data-[vaul-drawer-direction=bottom]/drawer-content:block"
      }), children]
    })]
  });
}
function DrawerHeader({
  className,
  ...props
}) {
    "data-slot": "drawer-footer",
    className: cn("mt-auto flex flex-col gap-2 p-4", className),
    ...props
  });
}
function DrawerTitle({
  className,
  ...props
}) {
    "data-slot": "drawer-description",
    className: cn("text-muted-foreground text-sm", className),
    ...props
  });
}
export { Drawer, DrawerPortal, DrawerOverlay, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription };
