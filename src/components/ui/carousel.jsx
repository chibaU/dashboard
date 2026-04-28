"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
    value: {
      carouselRef,
      api: api,
      opts,
      orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
      scrollPrev,
      scrollNext,
      canScrollPrev,
      canScrollNext
    },
    ref: carouselRef,
    className: "overflow-hidden",
    "data-slot": "carousel-content",
    role: "group",
    "aria-roledescription": "slide",
    "data-slot": "carousel-item",
    className: cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className),
    ...props
  });
}
function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}) {
  const {
    orientation,
    scrollPrev,
    canScrollPrev
  } = useCarousel();
      className: "sr-only",
      children: "Previous slide"
    })]
  });
}
function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}) {
  const {
    orientation,
    scrollNext,
    canScrollNext
  } = useCarousel();
      className: "sr-only",
      children: "Next slide"
    })]
  });
}
export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext };
