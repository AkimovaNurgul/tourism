import { cn } from '../ui/cn'
import { IconArrowRight } from '../ui/icons'

export function Hero() {
  return (
    <section
      id="inspire"
      className="relative min-h-[92vh] overflow-hidden pt-24 sm:pt-28"
      aria-label="GoKyrgyz hero"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2600&q=80"
          alt=""
          className="h-full w-full object-cover opacity-85"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-[color:var(--bg-1)]" />
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_20%_15%,rgba(73,199,255,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_80%_20%,rgba(49,255,138,0.14),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="max-w-[56rem]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-medium tracking-[0.16em] text-white/80 backdrop-blur-md">
            <span className="inline-block size-1.5 rounded-full bg-[color:var(--accent-g)]" />
            CINEMATIC KYRGYZSTAN
          </p>

          <h1
            className={cn(
              'mt-6 text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.035em]',
              'sm:text-6xl md:text-7xl'
            )}
          >
            Mountains. Lakes. Silence.
            <br />
            <span className="text-white/85">A premium travel atlas for Kyrgyzstan.</span>
          </h1>

          <p className="mt-6 max-w-[44rem] text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
            Discover destinations through full-bleed imagery, curated routes, and planning tools that feel
            invisible—so the landscape stays front and center.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#explore"
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold',
                'bg-white text-black',
                'transition duration-700 ease-out hover:bg-white/90'
              )}
            >
              Explore destinations
              <IconArrowRight className="size-5" />
            </a>
            <a
              href="#plan"
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold',
                'border border-white/12 bg-black/25 text-white/90 backdrop-blur-md',
                'transition duration-700 ease-out hover:bg-black/40 hover:border-white/18'
              )}
            >
              Build a route
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {[
              { k: 'Best season', v: 'May → Oct' },
              { k: 'Style', v: 'Slow, scenic' },
              { k: 'Highlights', v: 'Lakes · Yurts · Passes' },
            ].map((item) => (
              <div
                key={item.k}
                className={cn(
                  'rounded-full border border-white/10 bg-black/25 px-4 py-2',
                  'text-xs text-white/75 backdrop-blur-md'
                )}
              >
                <span className="text-white/50">{item.k}:</span> {item.v}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[color:var(--bg-1)] to-transparent" />
    </section>
  )
}

