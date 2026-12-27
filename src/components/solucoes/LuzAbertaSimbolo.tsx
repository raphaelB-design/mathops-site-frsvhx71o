// Identidade visual da Luz Aberta usada apenas no destaque e no card dela em /solucoes.
// Fundo petróleo #071B21, texto #E9EEF0, acento âmbar #F2A541, fonte Geist (fallback Inter).
export const LUZ_ABERTA_FONTE = 'font-[Geist,Inter,ui-sans-serif,system-ui,sans-serif]'

export function LuzAbertaSimbolo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" stroke="#E9EEF0" strokeWidth="1.25" />
      <line
        x1="12"
        y1="6.5"
        x2="12"
        y2="17.5"
        stroke="#F2A541"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
