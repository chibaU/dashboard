"use client";

import * as React from "react";
import { GripVerticalIcon } from "lucide-react";
import * as ResizablePrimitive from "react-resizable-panels";
import { cn } from "./utils";
import { jsx as _jsx } from "react/jsx-runtime";
function ResizablePanelGroup({
  className,
  ...props
}) {
    "data-slot": "resizable-panel",
    ...props
  });
}
function ResizableHandle({
  withHandle,
  className,
  ...props
}) {
      className: "bg-border z-10 flex h-4 w-3 items-center justify-center rounded-xs border",
