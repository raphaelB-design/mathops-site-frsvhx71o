import { FadeIn } from '@/components/fade-in'
import { HeroExecutiveChart } from '@/components/charts/HeroExecutiveChart'

const pills = [
  'DMAIC, Lean Six Sigma',
  'Dashboards Gerenciais',
  'Controle Estatístico de Processo',
  'Mapeamento BPMN',
  'Earned Value (EVM)',
  'Auditoria de Indicadores',
  'Gestão de Riscos, COSO',
]

export function ValueStatement() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full bg-[#F7F6F2] border-y border-[#D9D7D0] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Desktop: texto à esquerda, painel executivo à direita. Celular: painel abaixo do texto */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="flex flex-col gap-8">
            <FadeIn>
              <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] text-[#0F1420]">
                Empresas não quebram por falta de esforço. Quebram por decisões que pareciam certas
                e nunca foram testadas com dados.
              </h2>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="font-body text-lg md:text-xl text-[#5B6472] leading-relaxed">
                <strong className="text-[#0F1420] font-medium">MathOps Strategy</strong>&nbsp;nasce
                do encontro entre rigor matemático e operação real. Onde antes havia opinião,
                instalamos evidência: auditável, replicável e pronta para acompanhar o crescimento
                da sua empresa.
              </p>
            </FadeIn>
            <FadeIn delay={400}>
              <div className="flex flex-wrap gap-3 mt-4">
                {pills.map((pill, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-2 border border-[#D9D7D0] bg-white rounded-md font-mono text-xs uppercase tracking-wider text-[#5B6472] hover:border-[#0F1420]/50 hover:text-[#0F1420] transition-all cursor-default"
                  >
                    {pill}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={300}>
            <HeroExecutiveChart />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
