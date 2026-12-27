import { serviceLayers } from '@/config/servicesData'

type ServiceDetailForList = {
  id: string
  name: string
  headline: string
  modulesList: string[]
}

/**
 * Lista editorial da Matriz de Serviços (apenas na home, rota /).
 *
 * Design: sem cartões, sem abas, sem navegação por camadas — os oito serviços
 * ficam visíveis de uma vez, organizados em três blocos (um por camada),
 * cada bloco aberto por um fio de 1px #0F1420. Os textos dos serviços são os
 * mesmos de servicesData (nomes, frases e entregáveis palavra por palavra).
 *
 * Âncoras preservadas para os links do hero e de outras páginas continuarem
 * funcionando: cada linha de serviço mantém os ids direto e com prefixo
 * servico- (spans sr-only) e a primeira linha da camada 1 mantém também
 * diagnostico-estrategico e servico-diagnostico-estrategico.
 */
function parseDeliverables(entregaveisText: string): string[] {
  return entregaveisText
    .split(',')
    .map((item) => item.replace(/\.$/, '').trim())
    .filter((item) => item.length > 0)
}

function toListService(s: {
  id: string
  name: string
  headline: string
  entregaveis: string
  modules?: Array<{ name: string; entregaveis: string; prazo?: string }>
}): ServiceDetailForList {
  // Quando o serviço tem módulos, os entregáveis listados são os nomes dos
  // módulos (mesma regra usada antes pela seção em cartões).
  const modulesList = s.modules
    ? s.modules.map((m) => m.name.trim())
    : parseDeliverables(s.entregaveis)
  return { id: s.id, name: s.name, headline: s.headline, modulesList }
}

const layers = [
  {
    numeral: '01',
    shortName: 'Enxergar a Operação',
    description:
      'Elimine zonas de sombra com medição em tempo real e engenharia reversa de processos.',
    slug: 'diagnostico-e-visibilidade',
    services: serviceLayers['diagnostico-e-visibilidade'].services.map(toListService),
  },
  {
    numeral: '02',
    shortName: 'Modelar Decisões',
    description:
      'Modelos estatísticos e auditoria de cálculos para decisões sólidas e previsíveis.',
    slug: 'analise-e-modelagem',
    services: serviceLayers['analise-e-modelagem'].services.map(toListService),
  },
  {
    numeral: '03',
    shortName: 'Governança e Riscos',
    description: 'Do apetite a risco à efetividade dos controles e execução estratégica auditável.',
    slug: 'governanca-e-riscos',
    services: serviceLayers['governanca-e-riscos'].services.map(toListService),
  },
]

/**
 * Subitem de apoio do serviço "Diagnóstico e Visibilidade Operacional"
 * (camada 01): integração de sistemas e painéis de indicadores.
 */
const subitemPorServico: Record<string, { title: string; text: string }> = {
  'diagnostico-e-visibilidade-operacional': {
    title: 'Sua empresa já produz os dados. A gente transforma em decisão.',
    text: 'Integramos ERP, CRM e os demais sistemas numa base única e entregamos painéis com os indicadores que sustentam cada decisão, do diagnóstico à implementação, com escopo fechado antes de começar.',
  },
}

export function ServicesEditorial() {
  let firstServiceRendered = false

  return (
    <section
      id="servicos"
      className="relative py-16 md:py-24 px-6 md:px-12 w-full bg-[#0A0F1C] scroll-mt-24"
      aria-labelledby="servicos-titulo"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Cabeçalho da seção */}
        <header className="mb-16 md:mb-24">
          <div aria-hidden="true" className="h-[2px] w-12 bg-[#5B84E6] mb-5" />
          <span className="font-body text-xs uppercase tracking-[0.14em] text-[#8A94A8] mb-4 block">
            Nossas soluções
          </span>
          <h2
            id="servicos-titulo"
            className="font-editorial font-normal text-[32px] md:text-[48px] text-[#FFFFFF] tracking-[-0.01em] mb-5 leading-[1.15] text-balance"
          >
            Matriz de Serviços Estratégicos
          </h2>
          <p className="font-body text-base md:text-lg text-[#B8C2D6] leading-relaxed max-w-3xl">
            Oito serviços em três camadas: enxergar a operação, modelar decisões e governar riscos.
          </p>
        </header>

        {/* Corpo: três blocos, um por camada, um abaixo do outro */}
        <div>
          {layers.map((layer) => {
            const isFirstBlock = !firstServiceRendered
            return (
              <div key={layer.slug}>
                {/* Fio de abertura do bloco da camada (1px rgba(255,255,255,0.35)) */}
                <div aria-hidden="true" className="h-px bg-white/[0.35]" />

                {/* 40px de respiro interno após o fio de abertura */}
                <div className="pt-10">
                  {/* Duas colunas no desktop: camada (1/3) + serviços (2/3); uma coluna no celular */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-16">
                    {/* Coluna esquerda: numeral, nome da camada e descrição */}
                    <div>
                      <p className="font-editorial text-[28px] leading-none text-[#5B84E6] mb-2">
                        {layer.numeral}
                      </p>
                      <h3 className="font-editorial font-normal text-[26px] md:text-[32px] leading-[1.15] text-[#FFFFFF] mb-3 text-balance">
                        {layer.shortName}
                      </h3>
                      <p className="font-body text-base text-[#A9B3C6] leading-relaxed">
                        {layer.description}
                      </p>
                    </div>

                    {/* Coluna direita: serviços como linhas separadas por fios #D9D7D0 */}
                    <div className="lg:col-span-2 mt-10 lg:mt-0">
                      <ul>
                        {layer.services.map((service) => {
                          // Âncoras compatíveis com os links antigos: id direto,
                          // id com prefixo servico- e, no primeiro serviço da
                          // primeira camada, os dois ids do Diagnóstico Estratégico.
                          const anchorIds: string[] = [service.id, `servico-${service.id}`]
                          if (!firstServiceRendered) {
                            anchorIds.push(
                              'diagnostico-estrategico',
                              'servico-diagnostico-estrategico',
                            )
                          }
                          firstServiceRendered = true

                          return (
                            <li
                              key={service.id}
                              className="relative border-t border-b border-white/[0.12] -mt-px py-5 scroll-mt-28"
                            >
                              {anchorIds.map((id) => (
                                <span key={id} id={id} className="sr-only" aria-hidden="true" />
                              ))}

                              <h4 className="font-body text-lg font-semibold text-[#FFFFFF] leading-snug">
                                {service.name}
                              </h4>
                              <p className="font-body text-[15px] text-[#A9B3C6] leading-relaxed mt-1">
                                {service.headline}
                              </p>
                              <p className="font-body text-sm text-[#A9B3C6] leading-relaxed mt-2">
                                Entregáveis: {service.modulesList.join(', ')}
                              </p>
                              {subitemPorServico[service.id] && (
                                <div className="mt-4">
                                  <p className="font-body text-[15px] font-semibold text-[#FFFFFF] leading-snug">
                                    {subitemPorServico[service.id].title}
                                  </p>
                                  <p className="font-body text-[15px] text-[#A9B3C6] leading-relaxed mt-1">
                                    {subitemPorServico[service.id].text}
                                  </p>
                                </div>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
