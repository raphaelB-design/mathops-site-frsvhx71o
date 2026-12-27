import { Helmet } from '@/components/Helmet'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { solucoesTemas } from '@/config/solucoesData'
import { SolucaoDestaqueBanner } from '@/components/solucoes/SolucaoDestaqueBanner'
import { SolucaoPrateleira } from '@/components/solucoes/SolucaoPrateleira'
import { trackClick } from '@/services/analytics'

// Mesmo container e margens do cabeçalho (Layout.tsx), para alinhar o conteúdo à mesma borda.
const CONTAINER_HEADER = 'w-full max-w-7xl mx-auto pl-2 pr-4 sm:pl-4 sm:pr-6 lg:pl-4 lg:pr-8'

export default function Solucoes() {
  return (
    <div className="w-full flex flex-col min-h-dvh bg-[#0A0F1C] text-white pt-20 md:pt-24 overflow-x-hidden">
      <Helmet>
        <title>Nossas soluções | MathOps Strategy</title>
        <meta
          name="description"
          content="Vitrine de produtos digitais da MathOps: soluções por tema, com a Luz Aberta, plataforma de contratação e acompanhamento de energia para empresas."
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap"
        />
      </Helmet>

      <div className={`${CONTAINER_HEADER} pt-12 md:pt-16 pb-12 md:pb-16`}>
        <span className="block font-mono text-xs uppercase tracking-widest text-[#A9C2F5] mb-4">
          Produtos digitais
        </span>
        <h1 className="font-editorial font-normal text-[32px] md:text-[44px] leading-[1.1] text-white">
          Nossas soluções
        </h1>
      </div>

      <div className={CONTAINER_HEADER}>
        <SolucaoDestaqueBanner />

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
