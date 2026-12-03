export default function OscilloscopeWaveform() {
  return (
    <svg className="oscilloscope" viewBox="0 0 250 118" role="img" aria-label="Animated oscilloscope waveform">
      <defs>
        <pattern id="scope-grid" width="25" height="19.5" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V19.5" fill="none" stroke="currentColor" strokeOpacity=".16" strokeWidth=".7" />
        </pattern>
      </defs>
      <rect x=".5" y=".5" width="249" height="117" rx="10" fill="url(#scope-grid)" stroke="currentColor" strokeOpacity=".28" />
      <path className="waveform-line" d="M8 59h13c10 0 10-40 23-40s12 80 26 80 13-80 27-80 12 80 27 80 13-80 27-80 12 80 26 80 13-47 27-47h25" />
      <path className="waveform-pulse" d="M8 59h13c10 0 10-40 23-40s12 80 26 80 13-80 27-80 12 80 27 80 13-80 27-80 12 80 26 80 13-47 27-47h25" />
    </svg>
  )
}
