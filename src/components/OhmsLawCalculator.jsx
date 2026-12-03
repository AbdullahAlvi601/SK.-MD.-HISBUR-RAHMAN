import { useState } from 'react'
import { calculateOhmsLaw } from '../lib/engineeringCalculations.js'

const units = { voltage: 'V', current: 'A', resistance: 'Ω' }

export default function OhmsLawCalculator() {
  const [target, setTarget] = useState('voltage')
  const [values, setValues] = useState({ voltage: '5', current: '0.02', resistance: '250' })
  const [result, setResult] = useState(null)
  const known = Object.keys(units).filter((key) => key !== target)

  function update(key, value) { setValues((state) => ({ ...state, [key]: value })); setResult(null) }
  function calculate() {
    const calculation = calculateOhmsLaw(target, values[known[0]], values[known[1]])
    setResult(calculation)
  }

  return (
    <section className="lab-module ohms-module" id="ohms-law" aria-labelledby="ohms-title">
      <header className="lab-module-heading"><p className="phase-section-kicker">Module 03 · Fundamentals</p><h2 id="ohms-title">Ohm’s Law calculator</h2><p>Enter two quantities and solve for the third using V = I × R.</p></header>
      <div className="ohms-workbench">
        <div className="ohms-relationship" aria-label="Voltage equals current multiplied by resistance"><span className="ohms-v">V</span><span>=</span><span className="ohms-i">I</span><span>×</span><span className="ohms-r">R</span><small>Voltage · Current · Resistance</small></div>
        <div className="ohms-form">
          <label className="lab-control"><span>Calculate</span><select value={target} onChange={(event) => { setTarget(event.target.value); setResult(null) }}><option value="voltage">Voltage (V)</option><option value="current">Current (I)</option><option value="resistance">Resistance (R)</option></select></label>
          {known.map((key) => <label className="lab-control" key={key}><span>{key[0].toUpperCase() + key.slice(1)} ({units[key]})</span><input type="number" inputMode="decimal" min="0" step="any" value={values[key]} onChange={(event) => update(key, event.target.value)} placeholder={`Enter ${key}`} /></label>)}
          <div className="ohms-form-actions"><button className="lab-action-button" type="button" onClick={calculate}>Calculate {target}</button><button className="lab-action-button is-subtle" type="button" onClick={() => { setTarget('voltage'); setValues({ voltage: '5', current: '0.02', resistance: '250' }); setResult(null) }}>Reset</button></div>
          <div className={`ohms-result ${result?.error ? 'has-error' : ''}`} aria-live="polite" role="status">
            {result === null ? <><span>Calculated value</span><strong>Enter values to calculate</strong></> : result.error ? <><span>Check the inputs</span><strong>{result.error}</strong></> : <><span>Calculated {target}</span><strong>{Number(result.value).toLocaleString(undefined, { maximumSignificantDigits: 6 })} {units[target]}</strong></>}
          </div>
        </div>
      </div>
    </section>
  )
}
