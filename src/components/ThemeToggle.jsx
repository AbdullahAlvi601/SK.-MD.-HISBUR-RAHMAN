import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      onClick={onToggle}
    >
      <span className={`theme-icon${!isDark ? ' is-selected' : ''}`}><Sun aria-hidden="true" size={18} /></span>
      <span className={`theme-icon${isDark ? ' is-selected' : ''}`}><Moon aria-hidden="true" size={18} /></span>
    </button>
  )
}
