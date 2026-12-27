import { ArrowRight, ExternalLink } from 'lucide-react'
import { solucaoDestaque } from '@/config/solucoesData'
import { LuzAbertaSimbolo, LUZ_ABERTA_FONTE } from '@/components/solucoes/LuzAbertaSimbolo'

export function SolucaoDestaqueBanner() {
  const d = solucaoDestaque

  return (
    <section
      aria-labelledby="destaque-solucao-titulo"
      className={`relative w-full overflow-hidden bg-[#071B21] text-[#E9EEF0] ${LUZ_ABERTA_FONTE} px-7 py-14 md:px-14 md:py-20 lg:px-20 mb-16 md:mb-20`}
    >
      {/* Porta que se abre: uma única linha âmbar fina, decorativa */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-7 top-14 bottom-14 w-[2px] bg-[#F2A541] md:right-14 md:top-20 md:bottom-20 lg:right-20"
      />

      <div className="relative z-10 max-w-2xl">
        <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[#F2A541] border border-[#F2A541]/50 px-2.5 py-1 rounded-sm mb-8">
          {d.selo}
        </span>

        <div className="flex items-center gap-4 mb-6">
          <LuzAbertaSimbolo />
          <h2
            id="destaque-solucao-titulo"
            className="text-[40px] md:text-[56px] font-medium leading-none tracking-[-0.02em]"
          >
            <span className="text-[#E9EEF0]">Luz</span>{' '}
            <span className="text-[#F2A541]">Aberta</span>
          </h2>
        </div>

        <p className="text-xl md:text-2xl leading-snug text-[#E9EEF0] mb-5 max-w-xl">{d.linha}</p>
        <p className="text-base leading-relaxed text-[#E9EEF0]/75 mb-10 max-w-xl">{d.descricao}</p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <a
            href={d.ctaPrincipal.href}
            target={d.ctaPrincipal.externo ? '_blank' : undefined}
            rel={d.ctaPrincipal.externo ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 text-sm font-semibold text-[#071B21] bg-[#F2A541] rounded-sm hover:bg-[#F7B965] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A541] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B21]"
          >
            {d.ctaPrincipal.label}
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            {d.ctaPrincipal.externo && <span className="sr-only">(abre em nova aba)</span>}
          </a>
          <a
            href={d.ctaSecundario.href}
            target={d.ctaSecundario.externo ? '_blank' : undefined}
            rel={d.ctaSecundario.externo ? 'noopener noreferrer' : undefined}
            className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#E9EEF0] underline-offset-[6px] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A541] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B21] rounded-sm"
          >
            {d.ctaSecundario.label}
            <ArrowRight
              className="w-4 h-4 motion-safe:group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
            {d.ctaSecundario.externo && <span className="sr-only">(abre em nova aba)</span>}
          </a>
        </div>
      </div>
    </section>
  )
}
