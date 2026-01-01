import { useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../ui/cn'
import { IconArrowLeft, IconArrowRight } from '../ui/icons'

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
}

export function Carousel({
  ariaLabel,
  children,
  className,
}: {
  ariaLabel: string
  children: ReactNode
  className?: string
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)

  const behavior = useMemo(() => (prefersReducedMotion() ? 'auto' : 'smooth'), [])

  function scrollByPx(px: number) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: px, behavior })
  }

  return (
    <div className={cn('relative', className)}>
      <div
        ref={scrollerRef}
        className={cn(
          'scrollbar-none flex gap-4 overflow-x-auto pb-2',
          'snap-x snap-mandatory',
          '[-webkit-overflow-scrolling:touch]'
        )}
        aria-label={ariaLabel}
        role="region"
      >
        {children}
      </div>

      <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 gap-2 pr-2 sm:flex">
        <button
          type="button"
          className={cn(
            'pointer-events-auto grid size-10 place-items-center rounded-full',
            'border border-[color:var(--line)] bg-black/35 backdrop-blur-md',
            'text-white/80 transition duration-700 hover:bg-black/55 hover:text-white'
          )}
          onClick={() => scrollByPx(-560)}
          aria-label="Scroll left"
        >
          <IconArrowLeft className="size-5" />
        </button>
        <button
          type="button"
          className={cn(
            'pointer-events-auto grid size-10 place-items-center rounded-full',
            'border border-[color:var(--line)] bg-black/35 backdrop-blur-md',
            'text-white/80 transition duration-700 hover:bg-black/55 hover:text-white'
          )}
          onClick={() => scrollByPx(560)}
          aria-label="Scroll right"
        >
          <IconArrowRight className="size-5" />
        </button>
      </div>
    </div>
  )
}

