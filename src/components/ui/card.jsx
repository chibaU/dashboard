import * as React from "react";
import { cn } from "./utils";
import { jsx as _jsx } from "react/jsx-runtime";
function Card({
  className,
  ...props
}) {
    "data-slot": "card-header",
    className: cn("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", className),
    ...props
  });
}
function CardTitle({
  className,
  ...props
}) {
    "data-slot": "card-description",
    className: cn("text-muted-foreground", className),
    ...props
  });
}
function CardAction({
  className,
  ...props
}) {
    "data-slot": "card-content",
    className: cn("px-6 [&:last-child]:pb-6", className),
    ...props
  });
}
function CardFooter({
  className,
  ...props
}) {
