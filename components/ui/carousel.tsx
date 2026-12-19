"use client";

import * as React from "react";
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";

type CarouselApi = UseEmblaCarouselType[1];
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0];

type CarouselProps = {
  opts?: CarouselOptions;
  orientation?: "horizontal" | "vertical";
};

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  orientation: "horizontal" | "vertical";
};

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

function Carousel({
  orientation = "horizontal",
  opts,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel({
    ...opts,
    axis: orientation === "horizontal" ? "x" : "y",
  });

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        api?.scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        api?.scrollNext();
      }
    },
    [api],
  );

  const resolvedOrientation =
    orientation || (opts?.axis === "y" ? "vertical" : "horizontal");

  return (
    <CarouselContext.Provider
      value={{ carouselRef, orientation: resolvedOrientation }}
    >
      <div
        tabIndex={0}
        onKeyDownCapture={handleKeyDown}
        className={
          className ? `relative outline-none ${className}` : "relative outline-none"
        }
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel();
  const axisClass = orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col";

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={className ? `flex ${axisClass} ${className}` : `flex ${axisClass}`}
        {...props}
      />
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel();
  const padClass = orientation === "horizontal" ? "pl-4" : "pt-4";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={
        className
          ? `min-w-0 shrink-0 grow-0 ${padClass} ${className}`
          : `min-w-0 shrink-0 grow-0 basis-full ${padClass}`
      }
      {...props}
    />
  );
}

export { type CarouselApi, Carousel, CarouselContent, CarouselItem };
