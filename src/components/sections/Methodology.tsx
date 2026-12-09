import { FadeIn } from '@/components/fade-in'
import { useState, useCallback, useEffect, useRef, memo } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  PartyPopper,
  Quote,
  RefreshCw,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Confetti } from '@/components/confetti'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface DmaicPhase {
  id: string
  letter: string
  name: string
  subtitle: string
  vozDoCliente: string
  metodologia: string[]
  ferramentas: string[]
  entregavel: string
  gate: {
    pergunta: string
    naoLabel: string
    naoTipo: 'mesma-etapa' | 'etapa-anterior'
  }
}

const phases: DmaicPhase[] = [
  {
    id: 'define',
    letter: 'D',
    name: 'Define',
    subtitle: 'Escopo e KPIs que movem o negócio',
    vozDoCliente: 'Não sei onde estou perdendo dinheiro. Minhas decisões dependem de achismo.',
    metodologia: ['Project Charter', 'Definição de escopo', 'Alinhamento de KPIs'],
    ferramentas: ['SIPOC', 'Matriz de stakeholders', 'Entrevistas estruturadas'],
    entregavel: 'Termo de abertura + escopo validado',
    gate: {
      pergunta: 'Escopo e KPIs aprovados pelo cliente?',
      naoLabel: 'refina escopo',
      naoTipo: 'mesma-etapa',
    },
  },
  {
    id: 'measure',
    letter: 'M',
    name: 'Measure',
    subtitle: 'Baseline real da operação',
    vozDoCliente: 'Preciso enxergar o que realmente acontece, não o que imagino que acontece.',
    metodologia: [
      'Coleta estruturada de dados',
      'Validação do sistema de medição',
      'Baseline AS-IS',
    ],
    ferramentas: ['BPMN 2.0', 'ETL', 'Auditoria de fontes'],
    entregavel: 'Baseline quantificado + mapa AS-IS',
    gate: {
      pergunta: 'Dados são confiáveis e completos?',
      naoLabel: 'nova coleta',
      naoTipo: 'mesma-etapa',
    },
  },
  {
    id: 'analyze',
    letter: 'A',
    name: 'Analyze',
    subtitle: 'Causa raiz, não sintoma',
    vozDoCliente: 'Por que isso está acontecendo de verdade?',
    metodologia: ['Inferência estatística', 'Análise de causa raiz', 'Testes de hipótese'],
    ferramentas: ['ANOVA', 'Ishikawa', 'Cartas de controle'],
    entregavel: 'Causa raiz validada estatisticamente',
    gate: {
      pergunta: 'Causa raiz confirmada com significância estatística?',
      naoLabel: 'nova hipótese',
      naoTipo: 'mesma-etapa',
    },
  },
  {
    id: 'implement',
    letter: 'I',
    name: 'Implement',
    subtitle: 'Solução em produção, não em teoria',
    vozDoCliente: 'Quero ver a solução funcionando.',
    metodologia: ['Desenho de solução', 'Piloto controlado', 'Validação A/B'],
    ferramentas: ['Python', 'Power Automate'],
    entregavel: 'Solução implantada e validada',
    gate: {
      pergunta: 'Piloto atinge a meta definida em Define?',
      naoLabel: 'ajusta solução',
      naoTipo: 'mesma-etapa',
    },
  },
  {
    id: 'control',
    letter: 'C',
    name: 'Control',
    subtitle: 'Ganho sustentado sem depender de lembrança',
    vozDoCliente: 'Quero que o ganho continue sem depender de mim lembrar disso.',
    metodologia: ['Padronização', 'Plano de resposta a desvios', 'Transferência de conhecimento'],
    ferramentas: ['CEP', 'Dashboards', 'SLA'],
    entregavel: 'Painel de sustentação + documentação',
    gate: {
      pergunta: 'Processo estável por 3 ciclos de medição?',
      naoLabel: 'retorna para Analyze',
      naoTipo: 'etapa-anterior',
    },
  },
]

const phaseProgress = (index: number) => (index + 1) * 20

