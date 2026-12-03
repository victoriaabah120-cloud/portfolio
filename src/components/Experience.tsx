import { development, experience } from '../data/content'
import { CheckIcon, SparkIcon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Engineering Experience"
          title="Practical experience, earned by shipping."
          lead="This is project engineering experience: the work behind the applications above. It is not a list of employment positions, and none is implied."
        />

        <ol className="mt-14 space-y-3">
          {experience.map((entry, index) => (
            <Reveal
              as="li"
              key={entry.role}
              delay={index * 70}
              className="group relative grid gap-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors duration-500 hover:border-accent/25 hover:bg-white/[0.035] sm:p-8 lg:grid-cols-[7rem_1fr]"
            >
                <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-2">
                  <span className="font-mono text-xs text-accent/80">{entry.period}</span>
                  <span className="h-px flex-1 bg-white/10 lg:hidden" aria-hidden />
                  <span className="hidden h-8 w-px bg-gradient-to-b from-accent/50 to-transparent lg:block" aria-hidden />
                </div>

                <div>
                  <h3 className="font-display text-lg font-medium tracking-tight text-paper sm:text-xl">
                    {entry.role}
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-[1.8] text-haze">{entry.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {entry.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-haze/85"
                      >
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent/70" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {entry.stack.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Development() {
  return (
    <section id="development" className="relative pb-24 sm:pb-28 lg:pb-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            index="05"
            eyebrow="Professional Development"
            title="Learning in public, with review."
          />

          <Reveal delay={100}>
            <article className="relative overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.08] via-white/[0.02] to-transparent p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
                aria-hidden
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-accent">
                  <SparkIcon className="h-4 w-4" />
                  <span className="font-mono text-2xs uppercase tracking-[0.2em]">
                    {development.role}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-haze/80">
                  Fellowship
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-paper">
                {development.programme}
              </h3>

              <p className="mt-4 text-sm leading-[1.8] text-haze">{development.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                {development.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-haze/85"
                  >
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent/70" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-haze/80">
                No certificates or credentials are claimed here beyond the fellowship itself.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
