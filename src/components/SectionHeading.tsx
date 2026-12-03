import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
}

export function SectionHeading({ index, eyebrow, title, lead, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <Reveal>
        <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          <span className="font-mono text-2xs text-haze">{index}</span>
          <span className="h-px w-8 bg-accent/40" aria-hidden />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.15] tracking-tightest text-paper sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={140}>
          <p className="mt-5 text-base leading-relaxed text-haze sm:text-lg">{lead}</p>
        </Reveal>
      ) : null}
    </div>
  )
}
