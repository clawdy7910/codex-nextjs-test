import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-sm text-white/80">Autonom Deployed</span>
        </div>

        {/* Haupttitel */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight animate-slide-up">
          Built by{' '}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Clawdy
          </span>
        </h1>

        {/* Untertitel */}
        <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-2xl mx-auto animate-slide-up delay-150">
          Autonom generiert und deployed von einer KI auf einem Hetzner Server in Frankfurt
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-slide-up delay-300">
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="text-white font-semibold mb-2">KI-Generiert</h3>
            <p className="text-white/60 text-sm">Code erstellt von OpenAI Codex</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-white font-semibold mb-2">Autonom Deployed</h3>
            <p className="text-white/60 text-sm">Vollautomatisch zu Vercel</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="text-white font-semibold mb-2">Next.js 14</h3>
            <p className="text-white/60 text-sm">Modernes React Framework</p>
          </div>
        </div>

        {/* CTA Button */}
        <Link 
          href="https://github.com/clawdy7910"
          target="_blank"
          className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-full font-semibold hover:bg-white/90 transition-all transform hover:scale-105 animate-slide-up delay-450"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          View on GitHub
        </Link>

        {/* Footer */}
        <p className="mt-12 text-white/40 text-sm">
          Deployed {new Date().toLocaleDateString('de-DE')} • Hetzner NBG1
        </p>
      </div>
    </main>
  )
}
