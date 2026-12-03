export default function MobileCircuitFrame() {
  return (
    <svg className="mobile-circuit-frame" viewBox="0 0 430 390" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="mobile-frame-trace" d="M12 74h56q15 0 15 15v22m335 183h-55q-15 0-15-15v-22" />
        <path className="mobile-frame-trace mobile-frame-trace-secondary" d="M22 320h39q13 0 13-13v-18m315-205h-38q-13 0-13 13v18" />
        <circle cx="12" cy="74" r="4" fill="var(--cream)" />
        <circle cx="418" cy="294" r="4" fill="var(--cream)" />
      </g>
    </svg>
  )
}
