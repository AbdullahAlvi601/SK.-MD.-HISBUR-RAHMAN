export function calculateLedCurrent(voltage, resistance, { switchClosed = true, forwardVoltage = 2 } = {}) {
  const volts = Number(voltage)
  const ohms = Number(resistance)
  const vf = Number(forwardVoltage)
  if (!switchClosed || !Number.isFinite(volts) || !Number.isFinite(ohms) || !Number.isFinite(vf) || ohms <= 0 || volts <= vf) return 0
  return (volts - vf) / ohms
}

export function getWavePeriodSeconds(frequencyHz) {
  const frequency = Number(frequencyHz)
  return Number.isFinite(frequency) && frequency > 0 ? 1 / frequency : null
}

export function calculateOhmsLaw(target, first, second) {
  if ([first, second].some((value) => typeof value === 'string' && value.trim() === '')) return { value: null, error: 'Enter a value for both quantities.' }
  const a = Number(first)
  const b = Number(second)
  if (!Number.isFinite(a) || !Number.isFinite(b) || a < 0 || b < 0) return { value: null, error: 'Enter finite, non-negative values.' }

  if (!['voltage', 'current', 'resistance'].includes(target)) {
    return { value: null, error: 'Choose voltage, current, or resistance to calculate.' }
  }
  if (target === 'current' && b === 0) {
    return { value: null, error: 'Resistance must be greater than zero to calculate current.' }
  }
  if (target === 'resistance' && b === 0) {
    return { value: null, error: 'Current must be greater than zero to calculate resistance.' }
  }
  const value = target === 'voltage' ? a * b : a / b
  return Number.isFinite(value)
    ? { value, error: null }
    : { value: null, error: 'The result is too large. Enter smaller values.' }
}

export function waveformSample(shape, phase) {
  const angle = 2 * Math.PI * phase
  if (shape === 'square') return Math.sin(angle) >= 0 ? 1 : -1
  if (shape === 'triangle') return (2 / Math.PI) * Math.asin(Math.sin(angle))
  return Math.sin(angle)
}

export function buildWaveformPath({ shape, frequencyHz, amplitudeV, durationSeconds = 0.1, width = 500, height = 160, samples = 500 }) {
  if (![frequencyHz, amplitudeV, durationSeconds, width, height, samples].every(Number.isFinite) || frequencyHz < 0 || amplitudeV < 0 || durationSeconds <= 0 || width <= 0 || height <= 0 || samples < 2) return ''
  const midline = height / 2
  const scale = Math.min(height * 0.44 / 5, (height * 0.44) / Math.max(amplitudeV, 0.001)) * amplitudeV
  const points = []
  for (let index = 0; index <= samples; index += 1) {
    const progress = index / samples
    const value = amplitudeV * waveformSample(shape, progress * frequencyHz * durationSeconds)
    const x = progress * width
    const y = midline - (amplitudeV ? value / amplitudeV * scale : 0)
    points.push(`${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
  }
  return points.join(' ')
}
