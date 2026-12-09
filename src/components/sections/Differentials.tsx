import { FadeIn } from '@/components/fade-in'
import { ArrowUpRight, BookOpenCheck, Gauge, ShieldCheck, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { trackClick } from '@/services/analytics'

const diffs = [
  {
    num: '01',
    icon: Gauge,
    title: 'Substância antes da Forma',
    desc: 'Dashboards bonitos são fáceis de fazer. O que é raro é um número em que você pode apostar a decisão.',
  },
  {
    num: '02',
    icon: BookOpenCheck,
    title: 'Autonomia por Design',
    desc: 'Documentamos cada modelo e cada regra para que sua equipe opere com total independência ao final do projeto.',
  },
  {
    num: '03',
    icon: Target,
    title: 'Indicadores definidos antes de começar',
    desc: 'Todo projeto inicia com KPIs acordados e termina medido pelos mesmos critérios.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Confidencialidade e LGPD',
    desc: 'NDA assinado antes de qualquer acesso aos dados e tratamento conforme a LGPD.',
  },
]

export function Differentials() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 w-full bg-[#F7F6F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#5B6472] font-bold mb-4 block">
                Nossos Diferenciais
              </span>
              <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] text-[#0F1420]">
                Por que a MathOps
              </h2>{' '}
            </div>
            <Link
              to="/diagnostico"
              onClick={() => {
                trackClick('diagnostic_open', 'differentials')
              }}
              className="shrink-0 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2F57BF] hover:text-[#0F1420] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#426ED7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2]"
            >
              Discutir seu cenário
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {diffs.map((diff, idx) => (
            <FadeIn key={idx} delay={idx * 60}>
              <div className="group flex flex-col gap-4 p-8 rounded-lg h-full bg-white border border-[#D9D7D0] transition-all duration-300 ease-out hover:border-[#426ED7] hover:-translate-y-0.5">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-[#5B6472]">{diff.num}</span>
                  <diff.icon className="w-5 h-5 text-[#426ED7]" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-semibold group-hover:text-[#2F57BF] transition-colors leading-snug text-[#0F1420]">
                  {diff.title}
                </h3>
                <p className="font-body text-[#5B6472] leading-relaxed text-sm">{diff.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
