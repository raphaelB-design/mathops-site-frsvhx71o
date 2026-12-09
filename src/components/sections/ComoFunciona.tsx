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

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full bg-[#F7F6F2] border-t border-[#D9D7D0] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5B6472] font-bold mb-4 block">
              Como Funciona
            </span>
            <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] mb-6 text-[#0F1420]">
              Do diagnóstico à visibilidade
            </h2>
            <p className="font-body text-lg text-[#5B6472] max-w-2xl mx-auto leading-relaxed">
              Um caminho claro e sem ambiguidades. Cada etapa com escopo definido e resultado
              mensurável.
            </p>
          </div>
        </FadeIn>

        {/* 3 passos lado a lado (horizontal no desktop, vertical no celular) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <FadeIn key={step.number} delay={index * 150}>
              <div className="flex flex-col h-full p-8 rounded-lg relative group bg-white border border-[#D9D7D0] hover:border-[#0F1420]/50 transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-5xl lg:text-6xl font-bold text-[#5B6472]/25 group-hover:text-[#5B6472]/40 transition-colors duration-500">
                    {step.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-white border border-[#D9D7D0] rounded-sm text-[#5B6472] group-hover:text-[#0F1420] transition-colors">
                    {step.subtitle}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#0F1420] mb-3">
                  {step.title}
                </h3>

                <p className="font-body text-sm text-[#5B6472] leading-relaxed flex-1 mb-6">
                  {step.description}
                </p>

                {step.link && step.linkLabel && (
                  <Link
                    to={step.link}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#5B6472] hover:text-[#426ED7] transition-colors group/link mt-auto pt-4 border-t border-[#D9D7D0]"
                  >
                    {step.linkLabel}
                    <ArrowRight className="w-3.5 h-3.5 text-[#426ED7] group-hover/link:translate-x-1 transition-transform" />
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
