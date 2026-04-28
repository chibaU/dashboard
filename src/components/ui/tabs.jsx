"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "./utils";
import { jsx as _jsx } from "react/jsx-runtime";
function Tabs({
  className,
  ...props
}) {
    "data-slot": "tabs-list",
    className: cn("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-xl p-[3px] flex", className),
    ...props
  });
}
function TabsTrigger({
  className,
  ...props
}) {
    "data-slot": "tabs-content",
    className: cn("flex-1 outline-none", className),
    ...props
  });
}
export { Tabs, TabsList, TabsTrigger, TabsContent };
