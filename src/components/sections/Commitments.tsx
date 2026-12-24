// Rótulo e numerais da seção, conforme especificação visual.
// Textos dos itens copiados VERBATIM da seção "Por que a MathOps"
// (src/components/sections/Differentials.tsx, usada pela página Metodologia).

const commitments = [
  {
    num: '01',
    title: 'Substância antes da Forma',
    desc: 'Dashboards bonitos são fáceis de fazer. O que é raro é um número em que você pode apostar a decisão.',
  },
  {
    num: '02',
    title: 'Autonomia por Design',
    desc: 'Documentamos cada modelo e cada regra para que sua equipe opere com total independência ao final do projeto.',
  },
  {
    num: '03',
    title: 'Indicadores definidos antes de começar',
    desc: 'Todo projeto inicia com KPIs acordados e termina medido pelos mesmos critérios.',
  },
  {
    num: '04',
    title: 'Confidencialidade e LGPD',
    desc: 'NDA assinado antes de qualquer acesso aos dados e tratamento conforme a LGPD.',
  },
]

export function Commitments() {
  return (
    <section className="w-full bg-[#0A0F1C] border-t border-white/10 py-12 md:py-[72px] px-6 md:px-12">
      <div className="max-w-7xl mx-auto w-full">
        <p className="font-body text-xs uppercase tracking-[0.14em] text-[#8A94A8] mb-10 md:mb-12">
          Compromissos
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y divide-white/[0.12] md:divide-y-0 md:divide-x md:border-y md:border-white/[0.12]">
          {commitments.map((item) => (
            <div
              key={item.num}
              className="max-md:py-2.5 max-md:first:pt-0 max-md:last:pb-0 md:py-2 md:px-8 md:first:pt-8 md:last:pb-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-editorial text-[28px] md:text-[36px] leading-none text-[#5B84E6] block mb-4">
                {item.num}
              </span>
              <h3 className="font-body font-semibold text-[18px] leading-snug text-[#FFFFFF] mb-3">
                {item.title}
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-[#B8C2D6]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
