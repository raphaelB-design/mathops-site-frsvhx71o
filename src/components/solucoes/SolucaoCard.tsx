import { ArrowRight, ExternalLink } from 'lucide-react'
import type { SolucaoCard as SolucaoCardData } from '@/config/solucoesData'
import { LuzAbertaSimbolo, LUZ_ABERTA_FONTE } from '@/components/solucoes/LuzAbertaSimbolo'

// Card da Luz Aberta: petróleo, símbolo, nome bicolor e os marcadores sempre visíveis.
function CardLuzAberta({ item }: { item: SolucaoCardData }) {
  return (
    <article
      className={`group relative snap-start shrink-0 w-[78vw] max-w-[360px] md:w-[340px] flex flex-col gap-5 bg-[#071B21] text-[#E9EEF0] ${LUZ_ABERTA_FONTE} p-7 border border-white/10 rounded-sm transition-[transform,border-color] duration-200 ease-out motion-safe:hover:-translate-y-1 hover:border-[#F2A541]/60 focus-within:border-[#F2A541]/60`}
    >
      <div className="flex items-center gap-3">
        <LuzAbertaSimbolo />
        <h3 className="text-2xl font-medium leading-none tracking-[-0.01em]">
          <span className="text-[#E9EEF0]">Luz</span> <span className="text-[#F2A541]">Aberta</span>
        </h3>
      </div>

      <span className="self-start font-mono text-[11px] uppercase tracking-widest text-[#F2A541] border border-[#F2A541]/50 px-2.5 py-1 rounded-sm">
        {item.selo}
      </span>

      <p className="text-sm leading-relaxed text-[#E9EEF0]/75">{item.descricao}</p>

      {item.marcadores && item.marcadores.length > 0 && (
        <ul className="flex flex-col gap-2.5">
          {item.marcadores.map((marcador) => (
            <li key={marcador} className="flex items-start gap-2.5 text-sm text-[#E9EEF0]">
              <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[#F2A541]" />
              <span>{marcador}</span>
            </li>
          ))}
        </ul>
      )}

      {item.href && (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/cta mt-auto self-start inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#F2A541] underline-offset-[6px] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A541] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B21] rounded-sm"
        >
          {item.ctaLabel ?? 'Ver solução'}
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      )}
    </article>
  )
}

// Card neutro para futuras soluções com a identidade MathOps.
function CardPadrao({ item }: { item: SolucaoCardData }) {
  return (
    <article className="snap-start shrink-0 w-[78vw] max-w-[360px] md:w-[340px] flex flex-col gap-4 p-7 border border-white/10 rounded-sm transition-colors duration-200 hover:border-[#5B84E6]/60 focus-within:border-[#5B84E6]/60">
      <span className="self-start font-mono text-[11px] uppercase tracking-widest text-[#A9C2F5]">
        {item.selo}
      </span>
      {item.nome && (
        <h3 className="font-editorial font-normal text-2xl leading-tight text-white">
          {item.nome}
        </h3>
      )}
      <p className="font-body text-sm leading-relaxed text-[#C5CDDB]">{item.descricao}</p>
      {item.href && (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto self-start inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-wider text-white underline-offset-[6px] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6] rounded-sm"
        >
          {item.ctaLabel ?? 'Ver solução'}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span className="sr-only">(abre em nova aba)</span>
        </a>
      )}
    </article>
  )
}

export function SolucaoCard({ item }: { item: SolucaoCardData }) {
  return item.identidade === 'luz-aberta' ? (
    <CardLuzAberta item={item} />
  ) : (
    <CardPadrao item={item} />
  )
}
