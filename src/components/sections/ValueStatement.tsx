import { FadeIn } from '@/components/fade-in'
import { ExecutivePanelStatic } from '@/components/charts/ExecutivePanelStatic'
import fachadaCorporativa from '@/assets/fachada-corporativa-c67e3.webp'

const methods = [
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
      {/* Faixa A: manifesto em azul institucional sobre foto decorativa da fachada */}
      <div className="relative w-full overflow-hidden bg-[#13285A]">
        <img
          src={fachadaCorporativa}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center 40%' }}
        />
        <div aria-hidden="true" className="absolute inset-0 md:hidden bg-[rgba(19,40,90,0.88)]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block bg-[linear-gradient(to_right,rgba(19,40,90,0.94)_45%,rgba(19,40,90,0.55)_100%)]"
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-20 md:py-32">
          <div className="flex flex-col">
            <div aria-hidden="true" className="h-[2px] w-12 bg-[#8FA9F0]" />

            <FadeIn>
              <h2 className="mt-8 max-w-[1000px] font-editorial font-normal text-[32px] md:text-[56px] leading-[1.15] tracking-[-0.01em] text-[#FFFFFF] text-balance">
                Empresas não quebram por falta de esforço. Quebram por decisões que pareciam certas
                e nunca foram testadas com dados.
              </h2>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-6 max-w-[640px] font-body text-[18px] text-[#C9D3EA] leading-relaxed">
                <strong className="text-[#FFFFFF] font-medium">MathOps Strategy</strong>&nbsp;nasce
                do encontro entre rigor matemático e operação real. Onde antes havia opinião,
                instalamos evidência: auditável, replicável e pronta para acompanhar o crescimento
                da sua empresa.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Faixa B: métodos à esquerda e painel ilustrativo à direita, em fundo claro */}
      <div className="w-full bg-[#E9EDF4] border-b border-[#D9D7D0]">
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-[72px]">
          {/* Desktop: duas colunas alinhadas pelo topo. Celular: métodos em cima, painel embaixo */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <FadeIn delay={400}>
              <div aria-hidden="true" className="h-[2px] w-12 bg-[#2F57BF] mb-5" />
              <h2
                id="about-metodos-label"
                className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] text-[#0F1420]"
              >
                Métodos
              </h2>
              <ul aria-labelledby="about-metodos-label" className="mt-8">
                {methods.map((method, index) => (
                  <li
                    key={method}
                    className="group flex items-baseline py-4 border-t border-[#C9D1DE] first:border-t-0 font-display text-[18px] font-medium text-[#0F1420]"
                  >
                    <span
                      aria-hidden="true"
                      className="font-editorial font-normal text-[20px] text-[#2F57BF] w-12 shrink-0"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 transition-colors duration-150 group-hover:text-[#2F57BF]">
                      {method}
                    </span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={300} className="hidden md:block">
              <ExecutivePanelStatic />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
