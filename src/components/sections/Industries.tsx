import { FadeIn } from '@/components/fade-in'
import { industriesList, nonFeaturedIndustries } from '@/config/industriesData'
import { Link } from 'react-router-dom'
import { trackClick } from '@/services/analytics'
import { ArrowUpRight } from 'lucide-react'

export function Industries() {
  return (
    <section
      id="industries"
      className="py-24 md:py-32 px-6 md:px-12 w-full border-t border-white/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold mb-4 block">
                Aplicações Setoriais
              </span>
              <h2 className="font-editorial font-normal text-[28px] md:text-[40px] leading-[1.1] tracking-[-0.012em]">
                Experiência Cross-Industry
              </h2>
            </div>
            <p className="font-body text-lg text-muted-foreground max-w-sm">
              Indicadores confiáveis, processos medidos e riscos controlados são necessidades de
              qualquer operação, da obra à fábrica.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {industriesList.map((ind, idx) => {
            const Icon = ind.icon
            return (
              <FadeIn key={ind.name} delay={100 + idx * 100}>
                <Link to={`/industrias/${ind.slug}`} className="block h-full">
                  <div className="relative overflow-hidden p-8 border border-white/10 bg-black flex flex-col gap-6 cursor-pointer group h-full min-h-[320px] transition-all duration-700 hover:border-accent/50 hover:bg-white/5">
                    {/* Background Image Layer with Gradient Overlay */}
                    <div className="absolute inset-0 z-0 overflow-hidden">
                      <img
                        src={ind.thumbnail}
                        alt={ind.imageAlt}
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-80 grayscale scale-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
                      />
                      {/* 1.7 Duotone azul-noite/azul (#0A0F1C -> hsl(var(--accent))) */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0F1C]/90 via-[#0A0F1C]/75 to-accent/35 mix-blend-multiply pointer-events-none" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent transition-opacity duration-700 group-hover:opacity-80" />
                      {/* Radial Glow on Hover */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    </div>

                    <div className="relative z-10 w-12 h-12 flex items-center justify-center bg-black/60 border border-white/20 text-white group-hover:text-accent group-hover:scale-110 group-hover:border-accent/50 transition-all duration-700 backdrop-blur-md shadow-xl">
                      <Icon className="w-6 h-6 transition-transform duration-700 group-hover:scale-110" />
                    </div>

                    <div className="relative z-10 mt-auto pt-8 transition-transform duration-700 group-hover:translate-x-2">
                      <h3 className="font-display text-2xl font-semibold mb-3 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] transition-colors">
                        {ind.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            )
          })}
        </div>

        {nonFeaturedIndustries.length > 0 && (
          <FadeIn delay={200}>
            <div className="mt-20 pt-12 border-t border-white/5">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60 font-bold mb-6 block">
                Outros setores sob consulta
              </span>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {nonFeaturedIndustries.map((ind) => (
                  <Link
                    key={ind.slug}
                    to="/diagnostico"
                    onClick={() => {
                      trackClick('diagnostic_open', 'industries')
                    }}
                    className="group inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-300"
                  >
                    <span className="font-body text-base">{ind.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  )
}
