import { FadeIn } from '@/components/fade-in'
import { Check, ShieldCheck } from 'lucide-react'
import { diagnosticoEstrategico } from '@/config/servicesData'

export function Oferta() {
  return (
    <section
      id="oferta"
      className="py-24 md:py-32 px-6 md:px-12 w-full bg-[#F7F6F2] border-t border-[#D9D7D0]"
    >
      <div className="max-w-7xl mx-auto w-full">
        <FadeIn>
          <div className="mb-12 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5B6472] font-bold mb-4 block">
              Porta de Entrada
            </span>
            <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] mb-6 text-[#0F1420]">
              {diagnosticoEstrategico.name}
            </h2>
            <p className="font-body text-lg md:text-xl text-[#5B6472] max-w-3xl mx-auto leading-relaxed">
              {diagnosticoEstrategico.headline}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 px-6 py-4 bg-white border border-[#D9D7D0] rounded-lg">
              <ShieldCheck className="w-6 h-6 text-[#426ED7] shrink-0" />
              <p className="font-display text-lg md:text-xl font-bold text-[#0F1420] text-center">
                Garantia de escopo: KPIs e entregáveis acordados antes de começar.
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <FadeIn delay={300}>
            <div className="p-8 border border-[#D9D7D0] bg-white h-full flex flex-col">
              <span className="font-mono text-xs uppercase tracking-widest text-[#5B6472] mb-6 block">
                O que você recebe
              </span>
              <ul className="space-y-4">
                {diagnosticoEstrategico.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#426ED7] shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-[#0F1420]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="p-8 border border-[#D9D7D0] bg-white flex flex-col justify-between h-full">
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#5B6472] block mb-2">
                    Condição
                  </span>
                  <p className="font-body text-sm text-[#0F1420] leading-relaxed">
                    Valor integralmente abatido do engajamento completo
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D9D7D0]">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#5B6472] block mb-2">
                    Público-alvo
                  </span>
                  <p className="font-body text-sm text-[#0F1420] leading-relaxed">
                    {diagnosticoEstrategico.forWhom}
                  </p>
                </div>
              </div>

              <div className="pt-8"></div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
