import { Helmet } from '@/components/Helmet'
import { Oferta } from '@/components/sections/Oferta'
import { QuoteCTAForm } from '@/components/sections/QuoteCTAForm'
import { FAQ } from '@/components/sections/FAQ'
import { FadeIn } from '@/components/fade-in'

export default function Diagnostico() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-[#F7F6F2] text-[#0F1420] pt-20">
      <Helmet>
        <title>Diagnóstico Estratégico | MathOps Strategy — Oferta, Formulário e FAQ</title>
        <meta
          name="description"
          content="Solicite o Diagnóstico Estratégico: imersão analítica, roadmap com KPIs e escopo, garantia de escopo e alinhamento, formulário de contato e respostas a dúvidas frequentes."
        />
      </Helmet>

      {/* 1. Seção da oferta */}
      <Oferta />

      {/* 2. Formulário de contato */}
      <section
        id="formulario-diagnostico"
        className="w-full py-24 md:py-32 px-6 md:px-12 bg-[#F7F6F2] border-t border-[#D9D7D0]"
      >
        <div className="max-w-2xl mx-auto w-full">
          <FadeIn>
            <div className="mb-12 text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-[#5B6472] font-bold mb-4 block">
                Solicitar Diagnóstico
              </span>
              <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] mb-6 text-[#0F1420]">
                Vamos conversar sobre seu desafio
              </h2>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <QuoteCTAForm />
          </FadeIn>
        </div>
      </section>

      {/* 3. Dúvidas Frequentes */}
      <FAQ />
    </div>
  )
}
