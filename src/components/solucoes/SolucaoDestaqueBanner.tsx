import { ArrowRight, ExternalLink } from 'lucide-react'
import { solucaoDestaque } from '@/config/solucoesData'

// Linhas de energia decorativas (SVG inline, sem imagem externa)
function LinhasDeEnergia() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M-50 ${120 + i * 90} C 250 ${40 + i * 90}, 600 ${260 + i * 70}, 1250 ${100 + i * 95}`}
          fill="none"
          stroke="#5B84E6"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity={0.22 - i * 0.02}
        />
      ))}
    </svg>
  )
}

export function SolucaoDestaqueBanner() {
  const d = solucaoDestaque

  return (
    <section
      aria-labelledby="destaque-solucao-titulo"
      className="relative w-full min-h-[70dvh] flex items-center overflow-hidden px-6 md:px-12 py-16 bg-gradient-to-br from-[#0A0F1C] via-[#0E1A36] to-[#13285A] text-white"
    >
      <LinhasDeEnergia />
      <div className="relative z-10 max-w-3xl w-full">
        <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[#A9C2F5] border border-[#5B84E6]/60 px-3 py-1 rounded-sm mb-6">
          {d.selo}
        </span>
        <h2
          id="destaque-solucao-titulo"
          className="font-editorial font-normal text-[40px] md:text-[56px] leading-[1.1] tracking-[-0.01em] mb-4"
        >
          {d.nome}
        </h2>
        <p className="font-body text-lg md:text-xl text-[#E6EAF2] mb-4 leading-relaxed">
          {d.linha}
        </p>
        <p className="font-body text-base text-[#C5CDDB] mb-8 leading-relaxed max-w-2xl">
          {d.descricao}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={d.ctaPrincipal.href}
            target={d.ctaPrincipal.externo ? '_blank' : undefined}
            rel={d.ctaPrincipal.externo ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 font-mono text-sm font-bold uppercase tracking-wider text-[#0A0F1C] bg-white rounded-sm hover:bg-[#E6EAF2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1C]"
          >
            {d.ctaPrincipal.label}
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            {d.ctaPrincipal.externo && <span className="sr-only">(abre em nova aba)</span>}
          </a>
          <a
            href={d.ctaSecundario.href}
            target={d.ctaSecundario.externo ? '_blank' : undefined}
            rel={d.ctaSecundario.externo ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 font-mono text-sm font-bold uppercase tracking-wider text-white border border-white/40 rounded-sm hover:border-white hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1C]"
          >
            {d.ctaSecundario.label}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            {d.ctaSecundario.externo && <span className="sr-only">(abre em nova aba)</span>}
          </a>
        </div>
      </div>
    </section>
  )
}
