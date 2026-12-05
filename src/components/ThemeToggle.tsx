'use client'

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

export const THEME_STORAGE_KEY = "devwajidpro-theme"

/**
 * Dark / light theme toggle.
 *
 * First visit (no saved choice): the theme follows the operating system
 * via `prefers-color-scheme`, set before paint by the inline script in
 * layout.tsx. A saved choice in localStorage wins on later visits, and
 * while no choice is saved the toggle follows live system changes.
 */
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean | null>(null)

  useEffect(() => {
    const root = document.documentElement
    const apply = (dark: boolean) => {
      root.classList.toggle("dark", dark)
      root.style.colorScheme = dark ? "dark" : "light"
      setIsDark(dark)
    }

    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === "light" || saved === "dark") {
      apply(saved === "dark")
      return
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)")
    apply(media.matches)
    const onChange = (event: MediaQueryListEvent) => {
      // Only follow the system while the user has not chosen a theme.
      if (!window.localStorage.getItem(THEME_STORAGE_KEY)) {
        apply(event.matches)
      }
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  const toggleTheme = () => {
    const nextIsDark = isDark === null
      ? !document.documentElement.classList.contains("dark")
      : !isDark
    document.documentElement.classList.toggle("dark", nextIsDark)
    document.documentElement.style.colorScheme = nextIsDark ? "dark" : "light"
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      nextIsDark ? "dark" : "light",
    )
    setIsDark(nextIsDark)
  }

  // Before hydration the inline script in <head> has already set the
  // correct theme class; render the moon (dark is the assumed initial
  // icon) so the button does not flash or shift layout.
  const dark = isDark ?? true

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-900/[0.03] text-zinc-600 transition-colors duration-200 hover:border-indigo-500/50 hover:text-zinc-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-white"
    >
      {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  )
}
