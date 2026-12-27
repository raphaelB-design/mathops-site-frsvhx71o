import { Helmet } from '@/components/Helmet'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { solucoesTemas } from '@/config/solucoesData'
import { SolucaoDestaqueBanner } from '@/components/solucoes/SolucaoDestaqueBanner'
import { SolucaoPrateleira } from '@/components/solucoes/SolucaoPrateleira'
import { trackClick } from '@/services/analytics'

export default function Solucoes() {
  return (
    <div className="w-full flex flex-col min-h-dvh bg-[#0A0F1C] text-white pt-20 md:pt-24 overflow-x-hidden">
      <Helmet>
        <title>Nossas soluções | MathOps Strategy</title>
        <meta
          name="description"
          content="Vitrine de produtos digitais da MathOps: soluções por tema, com a Luz Aberta, plataforma de contratação e acompanhamento de energia para empresas."
        />
      </Helmet>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-2">
        <span className="block font-mono text-xs uppercase tracking-widest text-[#A9C2F5] mb-3">
          Produtos digitais
        </span>
        <h1 className="font-editorial font-normal text-[32px] md:text-[44px] leading-[1.1] text-white">
          Nossas soluções
        </h1>
      </div>

      <SolucaoDestaqueBanner />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        {solucoesTemas.map((tema) => (
          <SolucaoPrateleira key={tema.id} tema={tema} />
        ))}
      </div>

      <section
        aria-labelledby="faixa-final-solucoes"
        className="w-full px-6 md:px-12 py-20 md:py-24 bg-[#13285A] border-t border-white/10 text-center"
      >
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-8">
          <h2
            id="faixa-final-solucoes"
            className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.15] text-white text-balance"
          >
            Tem um desafio que merece uma solução própria?
          </h2>
          <Link
            to="/diagnostico"
            onClick={() => trackClick('diagnostic_open', 'solucoes_final')}
            className="btn-primary-gradient group inline-flex items-center gap-2 font-mono font-bold uppercase tracking-wider text-sm py-4 px-8 rounded-sm min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B84E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#13285A]"
          >
            Solicitar Diagnóstico Estratégico
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  )
}
