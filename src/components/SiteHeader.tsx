import { cn } from '../ui/cn'
import { IconMenu, IconSearch, IconSparkle } from '../ui/icons'

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div
          className={cn(
            'pointer-events-auto mt-4 flex items-center justify-between gap-3',
            'rounded-full border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl',
            'shadow-[0_10px_40px_rgba(0,0,0,0.35)]'
          )}
        >
          <a href="#" className="flex items-center gap-2.5" aria-label="GoKyrgyz home">
            <span className="grid size-9 place-items-center rounded-full bg-white/10">
              <IconSparkle className="size-[18px] text-white/90" />
            </span>
            <span className="hidden sm:block">
              <span className="block text-sm font-semibold tracking-[-0.01em]">GoKyrgyz</span>
              <span className="block text-[11px] text-white/60">National travel atlas</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-white/75 md:flex">
            <a className="transition duration-700 hover:text-white" href="#inspire">
              Inspire
            </a>
            <a className="transition duration-700 hover:text-white" href="#explore">
              Explore
            </a>
            <a className="transition duration-700 hover:text-white" href="#plan">
              Plan
            </a>
            <a className="transition duration-700 hover:text-white" href="#engage">
              Engage
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <label className="hidden md:block">
              <span className="sr-only">Search</span>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-2">
                <IconSearch className="size-4 text-white/70" />
                <input
                  placeholder="Search lakes, routes, yurts…"
                  className={cn(
                    'w-[260px] bg-transparent text-sm text-white/90 placeholder:text-white/40',
                    'outline-none'
                  )}
                />
              </div>
            </label>

            <button
              type="button"
              className={cn(
                'grid size-10 place-items-center rounded-full',
                'border border-white/10 bg-black/25 text-white/80',
                'transition duration-700 hover:bg-black/40 hover:text-white md:hidden'
              )}
              aria-label="Search"
            >
              <IconSearch className="size-[18px]" />
            </button>

            <button
              type="button"
              className={cn(
                'grid size-10 place-items-center rounded-full',
                'border border-white/10 bg-black/25 text-white/80',
                'transition duration-700 hover:bg-black/40 hover:text-white'
              )}
              aria-label="Open menu"
            >
              <IconMenu className="size-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

