"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { Controller, FormProvider, useFormContext, useFormState } from "react-hook-form";
import { cn } from "./utils";
import { Label } from "./label";
import { jsx as _jsx } from "react/jsx-runtime";
const Form = FormProvider;
    value: {
      name: props.name
    },
function FormItem({
  className,
  ...props
}) {
  const id = React.useId();
      "data-slot": "form-item",
      className: cn("grid gap-2", className),
      ...props
    })
  });
}
function FormLabel({
  className,
  ...props
}) {
  const {
    error,
    formItemId
  } = useFormField();
    "data-slot": "form-control",
    id: formItemId,
    "aria-describedby": !error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`,
    "aria-invalid": !!error,
    ...props
  });
}
function FormDescription({
  className,
  ...props
}) {
  const {
    formDescriptionId
  } = useFormField();
    "data-slot": "form-message",
    id: formMessageId,
    className: cn("text-destructive text-sm", className),
    ...props,
    children: body
  });
}
export { useFormField, Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField };
