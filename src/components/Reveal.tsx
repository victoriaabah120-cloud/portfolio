import type { ElementType, ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  /** Stagger in milliseconds, applied as a transition delay. */
  delay?: number
  as?: ElementType
  className?: string
}

/**
 * Wraps content in the shared scroll-reveal treatment. The class is picked up by
 * `useReveal`, which flips it to `is-visible` on first intersection.
 */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }: RevealProps) {
  return (
    <Tag
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
