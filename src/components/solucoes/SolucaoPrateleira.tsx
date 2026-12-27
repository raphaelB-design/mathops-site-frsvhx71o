import { useRef, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { SolucaoTema } from '@/config/solucoesData'
import { SolucaoCard } from '@/components/solucoes/SolucaoCard'

export function SolucaoPrateleira({ tema }: { tema: SolucaoTema }) {
  const trilhoRef = useRef<HTMLDivElement>(null)
  const idTitulo = `tema-${tema.id}`

  const rolar = (direcao: 1 | -1) => {
    const el = trilhoRef.current
    if (!el) return
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({
      left: direcao * Math.round(el.clientWidth * 0.8),
      behavior: reduzirMovimento ? 'auto' : 'smooth',
    })
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      rolar(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      rolar(-1)
    }
  }

  return (
    <section aria-labelledby={idTitulo} className="py-12 md:py-14 border-t border-white/10">
      <h2
        id={idTitulo}
        className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] text-white mb-6"
      >
        {tema.titulo}
      </h2>
      <div className="relative">
        <div
          ref={trilhoRef}
          role="region"
          aria-labelledby={idTitulo}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth px-3 -mx-3 py-4 -my-4 [scrollbar-width:thin] rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6]"
        >
          {tema.itens.map((item) => (
            <SolucaoCard key={item.id} item={item} />
          ))}
        </div>
        {tema.itens.length > 2 && (
          <div className="hidden md:flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={() => rolar(-1)}
              aria-label={`Rolar a prateleira ${tema.titulo} para a esquerda`}
              className="inline-flex items-center justify-center w-11 h-11 border border-white/20 text-white rounded-sm hover:border-[#5B84E6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => rolar(1)}
              aria-label={`Rolar a prateleira ${tema.titulo} para a direita`}
              className="inline-flex items-center justify-center w-11 h-11 border border-white/20 text-white rounded-sm hover:border-[#5B84E6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
