"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "lucide-react";
import { cn } from "./utils";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function Command({
  className,
  ...props
}) {
    ...props,
        children: title
      className: "overflow-hidden p-0",
    "data-slot": "command-input-wrapper",
    className: "flex h-9 items-center gap-2 border-b px-3",
      "data-slot": "command-input",
      className: cn("placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50", className),
      ...props
    })]
  });
}
function CommandList({
  className,
  ...props
}) {
    "data-slot": "command-empty",
    className: "py-6 text-center text-sm",
    ...props
  });
}
function CommandGroup({
  className,
  ...props
}) {
    "data-slot": "command-separator",
    className: cn("bg-border -mx-1 h-px", className),
    ...props
  });
}
function CommandItem({
  className,
  ...props
}) {
    "data-slot": "command-shortcut",
    className: cn("text-muted-foreground ml-auto text-xs tracking-widest", className),
    ...props
  });
}
export { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator };
