"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { ProjectImage } from "@/lib/data/types"
import { cn } from "@/lib/utils"

interface ImageSlideshowProps {
  images: ProjectImage[]
  alt: string
  className?: string
  priority?: boolean
}

export function ImageSlideshow({ images, alt, className, priority = false }: ImageSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goPrev = () => setCurrentIndex((i) => (i - 1 + images.length) % images.length)
  const goNext = () => setCurrentIndex((i) => (i + 1) % images.length)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      goNext()
    }
  }

  const current = images[currentIndex]

  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:aspect-[16/10]",
        className,
      )}
      tabIndex={0}
      role="region"
      aria-label={`${alt} screenshots`}
      onKeyDown={handleKeyDown}
    >
      <Image
        src={current.src}
        alt={`${alt}, ${current.label}`}
        fill
        sizes="(max-width: 64rem) 100vw, 64rem"
        className="object-contain"
        priority={priority && currentIndex === 0}
      />

      {/* Label + counter */}
      <div aria-live="polite" className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 border-t border-border bg-background px-3 py-2">
        <span className="text-xs text-foreground">{current.label}</span>
        <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
          {currentIndex + 1}/{images.length}
        </span>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={goPrev}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 border border-border bg-background p-2.5 text-foreground hover:text-accent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={goNext}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 border border-border bg-background p-2.5 text-foreground hover:text-accent"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute left-1/2 top-2 z-10 flex -translate-x-1/2 border border-border bg-background">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to screenshot ${index + 1}`}
                onClick={() => setCurrentIndex(index)}
                aria-pressed={index === currentIndex}
                className="group grid h-7 w-6 place-items-center"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground group-aria-pressed:bg-accent" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
