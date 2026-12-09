"use client"

import * as React from "react"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"
import useEmblaCarousel from "embla-carousel-react"

const Carousel = React.forwardRef(({ options, plugins, ...props }, ref) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins)

  React.useImperativeHandle(ref, () => emblaRef.current, [emblaRef])

  return (
    <div ref={emblaRef} className="overflow-hidden" {...props}>
      {props.children}
    </div>
  )
})
Carousel.displayName = "Carousel"

const CarouselContent = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className="flex transition-transform duration-500 ease-out"
      {...props}
    />
  )
})
CarouselContent.displayName = "CarouselContent"

const CarouselItem = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`flex-[0_0_100%] min-w-0 ${className || ""}`}
      {...props}
    />
  )
})
CarouselItem.displayName = "CarouselItem"

const CarouselPrevious = React.forwardRef(({ className, onClick, ...props }, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Previous slide"
      onClick={onClick}
      className={`absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-ink-950/50 text-white backdrop-blur-sm transition-colors hover:bg-ink-950/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-40 ${className || ""}`}
      {...props}
    >
      <FiChevronLeft className="h-5 w-5" />
    </button>
  )
})
CarouselPrevious.displayName = "CarouselPrevious"

const CarouselNext = React.forwardRef(({ className, onClick, ...props }, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Next slide"
      onClick={onClick}
      className={`absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-ink-950/50 text-white backdrop-blur-sm transition-colors hover:bg-ink-950/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-40 ${className || ""}`}
      {...props}
    >
      <FiChevronRight className="h-5 w-5" />
    </button>
  )
})
CarouselNext.displayName = "CarouselNext"

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}
