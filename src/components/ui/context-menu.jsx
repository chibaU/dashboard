"use client";

import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import { cn } from "./utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function ContextMenu({
  ...props
}) {
    "data-slot": "context-menu-trigger",
    ...props
  });
}
function ContextMenuGroup({
  ...props
}) {
    "data-slot": "context-menu-portal",
    ...props
  });
}
function ContextMenuSub({
  ...props
}) {
    "data-slot": "context-menu-radio-group",
    ...props
  });
}
function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}) {
      className: "ml-auto"
    })]
  });
}
function ContextMenuSubContent({
  className,
  ...props
}) {
    "data-slot": "context-menu-item",
    "data-inset": inset,
    "data-variant": variant,
    className: cn("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
    ...props
  });
}
function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}) {
      className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
          className: "size-4"
        })
      })
    }), children]
  });
}
function ContextMenuRadioItem({
  className,
  children,
  ...props
}) {
      className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
          className: "size-2 fill-current"
        })
      })
    }), children]
  });
}
function ContextMenuLabel({
  className,
  inset,
  ...props
}) {
    "data-slot": "context-menu-separator",
    className: cn("bg-border -mx-1 my-1 h-px", className),
    ...props
  });
}
function ContextMenuShortcut({
  className,
  ...props
}) {
