import type { SolucaoCard as SolucaoCardData } from '@/config/solucoesData'

export function SolucaoCard({ item }: { item: SolucaoCardData }) {
  const temAcao = Boolean(item.href)

  return (
    <article className="group relative snap-start shrink-0 w-[78vw] max-w-[320px] md:w-[300px] lg:w-[320px] h-[280px] overflow-hidden flex flex-col gap-4 border border-white/10 bg-[#13285A]/30 rounded-sm p-6 transition-[transform,border-color] duration-200 ease-out motion-safe:hover:scale-[1.03] motion-safe:focus-within:scale-[1.03] hover:border-[#5B84E6]/60 focus-within:border-[#5B84E6]/60">
      <span className="self-start font-mono text-[11px] uppercase tracking-widest text-[#A9C2F5] border border-[#5B84E6]/50 px-2.5 py-1 rounded-sm">
        {item.selo}
      </span>
      {item.nome && (
        <h3 className="font-editorial font-normal text-2xl leading-tight text-white">
          {item.nome}
        </h3>
      )}
      <p className="font-body text-sm leading-relaxed text-[#C5CDDB]">{item.descricao}</p>

      {temAcao && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 bg-[#0A0F1C] border-t border-[#5B84E6]/40 p-6 opacity-0 translate-y-2 transition-[opacity,transform] duration-200 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
          {item.marcadores && item.marcadores.length > 0 && (
            <ul className="flex flex-col gap-2">
              {item.marcadores.map((marcador) => (
                <li
                  key={marcador}
                  className="flex items-start gap-2.5 font-body text-sm text-[#E6EAF2]"
                >
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[#5B84E6]" />
                  <span>{marcador}</span>
                </li>
              ))}
            </ul>
          )}
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start inline-flex items-center min-h-[44px] px-4 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-white rounded-sm hover:bg-[#E6EAF2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F1C]"
          >
            {item.ctaLabel ?? 'Ver solução'}
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      )}
    </article>
  )
}
