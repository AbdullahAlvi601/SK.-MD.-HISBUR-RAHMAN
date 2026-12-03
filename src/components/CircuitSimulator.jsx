import { useMemo, useState } from 'react'
import { calculateLedCurrent } from '../lib/engineeringCalculations.js'

const resistors = [220, 330, 470, 1000]

export default function CircuitSimulator() {
  const [voltage, setVoltage] = useState(5)
  const [resistance, setResistance] = useState(330)
  const [isClosed, setIsClosed] = useState(true)
  const amps = useMemo(() => calculateLedCurrent(voltage, resistance, { switchClosed: isClosed }), [voltage, resistance, isClosed])
  const milliamps = amps * 1000
  const isOverEstimate = milliamps > 20

  return (
    <section className="lab-module circuit-module" id="dc-circuit" aria-labelledby="circuit-title">
      <header className="lab-module-heading"><p className="phase-section-kicker">Module 01 · DC fundamentals</p><h2 id="circuit-title">Series circuit workbench</h2><p>A simplified series circuit illustrates how supply voltage and resistance affect estimated LED current.</p></header>
      <div className="circuit-workbench">
        <div className={`circuit-canvas ${isClosed && amps > 0 ? 'has-current' : ''}`}>
          <svg viewBox="0 0 660 220" role="img" aria-label={`Series circuit diagram. Switch ${isClosed ? 'closed' : 'open'}, estimated current ${milliamps.toFixed(1)} milliamps.`}>
            <g className="circuit-base-wire">
              <path d="M103 61V79M103 141V159M103 61H220M260 61H323M397 61H508M566 61H620V159H103" />
              <circle cx="103" cy="61" r="4"/><circle cx="103" cy="159" r="4"/>
              <circle cx="220" cy="61" r="4"/><circle cx="260" cy="61" r="4"/>
            </g>
            <path className="circuit-current-wire" d="M103 79V61H220M260 61H323M397 61H508M566 61H620V159H103V141" />
            <circle className="circuit-source" cx="103" cy="110" r="31" />
            <text className="circuit-symbol" x="103" y="101" textAnchor="middle">+</text><text className="circuit-symbol" x="103" y="130" textAnchor="middle">−</text>
            <text className="circuit-label" x="103" y="203" textAnchor="middle">DC source</text>
            <path className="circuit-switch-lever" d={isClosed ? 'M220 61h40' : 'M220 61 254 41'} />
            <text className="circuit-label" x="240" y="104" textAnchor="middle">Switch</text>
            <path className="circuit-resistor" d="m323 61 8-11 12 22 12-22 12 22 12-22 10 11" />
            <text className="circuit-label" x="360" y="104" textAnchor="middle">R = {resistance} Ω</text>
            <path className="circuit-led" d="M508 61h9m49 0h-9m-15-24v48l-25-24z" style={{ filter: `drop-shadow(0 0 ${Math.min(milliamps * 0.45, 12)}px rgba(212,129,50,${Math.min(milliamps / 18, 0.85)}))` }} />
            <path className="circuit-led-bar" d="M542 37v48" />
            <path className="circuit-light-ray" d="m541 30 9-9m5 15 9-9" />
            <text className="circuit-label" x="542" y="104" textAnchor="middle">LED · Vf 2 V</text>
          </svg>
          <p className="circuit-current-caption">{isClosed && amps > 0 ? 'Estimated conventional current flows clockwise' : 'Circuit open · no current flow'}</p>
        </div>
        <div className="circuit-controls">
          <label className="lab-control"><span>Supply voltage <strong>{voltage.toFixed(1)} V</strong></span><input type="range" min="0" max="9" step="0.1" value={voltage} onChange={(event) => setVoltage(Number(event.target.value))} /></label>
          <label className="lab-control"><span>Resistor selection</span><select value={resistance} onChange={(event) => setResistance(Number(event.target.value))}>{resistors.map((ohms) => <option key={ohms} value={ohms}>{ohms} Ω</option>)}</select></label>
          <button className="lab-switch-control" type="button" aria-pressed={isClosed} onClick={() => setIsClosed((closed) => !closed)}><span className={`switch-indicator ${isClosed ? 'is-on' : ''}`} aria-hidden="true" />Power switch <strong>{isClosed ? 'ON' : 'OFF'}</strong></button>
          <div className="circuit-readings" aria-live="polite"><div><span>Supply</span><strong>{voltage.toFixed(1)} V</strong></div><div><span>Resistance</span><strong>{resistance} Ω</strong></div><div><span>Estimated current</span><strong>{milliamps.toFixed(2)} mA</strong></div><div><span>LED status</span><strong>{milliamps > 0 ? 'Forward biased' : 'Off'}</strong></div></div>
          <p className={`lab-caution ${isOverEstimate ? 'is-warning' : ''}`}>{isOverEstimate ? 'Estimated current exceeds 20 mA in this simplified model.' : 'Educational estimate only. This is not a physical circuit simulator or real-hardware safety guidance.'}</p>
        </div>
      </div>
    </section>
  )
}
