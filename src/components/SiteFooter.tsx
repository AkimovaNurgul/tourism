export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 py-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold">GoKyrgyz</p>
            <p className="mt-2 max-w-[46rem] text-sm leading-relaxed text-white/60">
              Designed as a cinematic national tourism platform concept: immersive discovery, calm navigation,
              and planning tools that stay out of the way.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            <a href="#inspire" className="transition duration-700 hover:text-white">
              Inspire
            </a>
            <a href="#explore" className="transition duration-700 hover:text-white">
              Explore
            </a>
            <a href="#plan" className="transition duration-700 hover:text-white">
              Plan
            </a>
            <a href="#engage" className="transition duration-700 hover:text-white">
              Engage
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GoKyrgyz</p>
          <p>Media loaded from remote image CDNs for demo purposes.</p>
        </div>
      </div>
    </footer>
  )
}

