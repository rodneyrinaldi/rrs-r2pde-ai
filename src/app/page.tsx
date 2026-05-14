'use client'

import { useState, useEffect } from 'react'

type Lang = 'en' | 'pt'

const translations = {
  en: {
    tagline: 'Bridge the gap between architectural intent and AI-generated code.',
    subtext: 'Works with GitHub Copilot. No lock-in. MIT License.',
    viewGithub: 'View on GitHub',
    copied: 'Copied!',
    howTitle: 'How it works',
    steps: [
      { title: 'Define', desc: 'Create manifestos, contracts and requirements via CLI' },
      { title: 'Generate', desc: 'CLI generates optimized prompts for GitHub Copilot' },
      { title: 'Build', desc: 'Copilot delivers production-ready code aligned with your architecture' },
    ],
    modesTitle: 'Two modes, one workflow',
    modes: [
      { icon: 'terminal', title: 'Offline Mode', desc: 'No AI API needed. Generate structured prompts for copy/paste into Copilot.' },
      { icon: 'lightning', title: 'API Mode', desc: 'Connect any AI API. CLI sends your context to AI, which generates optimized prompts for Copilot.' },
    ],
    cliTitle: 'CLI Commands',
    scoreTitle: 'Quality Score',
    scoreItems: [
      { label: '🟢 Green', desc: 'Consistent — proceed' },
      { label: '🟡 Yellow', desc: 'Gaps detected — proceed with awareness' },
      { label: '🔴 Red', desc: 'Critical issues — resolve before proceeding' },
    ],
    waveTitle: 'Implementation Waves',
    quickTitle: 'Quick Start',
    footerLicense: 'MIT License © 2026 r2pde-ai contributors',
  },
  pt: {
    tagline: 'Conecte a intenção arquitetural ao código gerado por IA.',
    subtext: 'Funciona com GitHub Copilot. Sem lock-in. Licença MIT.',
    viewGithub: 'Ver no GitHub',
    copied: 'Copiado!',
    howTitle: 'Como funciona',
    steps: [
      { title: 'Definir', desc: 'Crie manifestos, contratos e requisitos via CLI' },
      { title: 'Gerar', desc: 'O CLI gera prompts otimizados para o GitHub Copilot' },
      { title: 'Construir', desc: 'O Copilot entrega código pronto para produção alinhado à sua arquitetura' },
    ],
    modesTitle: 'Dois modos, um workflow',
    modes: [
      { icon: 'terminal', title: 'Modo Offline', desc: 'Sem API de IA. Gere prompts estruturados para copiar no Copilot.' },
      { icon: 'lightning', title: 'Modo API', desc: 'Conecte qualquer API de IA. O CLI envia seu contexto para a IA gerar prompts otimizados para o Copilot.' },
    ],
    cliTitle: 'Comandos CLI',
    scoreTitle: 'Quality Score',
    scoreItems: [
      { label: '🟢 Verde', desc: 'Consistente — prossiga' },
      { label: '🟡 Amarelo', desc: 'Lacunas detectadas — prossiga com atenção' },
      { label: '🔴 Vermelho', desc: 'Problemas críticos — resolva antes de prosseguir' },
    ],
    waveTitle: 'Ondas de Implementação',
    quickTitle: 'Quick Start',
    footerLicense: 'Licença MIT © 2026 r2pde-ai contributors',
  },
} as const

const waves = ['Framework', 'Architecture', 'Core', 'Authentication', 'Users', 'UI/UX', 'Tests', 'Documentation']

const cliCommands = [
  '$ r2pde-ai init',
  '$ r2pde-ai manifesto:create',
  '$ r2pde-ai contract:create',
  '$ r2pde-ai requirement:create',
  '$ r2pde-ai score',
  '$ r2pde-ai wave:prompt',
]

const quickStart = [
  '$ mkdir my-project && cd my-project',
  '$ git init',
  '$ r2pde-ai init',
  '$ r2pde-ai doctor',
  '$ r2pde-ai manifesto:create',
  '$ r2pde-ai wave:prompt',
]

function LogoSVG({ size = 40 }: { size?: number }) {
  return (
    <img
      src="/logo.png"
      alt="r2pde-ai logo"
      width={size}
      height={size}
      style={{ objectFit: 'contain' }}
    />
  )
}

