"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "./utils";
import { jsx as _jsx } from "react/jsx-runtime";
function Progress({
  className,
  value,
  ...props
}) {
      "data-slot": "progress-indicator",
      className: "bg-primary h-full w-full flex-1 transition-all",
      style: {
        transform: `translateX(-${100 - (value || 0)}%)`
      }
    })
  });
}
export { Progress };
