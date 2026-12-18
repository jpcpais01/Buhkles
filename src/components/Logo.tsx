/** The buckle mark: frame, bar and prong forming a "B". */
export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="2.5" y="6.5" width="27" height="19" rx="6.5" stroke="currentColor" strokeWidth="3" />
      <rect x="10" y="7" width="3.2" height="18" rx="1.2" fill="currentColor" />
      <rect x="10.5" y="14.4" width="15" height="3.2" rx="1.6" fill="currentColor" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="logo">
      <Mark />
      <span className="logo__word">BUHKEL</span>
    </span>
  )
}
