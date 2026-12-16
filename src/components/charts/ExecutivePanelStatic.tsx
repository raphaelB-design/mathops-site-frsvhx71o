import { useId } from 'react'

// Painel ilustrativo com valores fixos (valores finais das animações anteriores).
// Sem contagem, sem oscilação, sem brilho. Dados fictícios.
const TREND = [78, 81, 80, 85, 84, 89, 91, 90, 94, 95, 97, 98]
const META = 95

const AREAS = [
  { label: 'Operações', value: 97 },
  { label: 'Finanças', value: 94 },
  { label: 'Comercial', value: 91 },
  { label: 'Logística', value: 88 },
]
const CAPACITY = 87
const CAPACITY_TARGET = 85
const GAUGE_R = 36
const GAUGE_C = 2 * Math.PI * GAUGE_R

const KPIS = [
  { label: 'Prazo', value: '96,4%', delta: '+4.2 p.p.' },
  { label: 'Custo', value: '98,1%', delta: '+2.8 p.p.' },
  { label: 'Qualidade', value: '99,3%', delta: '+1.5 p.p.' },
]

const SVG_WIDTH = 500
const SVG_HEIGHT = 160
const PADDING = { top: 12, right: 16, bottom: 26, left: 34 }
const Y_MIN = 70
const Y_MAX = 100
const Y_TICKS = [70, 80, 90, 100]

const innerWidth = SVG_WIDTH - PADDING.left - PADDING.right
const innerHeight = SVG_HEIGHT - PADDING.top - PADDING.bottom
const bottomY = PADDING.top + innerHeight

const getX = (index: number) => PADDING.left + (index / (TREND.length - 1)) * innerWidth
const getY = (val: number) => {
  const clamped = Math.max(Y_MIN, Math.min(Y_MAX, val))
  return PADDING.top + (1 - (clamped - Y_MIN) / (Y_MAX - Y_MIN)) * innerHeight
}

const points = TREND.map((valor, i) => ({
  x: getX(i),
  y: getY(valor),
  valor,
  month: `M${String(i + 1).padStart(2, '0')}`,
}))

// Curva suave (Catmull-Rom adaptada para cúbicas SVG)
function smoothPath(pts: { x: number; y: number }[]) {
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = i > 0 ? pts[i - 1] : pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = i < pts.length - 2 ? pts[i + 2] : p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
  }
  return d
}

const linePathD = smoothPath(points)
const areaPathD = `${linePathD} L ${points[points.length - 1].x.toFixed(2)} ${bottomY} L ${points[0].x.toFixed(2)} ${bottomY} Z`
const metaY = getY(META)
const lastPoint = points[points.length - 1]

