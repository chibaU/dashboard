"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";
import { cn } from "./utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function Dialog({
  ...props
}) {
    "data-slot": "dialog-trigger",
    ...props
  });
}
function DialogPortal({
  ...props
}) {
    "data-slot": "dialog-close",
    ...props
  });
}
function DialogOverlay({
  className,
  ...props
}) {
    "data-slot": "dialog-portal",
        className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "data-slot": "dialog-header",
    className: cn("flex flex-col gap-2 text-center sm:text-left", className),
    ...props
  });
}
function DialogFooter({
  className,
  ...props
}) {
    "data-slot": "dialog-title",
    className: cn("text-lg leading-none font-semibold", className),
    ...props
  });
}
function DialogDescription({
  className,
  ...props
}) {
