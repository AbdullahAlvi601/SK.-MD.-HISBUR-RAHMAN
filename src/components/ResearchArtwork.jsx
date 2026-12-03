export default function ResearchArtwork({ variant = 'hybrid-grid' }) {
  const isSolar = variant === 'solar-cell'
  return <figure className="research-artwork" aria-label="Decorative engineering illustration">
    <svg viewBox="0 0 420 220" role="img" aria-label={isSolar ? 'Decorative solar cell circuit illustration' : 'Decorative hybrid energy system illustration'}>
      <defs><linearGradient id={`research-copper-${variant}`} x1="0" x2="1"><stop stopColor="currentColor" stopOpacity="0.18" /><stop offset="1" stopColor="currentColor" /></linearGradient></defs>
      <path className="research-art-grid" d="M15 30H405M15 75H405M15 120H405M15 165H405M60 10V210M130 10V210M200 10V210M270 10V210M340 10V210" />
      {isSolar ? <>
        <path className="research-art-trace" stroke={`url(#research-copper-${variant})`} d="M30 160h72v-38h70v-56h70v36h75" />
        <path className="research-art-trace is-secondary" d="M81 194v-38h72v-34h67v45h124" />
        <rect className="research-art-panel" x="186" y="64" width="67" height="65" rx="4" />
        <path className="research-art-panel-lines" d="M202 64v65m17-65v65m17-65v65m-50-43h67m-67 20h67" />
        <circle className="research-art-node" cx="102" cy="160" r="7" /><circle className="research-art-node" cx="317" cy="102" r="7" />
        <path className="research-art-sun" d="M330 45v-16m0 57v-16m28-12h16m-58 0h-16m34-20 12-12m-12 65 12 12m-40-12-12 12m0-65-12-12" />
      </> : <>
        <path className="research-art-trace" stroke={`url(#research-copper-${variant})`} d="M24 159h76v-43h76V63h74v45h62v-50h83" />
        <path className="research-art-trace is-secondary" d="M58 194v-36h75v-42h74v45h68v-29h91" />
        <circle className="research-art-node" cx="100" cy="159" r="7" /><circle className="research-art-node" cx="250" cy="108" r="7" /><circle className="research-art-node" cx="312" cy="58" r="7" />
        <path className="research-art-wind" d="M175 165v-50m0 0-28 17m28-17 28 17m-28-17 14-30m-14 30-14-30M330 158V91m0 67-29 18m29-18 29 18" />
        <path className="research-art-building" d="M255 194v-48h44v48m-35-30h8m11 0h8m-27 14h8m11 0h8" />
      </>}
      <text x="25" y="26">DECORATIVE ENGINEERING STUDY</text>
    </svg>
    <figcaption>Illustrative diagram, not a research figure.</figcaption>
  </figure>
}
