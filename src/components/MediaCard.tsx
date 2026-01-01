import { cn } from '../ui/cn'

export function MediaCard({
  title,
  subtitle,
  imageUrl,
  badge,
  meta,
  href = '#',
  size = 'md',
}: {
  title: string
  subtitle?: string
  imageUrl: string
  badge?: string
  meta?: string
  href?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const cardSize =
    size === 'lg'
      ? 'w-[86vw] sm:w-[520px] md:w-[580px] h-[420px]'
      : size === 'sm'
        ? 'w-[78vw] sm:w-[320px] md:w-[360px] h-[290px]'
        : 'w-[82vw] sm:w-[420px] md:w-[460px] h-[340px]'

  return (
    <a
      href={href}
      className={cn(
        'group relative snap-start overflow-hidden',
        'rounded-[var(--radius-card)] border border-[color:var(--line)]',
        'bg-[color:var(--bg-2)]',
        'transition duration-700 ease-out hover:-translate-y-1 hover:border-white/18',
        cardSize
      )}
      aria-label={title}
    >
      <img
        src={imageUrl}
        alt=""
        className={cn(
          'absolute inset-0 h-full w-full object-cover',
          'opacity-85 transition duration-[900ms] ease-out group-hover:scale-[1.03] group-hover:opacity-95'
        )}
        loading="lazy"
        decoding="async"
      />

      <div
        className={cn(
          'absolute inset-0',
          'bg-gradient-to-t from-black/80 via-black/30 to-black/10',
          'transition duration-700 group-hover:from-black/85'
        )}
      />
      <div className="absolute inset-0 bg-[radial-gradient(1200px_500px_at_50%_10%,rgba(255,255,255,0.12),transparent_55%)] opacity-60" />

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          {badge ? (
            <span
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium',
                'border border-white/10 bg-black/35 text-white/90 backdrop-blur-md'
              )}
            >
              <span className="inline-block size-1.5 rounded-full bg-[color:var(--accent-b)]" />
              {badge}
            </span>
          ) : (
            <span />
          )}

          {meta ? (
            <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] text-white/80 backdrop-blur-md">
              {meta}
            </span>
          ) : null}
        </div>

        <div className="max-w-[34rem]">
          <h3 className="text-balance text-lg font-semibold tracking-[-0.01em] sm:text-xl">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-2 text-pretty text-sm leading-relaxed text-white/74">
              {subtitle}
            </p>
          ) : null}
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-white/80">
            <span className="h-px w-7 bg-white/30 transition duration-700 group-hover:w-10" />
            Explore
          </div>
        </div>
      </div>
    </a>
  )
}

