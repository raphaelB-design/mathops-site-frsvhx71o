import { FadeIn } from '@/components/fade-in'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Helmet } from '@/components/Helmet'

const faqs = [
  {
    question: 'Como começamos a trabalhar juntos?',
    answer:
      'Pelo Diagnóstico Estratégico: mapeamos seus processos e indicadores e entregamos um roadmap com escopo e KPIs definidos.',
  },
  {
    question: 'Não temos dados perfeitamente estruturados. Vocês podem ajudar?',
    answer:
      'Sim. A etapa inicial de nossa metodologia é dedicada a auditar, higienizar e estruturar os dados que você possui hoje, transformando esse ruído inicial em bases sólidas para a modelagem rigorosa.',
  },
  {
    question: 'Como o modelo final é entregue?',
    answer:
      'Em painéis e dashboards publicados no seu ambiente, acompanhados de documentação, memória de cálculo e dicionário de dados.',
  },
  {
    question: 'Existe um Acordo de Confidencialidade (NDA) envolvido?',
    answer: 'Sim. Assinamos NDA antes de qualquer acesso aos seus dados.',
  },
  {
    question: 'Qual o tamanho mínimo de empresa para trabalhar com a MathOps?',
    answer:
      'Focamos em empresas com complexidade de dados inicial ou intermediária. O tamanho do faturamento não é um impeditivo, desde que o desafio analítico seja suficientemente complexo e o potencial impacto estratégico justifique a empreitada.',
  },
  {
    question: 'Como medem o resultado do projeto?',
    answer:
      'Definimos com você, no diagnóstico, os indicadores de sucesso e a linha de base. Ao final, medimos contra essa mesma base.',
  },
]

export function FAQ() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          })}
        </script>
      </Helmet>
      <section className="w-full py-24 md:py-32 bg-[#F7F6F2] border-t border-[#D9D7D0] px-6 md:px-12 text-[#0F1420]">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="mb-16">
              <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] mb-6">
                Perguntas Frequentes
              </h2>{' '}
              <p className="font-body text-[#5B6472] text-lg">
                Transparência metodológica é o nosso padrão. Entenda como operamos antes de firmar
                compromissos.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white border border-[#D9D7D0] px-6 data-[state=open]:border-[#426ED7] rounded-lg transition-colors overflow-hidden"
                >
                  <AccordionTrigger className="font-display text-lg text-left hover:text-[#426ED7] py-6 text-[#0F1420]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-[#5B6472] text-base leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
