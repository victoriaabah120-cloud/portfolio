import { skillGroups } from '../data/content'
import { CodeIcon, DatabaseIcon, LayersIcon, SparkIcon, TerminalIcon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons = [CodeIcon, TerminalIcon, LayersIcon, SparkIcon, DatabaseIcon]
const spans = ['', '', '', 'lg:col-span-2', '']

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="The stack I reach for, and why."
          lead="Every technology here is one I have used in a project of my own — nothing listed for the sake of a keyword."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index] ?? CodeIcon
            return (
              <Reveal key={group.label} delay={index * 70} className={spans[index]}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-6 transition-all duration-500 ease-smooth hover:border-accent/30 hover:from-white/[0.07]">
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/[0.07] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden
                  />

                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-ink-900/80 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xs text-haze/80">{group.index}</span>
                  </div>

                  <h3 className="mt-5 font-display text-base font-medium tracking-tight text-paper">
                    {group.label}
                  </h3>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="chip transition-colors duration-300 hover:border-accent/30 hover:text-paper">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
