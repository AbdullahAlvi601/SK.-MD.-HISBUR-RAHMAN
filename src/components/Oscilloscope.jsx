import { useMemo, useState } from 'react'
import { buildWaveformPath, getWavePeriodSeconds } from '../lib/engineeringCalculations.js'

const timeWindow = 0.1

export default function Oscilloscope() {
  const [shape, setShape] = useState('sine')
  const [frequency, setFrequency] = useState(10)
  const [amplitude, setAmplitude] = useState(2)
  const [isRunning, setIsRunning] = useState(true)
  const path = useMemo(() => buildWaveformPath({ shape, frequencyHz: frequency, amplitudeV: amplitude, durationSeconds: timeWindow, width: 500, height: 160 }), [shape, frequency, amplitude])
  const period = getWavePeriodSeconds(frequency)

  function reset() { setShape('sine'); setFrequency(10); setAmplitude(2); setIsRunning(true) }

  return (
    <section className="lab-module scope-module" id="oscilloscope" aria-labelledby="scope-title">
      <header className="lab-module-heading"><p className="phase-section-kicker">Module 02 · Signals</p><h2 id="scope-title">Digital oscilloscope</h2><p>Explore ideal wave shapes over a fixed 100 ms display window.</p></header>
      <div className="scope-workbench">
        <div className="scope-display">
          <div className="scope-readout"><span>CH1 · {shape.toUpperCase()}</span><span>{frequency.toFixed(1)} Hz · {amplitude.toFixed(1)} V</span></div>
          <svg className="scope-svg" viewBox="0 0 560 222" role="img" aria-label={`${shape} wave, ${frequency} hertz, ${amplitude} volts peak amplitude, shown across 100 milliseconds`}>
            <g className="scope-grid-lines">{Array.from({ length: 11 }, (_, i) => <path key={`v${i}`} d={`M${32 + i * 50} 20v160`} />)}{Array.from({ length: 9 }, (_, i) => <path key={`h${i}`} d={`M32 ${20 + i * 20}h500`} />)}</g>
            <path className="scope-axis" d="M32 100h500M32 20v160" />
            <path className={`scope-wave scope-${shape} ${isRunning ? 'is-running' : ''}`} d={path} transform="translate(32 20)" />
            <text className="scope-axis-label" x="282" y="213" textAnchor="middle">Time (ms) · fixed 0–100 ms window</text>
            <text className="scope-axis-label" transform="translate(12 100) rotate(-90)" textAnchor="middle">Voltage (V)</text>
            <text className="scope-tick" x="32" y="195">0</text><text className="scope-tick" x="272" y="195">50</text><text className="scope-tick" x="522" y="195">100</text>
            <text className="scope-tick" x="35" y="34">+5</text><text className="scope-tick" x="35" y="175">−5</text>
          </svg>
          <div className="scope-metrics" aria-live="polite"><div><span>Frequency</span><strong>{frequency.toFixed(1)} Hz</strong></div><div><span>Amplitude</span><strong>{amplitude.toFixed(1)} V</strong></div><div><span>Period</span><strong>{period === null ? '—' : `${(period * 1000).toFixed(1)} ms`}</strong></div><div><span>Peak-to-peak</span><strong>{(amplitude * 2).toFixed(1)} Vpp</strong></div></div>
        </div>
        <div className="scope-controls">
          <label className="lab-control"><span>Wave shape</span><select value={shape} onChange={(event) => setShape(event.target.value)}><option value="sine">Sine</option><option value="square">Square</option><option value="triangle">Triangle</option></select></label>
          <label className="lab-control"><span>Frequency <strong>{frequency.toFixed(1)} Hz</strong></span><input type="range" min="0.5" max="50" step="0.5" value={frequency} onChange={(event) => setFrequency(Number(event.target.value))} /></label>
          <label className="lab-control"><span>Amplitude <strong>{amplitude.toFixed(1)} V</strong></span><input type="range" min="0.5" max="5" step="0.1" value={amplitude} onChange={(event) => setAmplitude(Number(event.target.value))} /></label>
          <div className="scope-actions"><button type="button" className="lab-action-button" onClick={() => setIsRunning((running) => !running)}>{isRunning ? 'Pause sweep' : 'Resume sweep'}</button><button type="button" className="lab-action-button is-subtle" onClick={reset}>Reset</button></div>
          <p className="scope-window-note">The horizontal axis always spans 100 ms. Changing frequency adjusts the number of visible cycles; pause only stops the decorative trace sweep.</p>
        </div>
      </div>
    </section>
  )
}
