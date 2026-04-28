"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";
import { cn } from "./utils";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function DropdownMenu({
  ...props
}) {
    "data-slot": "dropdown-menu-portal",
    ...props
  });
}
function DropdownMenuTrigger({
  ...props
}) {
    "data-slot": "dropdown-menu-group",
    ...props
  });
}
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}) {
    "data-slot": "dropdown-menu-checkbox-item",
    className: cn("focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
    checked: checked,
    ...props,
    "data-slot": "dropdown-menu-radio-group",
    ...props
  });
}
function DropdownMenuRadioItem({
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
function DropdownMenuLabel({
  className,
  inset,
  ...props
}) {
    "data-slot": "dropdown-menu-separator",
    className: cn("bg-border -mx-1 my-1 h-px", className),
    ...props
  });
}
function DropdownMenuShortcut({
  className,
  ...props
}) {
    "data-slot": "dropdown-menu-sub",
    ...props
  });
}
function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}) {
      className: "ml-auto size-4"
    })]
  });
}
function DropdownMenuSubContent({
  className,
  ...props
}) {
