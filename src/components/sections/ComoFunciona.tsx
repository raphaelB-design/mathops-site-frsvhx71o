import { FadeIn } from '@/components/fade-in'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Diagnóstico Estratégico',
    subtitle: 'Roadmap e KPIs',
    description:
      'Mapeamos processos e indicadores e entregamos um roadmap com escopo e KPIs definidos.',
    link: '/diagnostico',
    linkLabel: 'Conhecer Diagnóstico',
  },
  {
    number: '02',
    title: 'Implementação',
    subtitle: 'Valor do diagnóstico abatido',
    description:
      'Executamos a camada de solução definida no roadmap: mapeamento de processos, painéis executivos ou modelos estatísticos. O valor do diagnóstico é abatido deste escopo.',
    link: null as string | null,
    linkLabel: null as string | null,
  },
  {
    number: '03',
    title: 'Acompanhamento',
    subtitle: 'Autonomia e medição',
    description:
      'Medimos os resultados contra os mesmos KPIs definidos no diagnóstico e entregamos toda a documentação para sua equipe operar com autonomia.',
    link: null as string | null,
    linkLabel: null as string | null,
  },
]

/**
 * Seção #como-funciona da home — versão editorial sem cartões.
 *
 * Três colunas separadas por fios verticais de 1px #D9D7D0 (coluna 2 em diante,
 * apenas no desktop), abertas por um fio de 1px #0F1420. No celular, uma coluna
 * só, com fios horizontais #D9D7D0 entre as etapas. Sem ícones, pílulas,
 * cartões ou fonte monoespaçada.
 */
export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="relative py-16 md:py-24 px-6 md:px-12 w-full bg-[#FFFFFF] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Cabeçalho alinhado à esquerda, mesmo eixo de conteúdo das outras seções */}
        <FadeIn>
          <header className="mb-12 md:mb-16">
            <div aria-hidden="true" className="h-[2px] w-12 bg-[#426ED7] mb-5" />
            <span className="font-body text-xs uppercase tracking-[0.14em] text-[#5B6472] mb-4 block">
              Como Funciona
            </span>
            <h2 className="font-editorial font-normal text-[32px] md:text-[48px] leading-[1.15] tracking-[-0.01em] mb-6 text-[#0F1420] text-balance">
              Do diagnóstico à visibilidade
            </h2>
            <p className="font-body text-base md:text-lg text-[#5B6472] max-w-2xl leading-relaxed">
              Um caminho claro e sem ambiguidades. Cada etapa com escopo definido e resultado
              mensurável.
            </p>
          </header>
        </FadeIn>

        {/* Fio escuro de abertura das três colunas (1px #0F1420) */}
        <div aria-hidden="true" className="h-px bg-[#0F1420]" />

        {/* Três colunas (uma no celular), separadas por fios de 1px #D9D7D0 */}
        <div className="grid grid-cols-1 md:grid-cols-3 pt-8 md:pt-10">
          {steps.map((step, index) => (
            <FadeIn
              key={step.number}
              delay={index * 150}
              className={
                index > 0
                  ? 'border-t border-[#D9D7D0] md:border-t-0 md:border-l md:pl-8 lg:pl-10'
                  : undefined
              }
            >
              <div className="flex flex-col h-full md:pr-8 lg:pr-10 pb-10 md:pb-2">
                <p className="font-editorial text-[28px] md:text-[36px] leading-none text-[#2F57BF] mb-3">
                  {step.number}
                </p>
                <span className="font-body text-xs uppercase tracking-[0.14em] text-[#5B6472] mb-3 block">
                  {step.subtitle}
                </span>
                <h3 className="font-body text-lg font-semibold text-[#0F1420] leading-snug mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-[15px] text-[#5B6472] leading-relaxed">
                  {step.description}
                </p>

                {step.link && step.linkLabel && (
                  <Link
                    to={step.link}
                    className="font-body inline-flex items-center gap-2 text-sm font-semibold text-[#2F57BF] hover:text-[#426ED7] transition-colors mt-6"
                  >
                    {step.linkLabel}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
