import type { Project } from '../data/content'
import { ArrowUpRight, GitHubIcon } from './Icons'

function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/[0.06] bg-ink-950/80 px-3.5 py-2.5">
      <span className="flex gap-1.5" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
      </span>
      <span className="ml-1 flex-1 truncate rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[0.625rem] text-haze/80">
        {url.replace(/^https?:\/\//, '')}
      </span>
    </div>
  )
}

function Screenshot({ project }: { project: Project }) {
  if (!project.image) return null
  return (
    <div className="relative h-full overflow-hidden">
      <BrowserChrome url={project.live ?? project.repo} />
      <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9]">
        <picture>
          <source srcSet={project.image.webp} type="image/webp" />
          <img
            src={project.image.jpg}
            alt={project.image.alt}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
          />
        </picture>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent"
          aria-hidden
        />
      </div>
    </div>
  )
}

const terminalLines: Array<{ text: string; tone?: 'head' | 'accent' | 'dim' | 'note' }> = [
  { text: 'CampusFlow', tone: 'accent' },
  { text: 'IT Service Desk', tone: 'dim' },
  { text: '' },
  { text: 'DASHBOARD', tone: 'head' },
  { text: 'Total: 3   Open: 3   In Progress: 0   Resolved: 0' },
  { text: '' },
  { text: 'OPEN-TICKET QUEUE', tone: 'head' },
  { text: 'Unresolved tickets, ordered by priority then ticket ID.' },
  { text: 'Ticket ID  Title             Priority  Status    Assigned' },
  { text: '--------   ---------------   --------  --------  ----------' },
  { text: 'T001       Wi-Fi droppin...  Critical  Open      Unassigned' },
  { text: 'T002       Student porta...  High      Open      Unassigned' },
  { text: 'T003       Projector not...  Low       Open      Unassigned' },
  { text: '' },
  { text: 'TICKET REPORTS', tone: 'head' },
  { text: 'Critical: 1   High: 1   Medium: 0   Low: 1' },
  { text: 'Successful changes saved as they happen.', tone: 'note' },
]

function Terminal({ repo }: { repo: string }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#04070d]">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-ink-950/80 px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </span>
        <span className="ml-1 flex-1 truncate font-mono text-[0.625rem] text-haze/80">
          python3 main.py
        </span>
        <span className="font-mono text-[0.625rem] text-accent/70">stdlib only</span>
      </div>

      <div className="min-w-0 flex-1 overflow-x-auto p-4 sm:p-5">
        <pre className="w-max min-w-full font-mono text-[0.5625rem] leading-[1.8] text-haze/80 sm:text-[0.6875rem]">
          <code>
            {terminalLines.map((line, index) => (
              <span
                key={`${index}-${line.text}`}
                className={
                  line.tone === 'accent'
                    ? 'block font-medium text-accent'
                    : line.tone === 'head'
                      ? 'block font-medium text-paper'
                      : line.tone === 'dim'
                        ? 'block text-haze/80'
                        : line.tone === 'note'
                          ? 'block text-haze/80'
                          : 'block text-haze/85'
                }
              >
                {line.text || '\u00A0'}
              </span>
            ))}
          </code>
        </pre>
      </div>

      <div className="border-t border-white/[0.06] px-4 py-2.5 font-mono text-[0.625rem] text-haze/80">
        <span className="text-accent/70">~/</span>
        {repo.replace('https://github.com/', '')}
      </div>
    </div>
  )
}

export function ProjectVisual({ project }: { project: Project }) {
  return project.visual === 'terminal' ? (
    <Terminal repo={project.repo} />
  ) : (
    <Screenshot project={project} />
  )
}

export function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${compact ? '' : 'pt-2'}`}>
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer noopener"
          className="btn-primary group/link px-4 py-2.5 text-[0.8125rem]"
        >
          View Project
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      ) : null}
      <a
        href={project.repo}
        target="_blank"
        rel="noreferrer noopener"
        className="btn-ghost px-4 py-2.5 text-[0.8125rem]"
      >
        <GitHubIcon className="h-3.5 w-3.5" />
        View Source Code
      </a>
    </div>
  )
}
