"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "./utils";
import { jsx as _jsx } from "react/jsx-runtime";
function Avatar({
  className,
  ...props
}) {
    "data-slot": "avatar-image",
    className: cn("aspect-square size-full", className),
    ...props
  });
}
function AvatarFallback({
  className,
  ...props
}) {
