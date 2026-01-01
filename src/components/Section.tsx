import type { ReactNode } from 'react'

export function Section({
  kicker,
  title,
  description,
  children,
}: {
  kicker?: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="py-14 sm:py-18">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <header className="mb-7 sm:mb-10">
          {kicker ? (
            <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[color:var(--muted-2)]">
              {kicker}
            </p>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[62rem]">
              <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                {title}
              </h2>
              {description ? (
                <p className="mt-3 max-w-[56rem] text-pretty text-sm leading-relaxed text-[color:var(--muted)] sm:text-base">
                  {description}
                </p>
              ) : null}
            </div>
          </div>
        </header>
        {children}
      </div>
    </section>
  )
}

