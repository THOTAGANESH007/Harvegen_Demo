'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { FiChevronLeft, FiChevronRight, FiArrowUpRight } from 'react-icons/fi'
import { HeroSliderSkeleton } from './ui/skeletons'

// Fallback slides — used when the CMS has no hero slides yet.
const FALLBACK_SLIDES = [
  {
    _id: 'f1',
    imageURL: '/iot2.jpg',
    subtitle: 'Embedded C',
    title: 'From registers to real products',
    description: 'Master microcontrollers and embedded C with hands-on, production-style projects.',
    ctaText: 'Explore projects',
    ctaLink: '/projects',
  },
  {
    _id: 'f2',
    imageURL: '/iot3.jpg',
    subtitle: 'IoT',
    title: 'Connected devices, end to end',
    description: 'Sensors, ESP8266 and cloud dashboards — wired up and explained.',
    ctaText: 'View IoT projects',
    ctaLink: '/projects',
  },
  {
    _id: 'f3',
    imageURL: '/vlsi 2.jpg',
    subtitle: 'VLSI & FPGA',
    title: 'Digital hardware design',
    description: 'Verilog, FPGA workflows and hardware acceleration fundamentals.',
    ctaText: 'Explore hardware',
    ctaLink: '/projects',
  },
  {
    _id: 'f4',
    imageURL: '/iot.jpeg',
    subtitle: 'ARM Cortex-M',
    title: 'STM32 and LPC1768 from scratch',
    description: 'Clock trees, GPIO, timers and interrupts on real ARM silicon.',
    ctaText: 'Browse MCUs',
    ctaLink: '/microcontrollers',
  },
]

/**
 * Hero showcase — a framed carousel of CMS-managed slides (Admin → Hero slider).
 */
export default function HeroBanner() {
  const [slides, setSlides] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 28 }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ])

  useEffect(() => {
    let cancelled = false
    fetch('/api/hero-slider')
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return
        setSlides(json.success && Array.isArray(json.data) && json.data.length > 0 ? json.data : FALLBACK_SLIDES)
      })
      .catch(() => !cancelled && setSlides(FALLBACK_SLIDES))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    onSelect()
  }, [emblaApi])

  const scrollTo = useCallback((i) => emblaApi?.scrollTo(i), [emblaApi])

  if (loading) return <HeroSliderSkeleton />

  return (
    <div className="relative rounded-2xl border border-ink-200 bg-white/70 p-1.5 shadow-card-hover backdrop-blur">
      <div className="relative overflow-hidden rounded-xl bg-ink-900" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {slides.map((slide, i) => (
            <div key={slide._id} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative aspect-[4/3] w-full">
                <img
                  src={slide.imageURL}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  {slide.subtitle && (
                    <span className="mb-3 inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium text-white ring-1 ring-inset ring-white/20 backdrop-blur">
                      {slide.subtitle}
                    </span>
                  )}
                  <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{slide.title}</h2>
                  {slide.description && (
                    <p className="mt-1.5 line-clamp-2 max-w-md text-sm leading-relaxed text-ink-200">{slide.description}</p>
                  )}
                  {slide.ctaLink && (
                    <Link
                      href={slide.ctaLink}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white underline-offset-4 hover:underline"
                    >
                      {slide.ctaText || 'Learn more'} <FiArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {slides.length > 1 && (
          <div className="absolute right-4 top-4 flex gap-1.5">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-950/40 text-white ring-1 ring-inset ring-white/15 backdrop-blur transition-colors hover:bg-ink-950/60"
            >
              <FiChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-950/40 text-white ring-1 ring-inset ring-white/15 backdrop-blur transition-colors hover:bg-ink-950/60"
            >
              <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {slides.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 pb-1 pt-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === selectedIndex}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === selectedIndex ? 'w-6 bg-ink-900' : 'w-1.5 bg-ink-300 hover:bg-ink-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
