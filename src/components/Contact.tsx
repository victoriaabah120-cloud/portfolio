import { useState } from 'react'
import { site } from '../data/content'
import { ArrowUpRight, CheckIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const links = [
  {
    label: 'LinkedIn',
    value: 'in/victoriaabah-dev',
    href: site.linkedin,
    Icon: LinkedInIcon,
    description: 'Experience, background and professional updates.',
  },
  {
    label: 'GitHub',
    value: 'victoriaabah120-cloud',
    href: site.github,
    Icon: GitHubIcon,
    description: 'Source code, commits and work in progress.',
  },
] as const

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="surface-card overflow-hidden">
          <div className="relative px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent/[0.12] blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-azure/[0.10] blur-3xl"
              aria-hidden
            />

            <div className="relative grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
              <div>
                <SectionHeading
                  index="07"
                  eyebrow="Contact"
                  title={
                    <>
                      Let&rsquo;s build something
                      <br className="hidden sm:block" /> worth using.
                    </>
                  }
                  lead="I'm open to conversations about AI engineering, backend development and product work. The fastest way to reach me is LinkedIn or email."
                />

                <Reveal delay={160}>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href={`mailto:${site.email}`} className="btn-primary group">
                      <MailIcon className="h-4 w-4" />
                      Send an email
                    </a>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn-ghost"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      Connect on LinkedIn
                    </a>
                  </div>
                </Reveal>
              </div>

              <div className="space-y-3">
                <Reveal delay={80}>
                  <div className="rounded-xl border border-white/[0.08] bg-ink-950/50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent">
                          <MailIcon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-haze">
                            Email
                          </p>
                          <a
                            href={`mailto:${site.email}`}
                            className="block truncate py-0.5 text-sm text-paper transition-colors hover:text-accent"
                          >
                            {site.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="shrink-0 rounded-md border border-white/[0.08] px-2.5 py-1.5 font-mono text-[0.625rem] text-haze transition-colors hover:border-accent/40 hover:text-accent"
                        aria-label="Copy email address"
                      >
                        {copied ? (
                          <span className="flex items-center gap-1 text-accent">
                            <CheckIcon className="h-3 w-3" /> Copied
                          </span>
                        ) : (
                          'Copy'
                        )}
                      </button>
                    </div>
                    <p className="mt-2.5 pl-12 text-[0.6875rem] leading-relaxed text-haze/80">
                      Placeholder address — replace with your professional email before publishing.
                    </p>
                  </div>
                </Reveal>

                {links.map((link, index) => (
                  <Reveal key={link.label} delay={140 + index * 60}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-ink-950/50 p-4 transition-colors duration-300 hover:border-accent/30 hover:bg-ink-900/60"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent">
                          <link.Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-haze">
                            {link.label}
                          </p>
                          <p className="truncate text-sm text-paper">{link.value}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-haze/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
