import { cn } from '../ui/cn'
import { IconPin } from '../ui/icons'

function Chip({ children }: { children: string }) {
  return (
    <button
      type="button"
      className={cn(
        'rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs text-white/80',
        'backdrop-blur-md transition duration-700 hover:bg-black/35 hover:border-white/16'
      )}
    >
      {children}
    </button>
  )
}

export function PlannerModule() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div
        className={cn(
          'relative overflow-hidden rounded-[28px] border border-[color:var(--line)] bg-[color:var(--bg-2)]',
          'min-h-[420px]'
        )}
      >
        <img
          src="https://images.unsplash.com/photo-1520967824495-b529aeba26df?auto=format&fit=crop&w=2200&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_30%_20%,rgba(73,199,255,0.18),transparent_60%)]" />

        <div className="relative p-5 sm:p-7">
          <div className="flex flex-wrap gap-2">
            <Chip>Season: Summer</Chip>
            <Chip>Tempo: Scenic</Chip>
            <Chip>Interests: Lakes</Chip>
            <Chip>Stay: Yurt camp</Chip>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[22px] border border-white/10 bg-black/30 p-4 backdrop-blur-md">
              <p className="text-xs font-medium tracking-[0.18em] text-white/55">START</p>
              <p className="mt-2 text-sm font-semibold">Bishkek</p>
              <p className="mt-1 text-xs text-white/60">Easy pickups, supplies, first night.</p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-black/30 p-4 backdrop-blur-md">
              <p className="text-xs font-medium tracking-[0.18em] text-white/55">FINISH</p>
              <p className="mt-2 text-sm font-semibold">Issyk-Kul loop</p>
              <p className="mt-1 text-xs text-white/60">Sunset shores + canyon detours.</p>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute left-8 top-[52%] hidden -translate-y-1/2 sm:block">
          <div className="grid size-12 place-items-center rounded-full border border-white/12 bg-black/35 text-white/90 backdrop-blur-md">
            <IconPin className="size-6" />
          </div>
        </div>
        <div className="pointer-events-none absolute right-10 top-[42%] hidden sm:block">
          <div className="grid size-10 place-items-center rounded-full border border-white/12 bg-black/35 text-white/90 backdrop-blur-md">
            <IconPin className="size-5" />
          </div>
        </div>
      </div>

      <aside className="rounded-[28px] border border-[color:var(--line)] bg-black/20 p-5 backdrop-blur-sm sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-white/55">PLAN</p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">Build a route in minutes</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/68">
              Pick a travel style, then refine with soft filters. We’ll surface routes that feel spacious,
              not rushed.
            </p>
          </div>
          <span className="hidden rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs text-white/70 sm:inline">
            Beta
          </span>
        </div>

        <div className="mt-7 space-y-3">
          {[
            { title: 'Day 1', body: 'Bishkek → Ala-Archa (easy hike, glacier views)' },
            { title: 'Day 2', body: 'Kochkor → Song-Köl (yurt night, stargazing)' },
            { title: 'Day 3', body: 'Issyk-Kul south shore (canyons + hot springs)' },
          ].map((row) => (
            <div
              key={row.title}
              className="rounded-[22px] border border-white/10 bg-black/25 p-4 transition duration-700 hover:bg-black/35"
            >
              <p className="text-xs font-medium tracking-[0.18em] text-white/55">{row.title}</p>
              <p className="mt-2 text-sm text-white/82">{row.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            className={cn(
              'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold',
              'bg-white text-black transition duration-700 hover:bg-white/90'
            )}
          >
            Start planning
          </button>
          <button
            type="button"
            className={cn(
              'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold',
              'border border-white/12 bg-black/20 text-white/90 backdrop-blur-md',
              'transition duration-700 hover:bg-black/35 hover:border-white/18'
            )}
          >
            View map
          </button>
        </div>
      </aside>
    </div>
  )
}

