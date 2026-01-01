import { Carousel } from '../components/Carousel'
import { Hero } from '../components/Hero'
import { MediaCard } from '../components/MediaCard'
import { PlannerModule } from '../components/PlannerModule'
import { Section } from '../components/Section'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { curatedCollections, featuredDestinations, signatureExperiences } from '../content/home'
import { cn } from '../ui/cn'

export function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />

        <div id="explore" />
        <Section
          kicker="EXPLORE"
          title="Destinations that feel vast"
          description="Swipe through Kyrgyzstan’s iconic landscapes—lakes, valleys, passes—each card designed to keep the UI invisible and the media full-bleed."
        >
          <Carousel ariaLabel="Featured destinations">
            {featuredDestinations.map((d) => (
              <MediaCard
                key={d.id}
                title={d.name}
                subtitle={`${d.region} · ${d.highlight}`}
                imageUrl={d.imageUrl}
                badge={d.badge}
                href="#"
                size="md"
              />
            ))}
          </Carousel>
        </Section>

        <Section
          kicker="DISCOVER"
          title="Signature experiences"
          description="Slow, cinematic adventures—built around light, weather, and spacious itineraries."
        >
          <Carousel ariaLabel="Signature experiences">
            {signatureExperiences.map((e) => (
              <MediaCard
                key={e.id}
                title={e.name}
                subtitle={e.tone}
                meta={e.duration}
                imageUrl={e.imageUrl}
                badge={e.accent === 'g' ? 'Green routes' : e.accent === 'y' ? 'Golden hour' : 'Blue lakes'}
                href="#"
                size="sm"
              />
            ))}
          </Carousel>
        </Section>

        <Section
          kicker="COLLECTIONS"
          title="Curated paths"
          description="Editorial collections for different travel rhythms—minimal choices, strong visual hierarchy."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {curatedCollections.map((c) => (
              <a
                key={c.id}
                href="#"
                className={cn(
                  'group relative overflow-hidden rounded-[28px] border border-[color:var(--line)]',
                  'bg-[color:var(--bg-2)]',
                  'min-h-[320px] transition duration-700 ease-out hover:-translate-y-1 hover:border-white/18'
                )}
              >
                <img
                  src={c.imageUrl}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-[900ms] ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
                <div className="relative flex h-full flex-col justify-end p-6 sm:p-7">
                  <p className="text-xs font-medium tracking-[0.18em] text-white/60">COLLECTION</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-2 max-w-[42rem] text-sm leading-relaxed text-white/70">
                    {c.subtitle}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-white/80">
                    <span className="h-px w-8 bg-white/30 transition duration-700 group-hover:w-12" />
                    Open collection
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Section>

        <div id="plan" />
        <Section
          kicker="PLAN"
          title="From inspiration to itinerary"
          description="A calm planning surface: floating filters, map-like previews, and route suggestions that keep the motion slow and premium."
        >
          <PlannerModule />
        </Section>

        <div id="engage" />
        <Section
          kicker="ENGAGE"
          title="Travel with confidence"
          description="Lightweight modules that support the journey—without adding UI noise."
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              {
                title: 'Local guides',
                body: 'Find licensed guides and community hosts—organized by region and activity.',
                accent: 'var(--accent-g)',
              },
              {
                title: 'Seasonal alerts',
                body: 'Pass closures, weather shifts, and road notes—presented clearly and quietly.',
                accent: 'var(--accent-b)',
              },
              {
                title: 'Culture notes',
                body: 'Etiquette, language basics, and yurt-stay expectations—short and practical.',
                accent: 'var(--accent-y)',
              },
            ].map((x) => (
              <div
                key={x.title}
                className={cn(
                  'relative overflow-hidden rounded-[28px] border border-[color:var(--line)] bg-black/20 p-6',
                  'backdrop-blur-sm transition duration-700 hover:bg-black/30 hover:border-white/18'
                )}
              >
                <div
                  className="absolute -right-10 -top-10 size-40 rounded-full blur-3xl opacity-30"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${x.accent}, transparent 65%)` }}
                />
                <p className="text-xs font-medium tracking-[0.18em] text-white/55">MODULE</p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{x.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{x.body}</p>
                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-4 py-2 text-xs font-semibold text-white/85 transition duration-700 hover:bg-black/40"
                >
                  Open
                  <span className="h-px w-6 bg-white/35" />
                </button>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <SiteFooter />
    </div>
  )
}

