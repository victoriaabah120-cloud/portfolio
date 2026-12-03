import { useEffect, useState } from 'react'
import { navItems, site } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import { CloseIcon, GitHubIcon, MenuIcon } from './Icons'

const sectionIds = navItems.map((item) => item.id)

export function Nav() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(20)
  const active = useActiveSection(sectionIds)

  // Lock body scroll and support Escape while the mobile panel is open.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink-950"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
          scrolled
            ? 'border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="shell flex h-16 items-center justify-between gap-4 sm:h-20" aria-label="Primary">
          <a
            href="#top"
            className="group flex items-center gap-3"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] font-display text-sm font-semibold tracking-tight text-accent transition-colors duration-300 group-hover:border-accent/40">
              VA
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-medium tracking-tight text-paper">
                {site.name}
              </span>
              <span className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-haze/80">
                AI Engineer
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                      isActive ? 'text-paper' : 'text-haze hover:text-paper'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ease-smooth ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      aria-hidden
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-paper transition-all duration-300 hover:border-accent/40 hover:text-accent sm:inline-flex"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-paper transition-colors duration-300 hover:border-accent/40 hover:text-accent md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 transition-[visibility] duration-300 md:hidden ${
          open ? 'visible' : 'invisible'
        }`}
      >
        <div
          className={`absolute inset-0 bg-ink-950/95 backdrop-blur-xl transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-x-0 top-16 origin-top px-5 pb-8 pt-4 transition-all duration-500 ease-smooth sm:top-20 ${
            open ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
          }`}
        >
          <ul className="flex flex-col">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/[0.06] py-4 text-lg font-medium text-paper transition-colors hover:text-accent"
                >
                  {item.label}
                  <span className="font-mono text-2xs text-haze/80">0{index + 1}</span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-ghost mt-6 w-full"
            onClick={() => setOpen(false)}
          >
            <GitHubIcon className="h-4 w-4" />
            View GitHub profile
          </a>
        </div>
      </div>
    </>
  )
}