export function ExecutivePanelStatic() {
  const gradientId = useId()

  return (
    <div
      role="region"
      aria-label="Painel executivo com KPIs de prazo, custo e qualidade e linha de tendência histórica de 12 meses"
      className="relative w-full bg-[#111827] border border-[#1E293B] p-6 md:p-8 overflow-hidden"
      style={{ borderRadius: '8px', boxShadow: '0 12px 32px rgba(15,20,32,0.12)' }}
    >
      {/* Cabeçalho */}
      <div className="flex items-center justify-between pb-4 border-b border-[#1E293B] mb-5 gap-4">
        <div>
          <span className="font-body text-[10px] uppercase tracking-wider text-[#94A3B8] block">
            Painel Executivo C-Level
          </span>
          <h4 className="font-display text-base font-semibold text-[#F5F4F0]">
            Performance Operacional Consolidada
          </h4>
        </div>
        <span className="font-body text-[9px] uppercase tracking-wider text-[#94A3B8] border border-[#1E293B] bg-[#0A0F1C]/60 rounded-sm px-2 py-1 shrink-0">
          Dados ilustrativos
        </span>
      </div>

      {/* KPIs fixos */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {KPIS.map((kpi) => (
          <div key={kpi.label} className="p-3 bg-[#0A0F1C]/60 border border-[#1E293B] rounded-sm">
            <span className="font-body text-[10px] uppercase tracking-wider text-[#94A3B8] block">
              {kpi.label}
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-[#F5F4F0] block">
              {kpi.value}
            </span>
            <span className="font-mono text-[9px] text-accent2 block mt-0.5">{kpi.delta}</span>
          </div>
        ))}
      </div>

      {/* Tendência de 12 meses */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="font-body text-[10px] uppercase tracking-wider text-[#94A3B8]">
            Evolução de Eficiência Global (12 meses)
          </span>
          <span className="font-body text-[10px] text-accent2 font-medium">
            Meta: <span className="font-mono">95%</span>
          </span>
        </div>

        <div className="h-44 md:h-52 w-full relative" aria-hidden="true">
          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            className="w-full h-full select-none overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3D63DD" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#3D63DD" stopOpacity={0} />
              </linearGradient>
            </defs>

            <g stroke="#1E293B" strokeWidth="1" strokeDasharray="3 3">
              {Y_TICKS.map((tick) => (
                <line
                  key={tick}
                  x1={PADDING.left}
                  y1={getY(tick)}
                  x2={SVG_WIDTH - PADDING.right}
                  y2={getY(tick)}
                />
              ))}
            </g>

            <g fill="#94A3B8" fontSize="10" fontFamily="monospace" textAnchor="end">
              {Y_TICKS.map((tick) => (
                <text key={tick} x={PADDING.left - 6} y={getY(tick) + 3.5}>
                  {tick}%
                </text>
              ))}
            </g>

            <line
              x1={PADDING.left}
              y1={metaY}
              x2={SVG_WIDTH - PADDING.right}
              y2={metaY}
              stroke="#2EB8A6"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.85"
            />

            <path d={areaPathD} fill={`url(#${gradientId})`} />
            <path
              d={linePathD}
              fill="none"
              stroke="#3D63DD"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <g fill="#94A3B8" fontSize="10" fontFamily="monospace" textAnchor="middle">
              {points.map((pt, idx) => (
                <text key={pt.month} x={pt.x} y={SVG_HEIGHT - 6}>
                  {idx % 2 === 0 || idx === points.length - 1 ? pt.month : ''}
                </text>
              ))}
            </g>

            {points.map((pt, idx) => {
              const isLast = idx === points.length - 1
              return (
                <circle
                  key={pt.month}
                  cx={pt.x}
                  cy={pt.y}
                  r={isLast ? 4 : 2.5}
                  fill={isLast ? '#2EB8A6' : '#3D63DD'}
                  stroke={isLast ? '#0A0F1C' : '#3D63DD'}
                  strokeWidth={isLast ? 1.5 : 1}
                />
              )
            })}
            <circle
              cx={lastPoint.x}
              cy={lastPoint.y}
              r="7"
              fill="none"
              stroke="#2EB8A6"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      {/* Gráficos secundários com valores fixos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
        <div className="p-4 bg-[#0A0F1C]/60 border border-[#1E293B] rounded-sm">
          <span className="font-body text-[10px] uppercase tracking-wider text-[#94A3B8] block mb-3">
            Aderência por Área (%)
          </span>
          <div className="flex flex-col gap-3">
            {AREAS.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-body text-[10px] text-[#94A3B8]">
                  <span>{item.label}</span>
                  <span className="font-mono text-[#F5F4F0]">{item.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#1E293B] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-[#0A0F1C]/60 border border-[#1E293B] rounded-sm flex flex-col">
          <span className="font-body text-[10px] uppercase tracking-wider text-[#94A3B8] block mb-3">
            Capacidade Utilizada
          </span>
          <div className="flex items-center gap-4">
            <div className="relative w-24 h-24 shrink-0" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r={GAUGE_R} fill="none" stroke="#1E293B" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r={GAUGE_R}
                  fill="none"
                  stroke="#2EB8A6"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={GAUGE_C}
                  strokeDashoffset={GAUGE_C * (1 - CAPACITY / 100)}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold text-[#F5F4F0]">
                {CAPACITY}%
              </span>
            </div>
            <div className="flex flex-col gap-1 font-body text-[10px] text-[#94A3B8]">
              <span>Utilização média da capacidade operacional</span>
              <span className="text-accent2">
                Meta: <span className="font-mono">{CAPACITY_TARGET}%</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
