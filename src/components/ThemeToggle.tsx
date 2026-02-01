import { useTheme } from '../hooks/useTheme.tsx'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--btn-secondary-bg)] border border-[var(--border-primary)] hover:border-[var(--border-hover)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Sun Icon */}
      <svg
        className={`w-4 h-4 transition-all duration-300 ${
          isDark ? 'text-[var(--text-muted)]' : 'text-amber-500'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>

      {/* Toggle Switch */}
      <div className="relative w-10 h-5 rounded-full bg-[var(--border-primary)]">
        <div
          className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 ${
            isDark
              ? 'left-[calc(100%-1.125rem)] bg-violet-500'
              : 'left-0.5 bg-amber-400'
          }`}
        />
      </div>

      {/* Moon Icon */}
      <svg
        className={`w-4 h-4 transition-all duration-300 ${
          isDark ? 'text-violet-400' : 'text-[var(--text-muted)]'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  )
}