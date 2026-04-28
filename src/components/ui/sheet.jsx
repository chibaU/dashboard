"use client";

import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";
import { cn } from "./utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function Sheet({
  ...props
}) {
    "data-slot": "sheet-trigger",
    ...props
  });
}
function SheetClose({
  ...props
}) {
    "data-slot": "sheet-portal",
    ...props
  });
}
function SheetOverlay({
  className,
  ...props
}) {
        className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",
          className: "sr-only",
          children: "Close"
        })]
      })]
    })]
  });
}
function SheetHeader({
  className,
  ...props
}) {
    "data-slot": "sheet-footer",
    className: cn("mt-auto flex flex-col gap-2 p-4", className),
    ...props
  });
}
function SheetTitle({
  className,
  ...props
}) {
    "data-slot": "sheet-description",
    className: cn("text-muted-foreground text-sm", className),
    ...props
  });
}
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription };
