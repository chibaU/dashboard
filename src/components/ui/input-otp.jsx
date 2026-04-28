"use client";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import { cn } from "./utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function InputOTP({
  className,
  containerClassName,
  ...props
}) {
    "data-slot": "input-otp-group",
    className: cn("flex items-center gap-1", className),
    ...props
  });
}
function InputOTPSlot({
  index,
  className,
  ...props
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const {
    char,
    hasFakeCaret,
    isActive
  } = inputOTPContext?.slots[index] ?? {};
      className: "pointer-events-none absolute inset-0 flex items-center justify-center",
    "data-slot": "input-otp-separator",
    role: "separator",
    ...props,
