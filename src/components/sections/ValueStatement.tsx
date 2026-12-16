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
    <section id="about" className="relative w-full overflow-hidden">
      {/* Faixa A: manifesto em azul-marinho liso */}
      <div className="w-full bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-16 md:py-24">
          <div className="flex flex-col">
            <div aria-hidden="true" className="h-[2px] w-12 bg-[#426ED7]" />

            <FadeIn>
              <h2 className="mt-8 max-w-[900px] font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] text-[#FFFFFF]">
                Empresas não quebram por falta de esforço. Quebram por decisões que pareciam certas
                e nunca foram testadas com dados.
              </h2>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-6 max-w-[640px] font-body text-[18px] text-[#C9CED8] leading-relaxed">
                <strong className="text-[#FFFFFF] font-medium">MathOps Strategy</strong>&nbsp;nasce
                do encontro entre rigor matemático e operação real. Onde antes havia opinião,
                instalamos evidência: auditável, replicável e pronta para acompanhar o crescimento
                da sua empresa.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Faixa B: métodos e painel executivo em fundo claro */}
      <div className="w-full bg-[#F7F6F2] border-b border-[#D9D7D0]">
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-[72px]">
          {/* Desktop: métodos à esquerda, painel executivo à direita. Celular: painel abaixo */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <FadeIn delay={400}>
              <div className="flex flex-wrap gap-3">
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

            <FadeIn delay={300}>
              <HeroExecutiveChart />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
