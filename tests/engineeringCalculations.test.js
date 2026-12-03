import test from 'node:test'
import assert from 'node:assert/strict'
import { buildWaveformPath, calculateLedCurrent, calculateOhmsLaw, getWavePeriodSeconds, waveformSample } from '../src/lib/engineeringCalculations.js'

test('open switch prevents current and zero voltage difference prevents current', () => {
  assert.equal(calculateLedCurrent(9, 220, { switchClosed: false }), 0)
  assert.equal(calculateLedCurrent(1.8, 220), 0)
  assert.equal(calculateLedCurrent(2, 220), 0)
})

test('series LED current uses the forward-voltage resistor estimate', () => {
  assert.ok(Math.abs(calculateLedCurrent(9, 220) - (7 / 220)) < 1e-12)
  assert.ok(Math.abs(calculateLedCurrent(5, 1000) - 0.003) < 1e-12)
  assert.equal(calculateLedCurrent(9, 0), 0)
})

test('scope period and waveform samples respond to frequency and shape', () => {
  assert.equal(getWavePeriodSeconds(50), 0.02)
  assert.equal(getWavePeriodSeconds(0), null)
  assert.equal(waveformSample('square', 0.1), 1)
  assert.ok(Math.abs(waveformSample('triangle', 0.25) - 1) < 1e-12)
  const oneCycle = buildWaveformPath({ shape: 'sine', frequencyHz: 10, amplitudeV: 2 })
  const twoCycles = buildWaveformPath({ shape: 'sine', frequencyHz: 20, amplitudeV: 2 })
  const higherAmplitude = buildWaveformPath({ shape: 'sine', frequencyHz: 10, amplitudeV: 4 })
  assert.notEqual(oneCycle, twoCycles)
  assert.notEqual(oneCycle, higherAmplitude)
  assert.match(oneCycle, /^M0\.00,/)
})

test('Ohm law solves all three quantities and rejects invalid division', () => {
  assert.equal(calculateOhmsLaw('voltage', 0.02, 250).value, 5)
  assert.equal(calculateOhmsLaw('current', 5, 250).value, 0.02)
  assert.equal(calculateOhmsLaw('resistance', 5, 0.02).value, 250)
  assert.ok(calculateOhmsLaw('current', 5, 0).error)
  assert.ok(calculateOhmsLaw('resistance', 5, 0).error)
  assert.ok(calculateOhmsLaw('voltage', -1, 3).error)
  assert.ok(calculateOhmsLaw('voltage', '', 3).error)
})

test('Ohm law accepts zero results and rejects numeric overflow', () => {
  assert.deepEqual(calculateOhmsLaw('current', 0, 220), { value: 0, error: null })
  for (const [target, a, b] of [['voltage', 1e308, 10], ['current', 1e308, 0.01]]) {
    const result = calculateOhmsLaw(target, a, b)
    assert.equal(result.value, null)
    assert.ok(result.error)
  }
})