function MethodologyComponent() {
  const [activePhase, setActivePhase] = useState(0)
  const [progress, setProgress] = useState(20)
  const [pulse, setPulse] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [isInView, setIsInView] = useState(false)
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const phase = phases[activePhase]
  const isLast = activePhase === phases.length - 1

  const triggerPulse = useCallback(() => {
    setPulse(true)
    setTimeout(() => setPulse(false), 600)
  }, [])

  // Pausa temporária em interação manual para não lutar com o usuário
  const pauseAutoAdvanceBriefly = useCallback((durationMs = 8000) => {
    setIsPaused(true)
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current)
    }
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false)
    }, durationMs)
  }, [])

  const goToPhase = useCallback(
    (index: number, isManual = true) => {
      setActivePhase(index)
      setProgress(phaseProgress(index))
      triggerPulse()
      if (isManual) {
        pauseAutoAdvanceBriefly()
      }
    },
    [triggerPulse, pauseAutoAdvanceBriefly],
  )

  const nextPhase = useCallback(() => {
    pauseAutoAdvanceBriefly()
    if (isLast) {
      setShowCelebration(true)
      triggerPulse()
    } else {
      const next = activePhase + 1
      setActivePhase(next)
      setProgress(phaseProgress(next))
      triggerPulse()
    }
  }, [isLast, activePhase, triggerPulse, pauseAutoAdvanceBriefly])

  const resetCycle = useCallback(() => {
    setShowCelebration(false)
    setProgress(0)
    setActivePhase(0)
    pauseAutoAdvanceBriefly(6000)
    setTimeout(() => {
      setProgress(phaseProgress(0))
      triggerPulse()
    }, 350)
  }, [triggerPulse, pauseAutoAdvanceBriefly])

  const prevPhase = useCallback(() => {
    pauseAutoAdvanceBriefly()
    if (activePhase > 0) {
      const prev = activePhase - 1
      setActivePhase(prev)
      setProgress(phaseProgress(prev))
      triggerPulse()
    }
  }, [activePhase, triggerPulse, pauseAutoAdvanceBriefly])

  const handleGateNo = useCallback(() => {
    pauseAutoAdvanceBriefly()
    if (phase.gate.naoTipo === 'etapa-anterior') {
      setActivePhase(2)
      setProgress(phaseProgress(2))
      triggerPulse()
    }
  }, [phase, triggerPulse, pauseAutoAdvanceBriefly])

  // Observa quando a seção está visível para não rodar timers fora de tela
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Auto-avanço suave entre etapas (D → M → A → I → C → D)
  useEffect(() => {
    // Respeita prefers-reduced-motion, modal aberto, fora de tela ou pausa manual/hover
    if (prefersReducedMotion || showCelebration || !isInView || isPaused) {
      return
    }

    const STEP_DURATION = 6000 // ~6s por fase: mais tempo de permanência antes de avançar

    const timer = setInterval(() => {
      setActivePhase((prev) => {
        const next = (prev + 1) % phases.length
        setProgress(phaseProgress(next))
        triggerPulse()
        return next
      })
    }, STEP_DURATION)

    return () => clearInterval(timer)
  }, [prefersReducedMotion, showCelebration, isInView, isPaused, triggerPulse])

  // Limpeza de timers ao desmontar
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current)
      }
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="methodology"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-24 md:py-40 px-5 md:px-12 w-full bg-[#F7F6F2] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto w-full relative z-10">
        <FadeIn>
          <div className="mb-16 md:mb-24 text-center">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#5B6472] font-bold mb-5 block">
              Ciclo de Execução
            </span>
            <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em] text-[#0F1420] mb-6">
              Metodologia <span className="text-[#2F57BF]">DMAIC</span>
            </h2>
            <p className="font-body text-lg md:text-xl text-[#5B6472] max-w-2xl mx-auto leading-relaxed">
              Importamos e validamos o principal framework de engenharia de qualidade industrial
              para o ecossistema de dados corporativos.
            </p>
          </div>
        </FadeIn>

        {/* Stepper Rail */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-full overflow-x-auto pb-4 -mx-5 px-5">
            <div className="flex items-center justify-between min-w-[340px] max-w-2xl mx-auto relative px-2">
              {phases.map((p, i) => (
                <div key={p.id} className="flex items-center flex-1 last:flex-none">
                  <Tooltip delayDuration={150}>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => goToPhase(i)}
                        className={cn(
                          'w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-display font-bold text-lg md:text-xl transition-all duration-300 z-10 relative flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#426ED7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2]',
                          activePhase === i
                            ? 'bg-[#426ED7] text-white scale-110 border-none'
                            : activePhase > i
                              ? 'bg-white text-[#2F57BF] border border-[#426ED7] hover:bg-[#F7F6F2]'
                              : 'bg-white text-[#5B6472] border border-[#D9D7D0] hover:border-[#426ED7]',
                        )}
                        aria-label={`Ir para fase ${p.name}`}
                      >
                        {activePhase > i ? <Check className="w-5 h-5" /> : p.letter}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      sideOffset={8}
                      className="bg-white border border-[#D9D7D0] text-[#0F1420] text-xs font-mono font-medium px-3 py-1.5 pointer-events-none"
                    >
                      {p.name}
                    </TooltipContent>
                  </Tooltip>
                  {i < phases.length - 1 && (
                    <div className="flex-1 h-[2px] bg-[#D9D7D0] mx-2 md:mx-4 relative overflow-hidden rounded-full">
                      <div
                        className={cn(
                          'absolute left-0 top-0 bottom-0 bg-[#426ED7] rounded-full',
                          prefersReducedMotion
                            ? 'transition-none'
                            : 'transition-all duration-500 ease-in-out',
                        )}
                        style={{ width: activePhase > i ? '100%' : '0%' }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 font-mono text-[11px] text-[#5B6472] uppercase tracking-wider">
            <RefreshCw className="w-3 h-3" />
            <span>control encerra o ciclo e reabre define — kaizen contínuo</span>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="w-full max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#5B6472]">
              Progresso do ciclo
            </span>
            <span
              className={cn(
                'font-mono text-xs font-bold text-[#2F57BF] transition-transform duration-300',
                !prefersReducedMotion && pulse && 'scale-125',
              )}
            >
              {progress}%
            </span>
          </div>
          <div className="h-1 rounded-full bg-[#D9D7D0] overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full bg-[#426ED7] relative',
                prefersReducedMotion ? 'transition-none' : 'transition-all duration-500 ease-out',
              )}
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#426ED7]" />
            </div>
          </div>
        </div>

        {/* Phase Panel */}
        <div
          className="bg-white border border-[#D9D7D0] rounded-2xl relative overflow-hidden transition-all duration-500 ease-in-out"
          aria-live="polite"
        >
          <FadeIn key={activePhase} direction="up" delay={0} className="p-6 md:p-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-6 mb-10">
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-[#5B6472] tracking-widest">
                  0{activePhase + 1}
                </span>
                <h3 className="font-display text-4xl md:text-6xl font-semibold text-[#0F1420] tracking-tight">
                  {phase.name}
                </h3>
              </div>
              <span className="font-body text-base md:text-xl text-[#5B6472] md:ml-auto">
                {phase.subtitle}
              </span>
            </div>

            {/* Voz do Cliente */}
            <div className="pl-6 pr-5 py-5 my-8 rounded-r-lg bg-[#F7F6F2] border border-[#D9D7D0] border-l-[3px] border-l-[#426ED7]">
              <div className="flex gap-4 items-start">
                <Quote className="w-7 h-7 text-[#426ED7] shrink-0 mt-0.5" strokeWidth={1.5} />
                <p className="font-body italic text-lg md:text-xl text-[#0F1420] leading-relaxed">
                  "{phase.vozDoCliente}"
                </p>
              </div>
            </div>

            {/* Grid Metodologia / Ferramentas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#5B6472] mb-4 block">
                  Metodologia
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {phase.metodologia.map((m) => (
                    <span
                      key={m}
                      className="bg-[#F7F6F2] border border-[#D9D7D0] px-4 py-2 rounded-lg text-sm text-[#0F1420] font-medium cursor-default"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#5B6472] mb-4 block">
                  Ferramentas
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {phase.ferramentas.map((f) => (
                    <span
                      key={f}
                      className="bg-[#F7F6F2] border border-[#D9D7D0] px-4 py-2 rounded-lg text-sm text-[#0F1420] font-medium cursor-default"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Entregável */}
            <div className="mb-10 p-5 rounded-xl bg-white border border-[#D9D7D0] flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#F7F6F2] border border-[#D9D7D0] flex items-center justify-center shrink-0">
                <FileCheck2 className="w-5 h-5 text-[#426ED7]" strokeWidth={1.5} />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#5B6472] block mb-1">
                  Entregável
                </span>
                <p className="font-body text-lg text-[#0F1420] font-semibold">{phase.entregavel}</p>
              </div>
            </div>

            {/* BPMN Gate */}
            <div className="border-t border-[#D9D7D0] pt-8 mt-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    'w-5 h-5 border-[2px] border-[#426ED7] flex-shrink-0 transition-all duration-300',
                    !pulse && 'rotate-45',
                  )}
                  style={{ borderRadius: '2px' }}
                />
                <span className="font-body text-[#0F1420] font-medium text-base">
                  {phase.gate.pergunta}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 font-mono text-sm">
                <button
                  onClick={nextPhase}
                  className="flex items-center gap-2 bg-[#426ED7] text-white hover:bg-[#2F57BF] px-4 py-2 rounded-lg cursor-pointer font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#426ED7] focus-visible:ring-offset-2"
                >
                  <Check className="w-4 h-4" />
                  <span>sim → avança</span>
                </button>
                <button
                  onClick={handleGateNo}
                  className="flex items-center gap-2 bg-white text-[#0F1420] border border-[#D9D7D0] hover:border-[#426ED7] hover:bg-[#F7F6F2] px-4 py-2 rounded-lg cursor-pointer font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#426ED7] focus-visible:ring-offset-2"
                >
                  <X className="w-4 h-4" />
                  <span>
                    não → {phase.gate.naoLabel}{' '}
                    <span className="text-[#5B6472]">({phase.gate.naoTipo})</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Navigation Controls */}
          </FadeIn>
        </div>
      </div>

      <Confetti active={showCelebration} />
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="max-w-md w-[90vw] border-[#D9D7D0] bg-white rounded-2xl text-[#0F1420]">
          <DialogHeader>
            <div className="flex flex-col items-center text-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-full bg-[#F7F6F2] flex items-center justify-center shrink-0 border border-[#D9D7D0]">
                <PartyPopper className="w-8 h-8 text-[#426ED7]" strokeWidth={1.5} />
              </div>
              <DialogTitle className="font-display text-3xl md:text-4xl font-bold text-[#0F1420] tracking-tight">
                Conquista
              </DialogTitle>
            </div>
            <DialogDescription className="text-base text-[#5B6472] leading-relaxed text-center">
              Você percorreu todas as etapas da jornada de maturidade MathOps e validou todos os
              gateways de decisão.
            </DialogDescription>
          </DialogHeader>

          <FadeIn delay={200} whileInView={true} className="mt-2">
            <div className="p-5 rounded-xl bg-[#F7F6F2] border border-[#D9D7D0] text-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#5B6472] block mb-2">
                Progresso final
              </span>
              <span className="font-display text-4xl font-bold text-[#2F57BF]">100%</span>
            </div>
          </FadeIn>

          <div className="flex justify-center mt-6">
            <Button
              onClick={resetCycle}
              className="bg-[#426ED7] hover:bg-[#2F57BF] text-white font-mono uppercase tracking-widest text-sm px-8 py-3 rounded-lg transition-all duration-200"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Iniciar Novo Ciclo
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}

export const Methodology = memo(MethodologyComponent)
