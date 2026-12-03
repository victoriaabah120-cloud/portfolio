/** Fixed atmospheric layer: soft cyan and blue light behind a fine grid. */
export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-ink-950" />

      {/* Aurora glows */}
      <div className="absolute -left-[15%] -top-[20%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16),transparent_62%)] blur-2xl animate-drift" />
      <div className="absolute -right-[18%] top-[6%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.14),transparent_65%)] blur-2xl" />
      <div className="absolute bottom-[-22%] left-[28%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(14,116,144,0.16),transparent_68%)] blur-3xl" />

      {/* Grid */}
      <div className="absolute inset-0 grid-lines opacity-70" />

      {/* Grain */}
      <div className="absolute inset-0 noise" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(4,7,13,0.75)_100%)]" />
    </div>
  )
}
