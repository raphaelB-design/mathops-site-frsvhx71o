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
 * Seção #como-funciona da home — linha do tempo editorial sem cartões.
 *
 * Desktop: um fio horizontal de 2px #2F57BF passa logo abaixo dos numerais e liga as
 * três etapas; cada coluna começa com um ponto de 10px #2F57BF sobre o fio.
 * Celular: as etapas empilhadas, com um fio vertical de 2px à esquerda e um ponto
 * ao lado de cada numeral. Sem fios verticais entre as colunas.
 */
export function ComoFunciona() {
  const lastIndex = steps.length - 1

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

        {/* Três colunas (uma no celular) ligadas pela linha do tempo */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {steps.map((step, index) => {
            const isLast = index === lastIndex
            return (
              <FadeIn key={step.number} delay={index * 150}>
                <div
                  className={
                    'relative flex flex-col h-full pl-8 md:pl-0 md:pr-8 lg:pr-10 pb-10 md:pb-2'
                  }
                >
                  {/* Celular: fio vertical de 2px à esquerda e ponto de 10px ao lado do numeral */}
                  <span
                    aria-hidden="true"
                    className="md:hidden absolute left-0 top-[17px] w-[10px] h-[10px] rounded-full bg-[#2F57BF]"
                  />
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="md:hidden absolute left-[4px] top-[17px] bottom-0 w-[2px] bg-[#2F57BF]"
                    />
                  )}

                  <p className="font-editorial font-normal text-[44px] md:text-[64px] leading-none text-[#2F57BF] mb-4 md:mb-0">
                    {step.number}
                  </p>

                  {/* Desktop: fio horizontal de 2px abaixo dos numerais, com ponto de 10px no início da coluna */}
                  <div
                    aria-hidden="true"
                    className={
                      'hidden md:block relative h-[10px] md:mb-6 ' +
                      (isLast ? '' : 'md:-mr-8 lg:-mr-10')
                    }
                  >
                    <span className="absolute left-0 right-0 top-[4px] h-[2px] bg-[#2F57BF]" />
                    <span className="absolute left-0 top-0 w-[10px] h-[10px] rounded-full bg-[#2F57BF]" />
                  </div>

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
            )
          })}
        </div>
      </div>
    </section>
  )
}
