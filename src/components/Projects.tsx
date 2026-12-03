import { projects, type Project } from '../data/content'
import { ArrowUpRight, CheckIcon, LayersIcon } from './Icons'
import { ProjectLinks, ProjectVisual } from './ProjectVisual'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

function StatusPill({ project }: { project: Project }) {
  const live = project.status === 'Live'
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">
      <span className="relative flex h-1.5 w-1.5">
        <span
          className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-accent animate-pulse-dot' : 'bg-haze/60'}`}
        />
      </span>
      <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-haze">
        {project.status}
      </span>
    </span>
  )
}

function TechList({ tech }: { tech: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  )
}

function HighlightList({ items, limit }: { items: readonly string[]; limit?: number }) {
  const shown = limit ? items.slice(0, limit) : items
  return (
    <ul className="space-y-2.5">
      {shown.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-haze">
          <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent/80" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="group surface-card transition-colors duration-500 hover:border-accent/25">
      <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
        <div className="order-2 flex min-w-0 flex-col p-6 sm:p-8 lg:order-1 lg:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill project={project} />
            <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-haze/80">
              Featured
            </span>
          </div>

          <h3 className="mt-5 flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
            {project.name}
            <ArrowUpRight className="h-5 w-5 text-haze/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </h3>
          <p className="mt-2 text-sm text-accent/90">{project.tagline}</p>

          <p className="mt-5 text-sm leading-[1.8] text-haze">{project.description}</p>

          <div className="mt-6 border-t border-white/[0.06] pt-6">
            <h4 className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-haze/80">
              What&rsquo;s built
            </h4>
            <div className="mt-4">
              <HighlightList items={project.highlights} />
            </div>
          </div>

          <div className="mt-6 border-t border-white/[0.06] pt-6">
            <TechList tech={project.tech} />
          </div>

          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-haze/80">
            <LayersIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-haze/40" />
            {project.statusNote}
          </p>

          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>
        </div>

        <div className="order-1 min-w-0 border-b border-white/[0.06] bg-ink-950/40 lg:order-2 lg:border-b-0 lg:border-l">
          <div className="h-full">
            <ProjectVisual project={project} />
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full min-w-0">
      <article className="group surface-card flex h-full min-w-0 flex-col transition-colors duration-500 hover:border-accent/25">
        <div className="min-w-0 border-b border-white/[0.06] bg-ink-950/40">
          <ProjectVisual project={project} />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill project={project} />
          </div>

          <h3 className="mt-4 flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
            {project.name}
            <ArrowUpRight className="h-4 w-4 text-haze/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </h3>
          <p className="mt-2 text-[0.8125rem] text-accent/90">{project.tagline}</p>

          <p className="mt-4 text-[0.8125rem] leading-[1.8] text-haze">{project.summary}</p>

          <div className="mt-5">
            <HighlightList items={project.highlights} limit={2} />
          </div>

          <div className="mt-5">
            <TechList tech={project.tech} />
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-haze/80">
            <LayersIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-haze/40" />
            {project.statusNote}
          </p>

          <div className="mt-auto pt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const rest = projects.filter((project) => project.slug !== featured.slug)

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Products built end to end."
          lead="Each project below is one I designed and built myself, from the database schema and API to the interface people actually use. Screenshots are taken from the running applications."
        />

        <Reveal className="mt-14">
          <FeaturedCard project={featured} />
        </Reveal>

        <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2">
          {rest.map((project, index) => (
            <ProjectCard key={project.slug} project={project} delay={index * 90} />
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-haze">
              More experiments and coursework live on GitHub, including a retrieval-augmented PDF
              chatbot and an AI study assistant.
            </p>
            <a
              href="https://github.com/victoriaabah120-cloud?tab=repositories"
              target="_blank"
              rel="noreferrer noopener"
              className="btn-ghost shrink-0 px-4 py-2.5 text-[0.8125rem]"
            >
              All repositories
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
