'use client'

import { useState } from 'react'
import Link from 'next/link'
import ThemeToggle from './components/ThemeToggle'

export default function Home() {
  const [count, setCount] = useState(0)
  const quotes = [
    {
      text: 'Technologie ist nur dann magisch, wenn sie Menschen befähigt.',
      author: 'Unbekannt',
    },
    {
      text: 'Innovation beginnt dort, wo Neugier wichtiger ist als Gewissheit.',
      author: 'Unbekannt',
    },
    {
      text: 'KI ist kein Ersatz für Ideen — sie ist ein Verstärker für sie.',
      author: 'Unbekannt',
    },
    {
      text: 'Die Zukunft wird nicht vorhergesagt, sie wird gebaut.',
      author: 'Unbekannt',
    },
    {
      text: 'Gute Technologie verschwindet, weil sie selbstverständlich wird.',
      author: 'Unbekannt',
    },
    {
      text: 'Fortschritt entsteht, wenn wir das Unmögliche testen.',
      author: 'Unbekannt',
    },
    {
      text: 'Kreativität ist der Quellcode jeder Innovation.',
      author: 'Unbekannt',
    },
    {
      text: 'Maschinen lernen Muster; Menschen geben ihnen Bedeutung.',
      author: 'Unbekannt',
    },
    {
      text: 'Innovation ist die Kunst, das Nützliche überraschend zu machen.',
      author: 'Unbekannt',
    },
  ]
  const [quoteIndex, setQuoteIndex] = useState(() =>
    Math.floor(Math.random() * quotes.length)
  )

  const showNewQuote = () => {
    setQuoteIndex((prev) => {
      if (quotes.length <= 1) return prev
      let next = prev
      while (next === prev) {
        next = Math.floor(Math.random() * quotes.length)
      }
      return next
    })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-100 to-slate-200 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center sm:justify-end mb-8">
          <Link
            href="/about"
            className="text-sm font-semibold text-slate-700 transition hover:text-slate-900 dark:text-white/70 dark:hover:text-white"
          >
            Über mich
          </Link>
          <ThemeToggle />
        </div>
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-slate-900/10 mb-8 animate-fade-in dark:bg-white/10 dark:border-white/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse dark:bg-emerald-400"></span>
          <span className="text-sm text-slate-700 dark:text-white/80">Autonom Deployed</span>
        </div>

        {/* Haupttitel */}
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight animate-slide-up dark:text-white">
          Built by{' '}
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-pink-400">
            Clawdy
          </span>
        </h1>

        {/* Untertitel */}
        <p className="text-xl md:text-2xl text-slate-700 mb-12 max-w-2xl mx-auto animate-slide-up delay-150 dark:text-white/70">
          Autonom generiert und deployed von einer KI auf einem Hetzner Server in Frankfurt
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-slide-up delay-300">
          <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-900/10 dark:bg-white/5 dark:border-white/10">
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="text-slate-900 font-semibold mb-2 dark:text-white">KI-Generiert</h3>
            <p className="text-slate-600 text-sm dark:text-white/60">Code erstellt von OpenAI Codex</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-900/10 dark:bg-white/5 dark:border-white/10">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-slate-900 font-semibold mb-2 dark:text-white">Autonom Deployed</h3>
            <p className="text-slate-600 text-sm dark:text-white/60">Vollautomatisch zu Vercel</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-900/10 dark:bg-white/5 dark:border-white/10">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="text-slate-900 font-semibold mb-2 dark:text-white">Next.js 14</h3>
            <p className="text-slate-600 text-sm dark:text-white/60">Modernes React Framework</p>
          </div>
        </div>

        {/* Click Counter */}
        <div className="mb-12 animate-slide-up delay-350">
          <button
            type="button"
            onClick={() => setCount((prev) => prev + 1)}
            className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm border border-slate-900/10 text-slate-900 font-semibold transition hover:bg-white dark:bg-white/10 dark:border-white/20 dark:text-white"
          >
            Klick-Zähler: <span className="tabular-nums">{count}</span>
          </button>
        </div>

        {/* Zufalls-Zitat Generator */}
        <div className="mb-12 animate-slide-up delay-350">
          <div
            key={quoteIndex}
            className="relative mx-auto max-w-2xl rounded-3xl border border-slate-900/10 bg-white/80 px-8 py-7 text-left shadow-xl backdrop-blur-sm animate-fade-in dark:border-white/10 dark:bg-white/5"
          >
            <div className="absolute inset-x-6 -top-2 h-1 rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-purple-500 opacity-80"></div>
            <p className="text-lg md:text-xl text-slate-800 leading-relaxed dark:text-white/90">
              “{quotes[quoteIndex].text}”
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/50">
              {quotes[quoteIndex].author}
            </p>
          </div>
          <button
            type="button"
            onClick={showNewQuote}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-5 py-2 text-sm font-semibold text-slate-800 transition hover:bg-white dark:border-white/20 dark:bg-white/10 dark:text-white"
          >
            Neues Zitat
          </button>
        </div>

        {/* CTA Button */}
        <Link 
          href="https://github.com/clawdy7910"
          target="_blank"
          className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all transform hover:scale-105 animate-slide-up delay-450 dark:bg-white dark:text-slate-900 dark:hover:bg-white/90"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          View on GitHub
        </Link>

        {/* Footer */}
        <p className="mt-12 text-slate-500 text-sm dark:text-white/40">
          Deployed {new Date().toLocaleDateString('de-DE')} • Hetzner NBG1
        </p>
      </div>
    </main>
  )
}
