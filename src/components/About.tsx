import { capabilities, site } from '../data/content'
import { CheckIcon, MapPinIcon, SparkIcon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="01"
              eyebrow="About"
              title={
                <>
                  Engineering that holds up
                  <br className="hidden sm:block" /> outside the demo.
                </>
              }
            />

            <Reveal delay={200}>
              <div className="surface-card mt-10 p-6">
                <div className="flex items-center gap-2 text-accent">
                  <SparkIcon className="h-4 w-4" />
                  <span className="font-mono text-2xs uppercase tracking-[0.2em]">At a glance</span>
                </div>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-haze/80">Based in</dt>
                    <dd className="flex items-center gap-1.5 text-right text-paper">
                      <MapPinIcon className="h-3.5 w-3.5 text-accent" />
                      {site.location}
                    </dd>
                  </div>
                  <div className="h-px w-full bg-white/[0.06]" aria-hidden />
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-haze/80">Focus</dt>
                    <dd className="text-right text-paper">Applied AI &amp; backend systems</dd>
                  </div>
                  <div className="h-px w-full bg-white/[0.06]" aria-hidden />
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-haze/80">Building</dt>
                    <dd className="text-right text-paper">PathSync · VICORA AI</dd>
                  </div>
                  <div className="h-px w-full bg-white/[0.06]" aria-hidden />
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-haze/80">Fellowship</dt>
                    <dd className="text-right text-paper">Learn2Earn NG</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="text-lg leading-[1.8] text-paper/90 sm:text-xl">
                I&rsquo;m an AI Engineer and Python Developer based in Benue State, Nigeria. My work sits
                where backend engineering meets applied AI: Python and FastAPI services, PostgreSQL
                and Supabase data models, React interfaces, and large language models integrated in
                ways that keep working when something upstream fails.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-6 leading-[1.8] text-haze">
                Most of what I know comes from finishing whole applications rather than isolated
                exercises. PathSync is a career platform with an AI coach, generated lessons and a
                school results compiler sharing one API. VICORA AI is an assistant with persistent
                memory, document analysis and a plugin layer for connected accounts. Building them
                meant solving the parts that never make the demo: authentication, per-school data
                isolation, database migrations, error handling, and deployment that survives a cold
                start.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 leading-[1.8] text-haze">
                I care about the details that make software trustworthy. Permissions are enforced on
                the server, not just hidden in the interface. A failed model call falls back to
                something useful instead of a blank screen. Tests describe behaviour, so a change
                that breaks a rule fails loudly.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 border-t border-white/[0.07] pt-8">
                <h3 className="font-mono text-2xs uppercase tracking-[0.24em] text-haze/80">
                  What I do
                </h3>
                <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-paper/85">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
