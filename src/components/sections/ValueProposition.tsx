import { FadeIn } from '@/components/fade-in'

/**
 * Seção de proposta de valor logo abaixo do hero, antes de Compromissos.
 * Fundo branco, sem cartões, sem ícones: apenas fio, título e parágrafo
 * alinhados ao eixo de conteúdo das demais seções.
 */
export function ValueProposition() {
  return (
    <section
      id="proposta-de-valor"
      aria-labelledby="proposta-de-valor-titulo"
      className="w-full bg-[#FFFFFF] py-16 md:py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto w-full">
        <FadeIn>
          <div aria-hidden="true" className="h-[2px] w-12 bg-[#426ED7] mb-5" />
          <h2
            id="proposta-de-valor-titulo"
            className="font-editorial font-normal text-[32px] md:text-[48px] leading-[1.15] tracking-[-0.01em] text-[#0F1420] text-balance mb-6"
          >
            Sua empresa já produz os dados. A gente transforma em decisão.
          </h2>
          <p className="font-body text-[18px] text-[#5B6472] max-w-[640px] leading-relaxed">
            Integramos ERP, CRM e os demais sistemas numa base única e entregamos painéis com os
            indicadores que sustentam cada decisão, do diagnóstico à implementação, com escopo
            fechado antes de começar.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
