"use client";

import * as React from "react";
import { cn } from "./utils";
import { jsx as _jsx } from "react/jsx-runtime";
function Table({
  className,
  ...props
}) {
      "data-slot": "table",
      className: cn("w-full caption-bottom text-sm", className),
      ...props
    })
  });
}
function TableHeader({
  className,
  ...props
}) {
    "data-slot": "table-body",
    className: cn("[&_tr:last-child]:border-0", className),
    ...props
  });
}
function TableFooter({
  className,
  ...props
}) {
    "data-slot": "table-row",
    className: cn("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", className),
    ...props
  });
}
function TableHead({
  className,
  ...props
}) {
    "data-slot": "table-cell",
    className: cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
    ...props
  });
}
function TableCaption({
  className,
  ...props
}) {
