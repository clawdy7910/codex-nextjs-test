'use client'

import { useEffect } from 'react'

const STORAGE_KEY = 'theme'

function applyTheme(theme: 'light' | 'dark') {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

export default function ThemeProvider() {
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') {
      applyTheme(stored)
      return
    }

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark')
      localStorage.setItem(STORAGE_KEY, 'dark')
    } else {
      applyTheme('light')
      localStorage.setItem(STORAGE_KEY, 'light')
    }
  }, [])

  return null
}
