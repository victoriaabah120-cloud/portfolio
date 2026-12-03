import { navItems, site } from '../data/content'
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.07] bg-ink-950/60">
      <div className="shell py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] font-display text-sm font-semibold text-accent">
                VA
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-sm font-medium tracking-tight text-paper">
                  {site.name}
                </span>
                <span className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-haze/80">
                  {site.title}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-haze/80">
              AI Engineer and Python Developer building AI-powered applications and practical
              software solutions from {site.location}.
            </p>

            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-flex items-center gap-2 text-xs text-haze transition-colors hover:text-accent"
            >
              <MailIcon className="h-3.5 w-3.5 shrink-0" />
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-4">
            <ul className="space-y-1">
              {navItems.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block py-1.5 text-xs text-haze transition-colors hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-1">
              {navItems.slice(3).map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block py-1.5 text-xs text-haze transition-colors hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-haze transition-colors hover:border-accent/40 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-haze transition-colors hover:border-accent/40 hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Send an email"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-haze transition-colors hover:border-accent/40 hover:text-accent"
            >
              <MailIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-haze/80">
            © {year} {site.name} · {site.title}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-haze/80 transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