function TerminalBlock({ lines }: { lines: string[] }) {
  return (
    <div className="terminal w-full">
      <div className="terminal-header">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
      </div>
      <div className="p-4 space-y-1">
        {lines.map((line, i) => (
          <div key={i} className="font-mono text-sm">
            <span style={{ color: '#00F5FF' }}>{line.startsWith('$') ? '$ ' : ''}</span>
            <span style={{ color: '#FFFFFF' }}>{line.startsWith('$') ? line.slice(2) : line}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Page() {
  const [lang, setLang] = useState<Lang>('en')
  const [copied, setCopied] = useState(false)
  const tr = translations[lang]

  useEffect(() => {
    const els = document.querySelectorAll('.scroll-fade')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  function copyInstall() {
    navigator.clipboard.writeText('npm install -g r2pde-ai')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const LangToggle = () => (
    <div className="flex gap-1 text-sm font-mono">
      {(['en', 'pt'] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className="px-3 py-1 rounded transition-colors uppercase"
          style={{ background: lang === l ? '#00F5FF' : 'transparent', color: lang === l ? '#0D1117' : '#8B949E' }}
        >{l}</button>
      ))}
    </div>
  )

  return (
    <main style={{ backgroundColor: '#0D1117', color: '#FFFFFF' }} className="min-h-screen font-sans">
      <header className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: '#21262D' }}>
        <div className="flex items-center gap-3">
          <LogoSVG size={40} />
          <span className="font-mono font-bold text-lg" style={{ color: '#00F5FF' }}>r2pde-ai</span>
        </div>
        <LangToggle />
      </header>
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="flex justify-center mb-8 fade-up fade-up-1">
          <LogoSVG size={100} />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-up fade-up-2 leading-tight" style={{ color: '#00F5FF' }}>
          r2pde-ai
        </h1>
        <p className="text-xl md:text-2xl mb-10 fade-up fade-up-3" style={{ color: '#8B949E' }}>
          {tr.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-up fade-up-4">
          <div className="flex items-center gap-2 px-4 py-3 rounded-lg font-mono text-sm" style={{ background: '#161B22', border: '1px solid #21262D' }}>
            <span style={{ color: '#00F5FF' }}>$</span>
            <span>npm install -g r2pde-ai</span>
            <button onClick={copyInstall} className="ml-2 px-2 py-1 rounded text-xs transition-colors" style={{ background: copied ? '#00F5FF' : '#21262D', color: copied ? '#0D1117' : '#8B949E' }}>
              {copied ? tr.copied : 'copy'}
            </button>
          </div>
          <a href="https://github.com/rodneyrinaldi/r2pde-ai" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg font-semibold transition-colors" style={{ border: '1px solid #00F5FF', color: '#00F5FF' }}>
            {tr.viewGithub}
          </a>
        </div>
        <p className="mt-6 text-sm fade-up fade-up-4" style={{ color: '#8B949E' }}>{tr.subtext}</p>
      </section>
      <section className="max-w-4xl mx-auto px-6 py-20 scroll-fade">
        <h2 className="text-3xl font-bold text-center mb-16">{tr.howTitle}</h2>
        <div className="flex flex-col md:flex-row items-start">
          {tr.steps.map((step, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center flex-1">
              <div className="flex flex-col items-center text-center px-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-4 font-mono" style={{ background: '#00F5FF', color: '#0D1117' }}>
                  {i + 1}
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#00F5FF' }}>{step.title}</h3>
                <p className="text-sm" style={{ color: '#8B949E' }}>{step.desc}</p>
              </div>
              {i < tr.steps.length - 1 && (
                <div className="hidden md:block h-px flex-1" style={{ background: 'linear-gradient(to right, #00F5FF, #21262D)' }} />
              )}
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-6 py-20 scroll-fade">
        <h2 className="text-3xl font-bold text-center mb-12">{tr.modesTitle}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {tr.modes.map((mode, i) => (
            <div key={i} className="p-6 rounded-xl" style={{ background: '#161B22', border: '1px solid #21262D' }}>
              <div className="text-3xl mb-4">{mode.icon === 'terminal' ? '⌨️' : '⚡'}</div>
              <h3 className="font-bold text-lg mb-3" style={{ color: '#00F5FF' }}>{mode.title}</h3>
              <p style={{ color: '#8B949E' }}>{mode.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-6 py-20 scroll-fade">
        <h2 className="text-3xl font-bold text-center mb-12">{tr.cliTitle}</h2>
        <TerminalBlock lines={cliCommands} />
      </section>
      <section className="max-w-4xl mx-auto px-6 py-20 scroll-fade">
        <h2 className="text-3xl font-bold text-center mb-12">{tr.scoreTitle}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {tr.scoreItems.map((item, i) => (
            <div key={i} className="p-6 rounded-xl text-center" style={{ background: '#161B22', border: '1px solid #21262D' }}>
              <div className="text-4xl mb-3">{item.label.split(' ')[0]}</div>
              <div className="font-bold mb-2">{item.label.split(' ').slice(1).join(' ')}</div>
              <p className="text-sm" style={{ color: '#8B949E' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-6 py-20 scroll-fade">
        <h2 className="text-3xl font-bold text-center mb-12">{tr.waveTitle}</h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {waves.map((wave, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="px-4 py-2 rounded-lg font-mono text-sm font-medium" style={{ background: '#161B22', border: '1px solid #00F5FF', color: '#00F5FF' }}>
                <span style={{ color: '#8B949E', marginRight: '6px' }}>{String(i + 1).padStart(2, '0')}</span>
                {wave}
              </div>
              {i < waves.length - 1 && <span style={{ color: '#21262D' }}>→</span>}
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-6 py-20 scroll-fade">
        <h2 className="text-3xl font-bold text-center mb-12">{tr.quickTitle}</h2>
        <TerminalBlock lines={quickStart} />
      </section>
      <footer className="border-t mt-10 px-6 py-10" style={{ borderColor: '#21262D' }}>
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <LogoSVG size={34} />
            <span className="font-mono font-bold" style={{ color: '#00F5FF' }}>r2pde-ai</span>
          </div>
          <div className="flex gap-6 text-sm" style={{ color: '#8B949E' }}>
            <a href="https://github.com/rodneyrinaldi/r2pde-ai" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://www.npmjs.com/package/r2pde-ai" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">npm</a>
            <a href="https://github.com/rodneyrinaldi/r2pde-ai/issues" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Issues</a>
          </div>
          <p className="text-sm" style={{ color: '#8B949E' }}>{tr.footerLicense}</p>
          <LangToggle />
        </div>
      </footer>
    </main>
  )
}