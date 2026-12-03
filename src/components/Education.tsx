import { education } from '../data/content'
import { CheckIcon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="relative pb-24 sm:pb-28 lg:pb-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            index="06"
            eyebrow="Education"
            title="A foundation finished in full."
            lead="Secondary education completed alongside the self-taught engineering work on this site."
          />

          <Reveal delay={100}>
            <article className="surface-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-6 py-5 sm:px-8">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                    {education.institution}
                  </h3>
                  <p className="mt-1.5 text-sm text-accent/90">{education.qualification}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-haze">
                  Completed {education.completion}
                </span>
              </div>

              <div className="px-6 py-6 sm:px-8">
                <p className="max-w-2xl text-sm leading-[1.8] text-haze">{education.summary}</p>

                <dl className="mt-6 grid gap-x-8 gap-y-5 border-t border-white/[0.06] pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-2xs uppercase tracking-[0.18em] text-haze/80">
                      Institution
                    </dt>
                    <dd className="mt-1.5 text-sm text-paper">{education.institution}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-2xs uppercase tracking-[0.18em] text-haze/80">
                      Qualification
                    </dt>
                    <dd className="mt-1.5 text-sm text-paper">{education.qualification}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-2xs uppercase tracking-[0.18em] text-haze/80">
                      Completion year
                    </dt>
                    <dd className="mt-1.5 text-sm text-paper">{education.completion}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-2xs uppercase tracking-[0.18em] text-haze/80">
                      Examinations
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      {education.examinations.map((exam) => (
                        <span key={exam} className="chip">
                          <CheckIcon className="mr-1.5 h-3 w-3 text-accent/80" />
                          {exam} completed
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
