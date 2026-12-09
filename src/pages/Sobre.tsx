import { FadeIn } from '@/components/fade-in'
import { SlideUpMask } from '@/components/slide-up-mask'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Helmet } from '@/components/Helmet'

export default function Sobre() {
  return (
    <div className="flex flex-col w-full bg-[#F7F6F2] min-h-screen text-[#0F1420] pb-24">
      <Helmet>
        <title>Sobre a MathOps Strategy | Consultoria Analítica Boutique — São Paulo</title>
        <meta
          name="description"
          content="A MathOps Strategy é uma consultoria boutique que transforma dados em decisões auditáveis. Conheça nossa missão, visão e valores. Diagnóstico Estratégico como porta de entrada."
        />
      </Helmet>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden border-b border-[#D9D7D0] bg-[#F7F6F2]">
        <div className="relative z-10 container px-4 md:px-6 mx-auto text-center">
          <FadeIn>
            <h1 className="font-editorial font-normal text-[32px] md:text-[52px] leading-[1.1] tracking-[-0.012em] mb-6">
              <SlideUpMask delay={100}>Sobre a MathOps</SlideUpMask>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-[#5B6472] font-body italic">
              Decisões de gestão baseadas em dados que você pode provar.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Manifesto / Mission */}
      <section className="container px-4 md:px-6 mx-auto mt-24 mb-12">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex flex-col items-center text-center space-y-4 mb-16">
              <SlideUpMask>
                <h2 className="font-body text-xs font-medium uppercase tracking-[0.14em] text-[#2F57BF]">
                  Manifesto Institucional
                </h2>
              </SlideUpMask>
              <Separator className="w-12 bg-[#D9D7D0]" />
            </div>

            <div className="space-y-8 text-xl md:text-2xl font-body leading-relaxed text-[#5B6472]">
              <p>
                A MathOps nasceu da convicção de que a excelência operacional não é um privilégio de
                grandes corporações. Empresas de qualquer porte enfrentam decisões complexas que
                exigem mais do que intuição, mas sim evidência estruturada, modelagem rigorosa e
                rastreabilidade total.
              </p>
              <p>
                Atuamos onde a decisão precisa de evidência: indicadores de gestão, controle de
                projetos, melhoria de processos e gestão de riscos. Não substituímos o julgamento do
                gestor; damos a ele base factual.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Values: Mission, Vision, Values */}
      <section className="container px-4 md:px-6 mx-auto mt-24">
        <FadeIn>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="rounded-lg border border-[#D9D7D0] border-t-2 border-t-[#426ED7] bg-white group">
              <CardHeader>
                <CardTitle className="font-display text-2xl font-semibold uppercase tracking-wider text-[#0F1420] transition-colors">
                  Missão
                </CardTitle>
              </CardHeader>
              <CardContent className="font-body text-[#5B6472]">
                Entregar inteligência analítica aplicada, transformando dados brutos em vantagem
                competitiva sustentável, com rigor metodológico, rastreabilidade total e foco em
                resultado mensurável.
              </CardContent>
            </Card>

            <Card className="rounded-lg border border-[#D9D7D0] border-t-2 border-t-[#426ED7] bg-white group">
              <CardHeader>
                <CardTitle className="font-display text-2xl font-semibold uppercase tracking-wider text-[#0F1420] transition-colors">
                  Visão
                </CardTitle>
              </CardHeader>
              <CardContent className="font-body text-[#5B6472]">
                Ser referência em consultoria de dados e processos no Brasil, reconhecida pela
                rastreabilidade das entregas e pela capacidade de tornar decisões complexas simples
                de executar.
              </CardContent>
            </Card>

            <Card className="rounded-lg border border-[#D9D7D0] border-t-2 border-t-[#426ED7] bg-white group">
              <CardHeader>
                <CardTitle className="font-display text-2xl font-semibold uppercase tracking-wider text-[#0F1420] transition-colors">
                  Valores
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 font-body text-[#5B6472]">
                <ul className="space-y-2">
                  <li>
                    <span>Rigor antes de velocidade</span>
                  </li>
                  <li>
                    <span>Rastreabilidade&nbsp;</span>
                  </li>
                  <li>
                    <span>Resultado como compromisso</span>
                  </li>
                  <li>
                    <span>Discrição e sigilo como padrão operacional</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}
