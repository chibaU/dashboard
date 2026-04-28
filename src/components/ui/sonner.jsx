"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";
import { jsx as _jsx } from "react/jsx-runtime";
const Toaster = ({
  ...props
}) => {
  const {
    theme = "system"
  } = useTheme();
