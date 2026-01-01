import { cn } from '../ui/cn'
import { IconArrowRight, IconSearch } from '../ui/icons'

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <button
        type="button"
        className={cn(
          'group flex items-center gap-2 rounded-full px-4 py-3',
          'border border-white/10 bg-black/35 text-white/90 backdrop-blur-xl',
          'shadow-[0_12px_40px_rgba(0,0,0,0.35)]',
          'transition duration-700 hover:bg-black/55 hover:border-white/18'
        )}
        aria-label="Plan a trip"
      >
        <span className="grid size-9 place-items-center rounded-full bg-white/10">
          <IconArrowRight className="size-5 text-white/90 transition duration-700 group-hover:translate-x-0.5" />
        </span>
        <span className="text-sm font-semibold">Plan trip</span>
      </button>

      <button
        type="button"
        className={cn(
          'grid size-12 place-items-center rounded-full',
          'border border-white/10 bg-black/35 text-white/90 backdrop-blur-xl',
          'shadow-[0_12px_40px_rgba(0,0,0,0.35)]',
          'transition duration-700 hover:bg-black/55 hover:border-white/18'
        )}
        aria-label="Search"
      >
        <IconSearch className="size-5" />
      </button>
    </div>
  )
}

