import { portrait, site } from '../data/content'
import { ArrowDown, ArrowUpRight, GitHubIcon, MailIcon, MapPinIcon } from './Icons'
import { Reveal } from './Reveal'

const stack = ['Python', 'FastAPI', 'React', 'Supabase', 'LLM integration', 'RAG']

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-x-clip pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* ── Copy ───────────────────────────────────────────── */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-pulse-dot" />
                </span>
                <span className="font-mono text-2xs uppercase tracking-[0.24em] text-haze">
                  {site.location}
                </span>
                <span className="h-px w-10 bg-white/15" aria-hidden />
              </div>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-6 text-balance font-display text-[clamp(2.6rem,7.4vw,4.6rem)] font-semibold leading-[0.98] tracking-tightest text-paper">
                Victoria <span className="gradient-text">Abah</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-accent sm:text-sm">
                <span>AI Engineer</span>
                <span className="text-haze/40" aria-hidden>
                  /
                </span>
                <span>Python Developer</span>
              </p>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-7 max-w-xl text-base leading-[1.75] text-haze sm:text-lg">
                {site.intro}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary group">
                  Explore My Projects
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-ghost"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View GitHub
                </a>
                <a href="#contact" className="btn-quiet group">
                  <MailIcon className="h-4 w-4" />
                  Contact Me
                </a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-12 border-t border-white/[0.07] pt-6">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.24em] text-haze/80">
                  Working with
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {stack.map((item) => (
                    <li key={item} className="font-mono text-xs text-haze/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* ── Portrait ───────────────────────────────────────── */}
          <Reveal delay={220} className="relative">
            <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:max-w-[26rem]">
              {/* Glow */}
              <div
                className="absolute -inset-5 rounded-[2.5rem] bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.22),transparent_60%)] blur-2xl"
                aria-hidden
              />
              {/* Offset ring */}
              <div
                className="absolute -inset-2 rounded-[2rem] border border-accent/15"
                aria-hidden
              />

              <figure className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-ink-850 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]">
                <picture>
                  <source srcSet={portrait.webp} type="image/webp" />
                  <img
                    src={portrait.jpg}
                    alt={portrait.alt}
                    width={portrait.width}
                    height={portrait.height}
                    className="aspect-[4/5] w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </picture>

                <div
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent"
                  aria-hidden
                />

                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="font-display text-sm font-medium text-paper">{site.name}</p>
                    <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-accent/90">
                      AI Engineer
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-ink-950/70 px-2.5 py-1 font-mono text-[0.625rem] text-haze backdrop-blur">
                    <MapPinIcon className="h-3 w-3 text-accent" />
                    Benue State
                  </span>
                </figcaption>
              </figure>

              {/* Corner ticks */}
              <span
                className="absolute -left-3 -top-3 h-6 w-6 rounded-tl-lg border-l border-t border-accent/50"
                aria-hidden
              />
              <span
                className="absolute -bottom-3 -right-3 h-6 w-6 rounded-br-lg border-b border-r border-accent/50"
                aria-hidden
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-16 hidden lg:block">
          <a
            href="#about"
            className="inline-flex items-center gap-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.24em] text-haze/80 transition-colors hover:text-accent"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-float" />
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}
