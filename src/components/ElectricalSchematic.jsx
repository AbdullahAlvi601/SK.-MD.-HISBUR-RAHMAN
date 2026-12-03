export default function ElectricalSchematic() {
  return (
    <svg className="electrical-schematic" viewBox="0 0 250 160" role="img" aria-label="Operational amplifier circuit schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 38h61l28 0 66 42-66 42H73V38M73 83H12M106 80h42l18-22h50M166 80v36h38" />
        <path d="M160 39h25m-20-5 9 5-9 5M166 117h39m-32-5 9 5-9 5M16 31v14m-5-7h10M16 76v14m-5-7h10" />
        <path d="M218 58h14l4 4 6-8 6 8 6-8 6 8h12M205 116h11l5-5 6 10 6-10 6 10 6-10 5 5h14" transform="translate(-14 0)" />
        <path d="M46 130v12m-8 0h16m-13 5h10m-7 5h4" />
      </g>
      <g fill="currentColor" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600">
        <text x="81" y="62">−</text><text x="81" y="110">+</text>
      </g>
      <circle cx="73" cy="83" r="3" fill="currentColor" />
      <circle cx="166" cy="80" r="3" fill="currentColor" />
    </svg>
  )
}
