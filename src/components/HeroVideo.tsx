import { useRef, useState } from 'react'
import { useIsMobile } from '@/hooks/use-mobile'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const VIDEO_BASE = 'https://qzdsxtqskwrslsxodexc.supabase.co/storage/v1/object/public/site-media'

// Tratamento visual sóbrio aplicado à capa e ao vídeo (mesmo filtro nos dois).
const MEDIA_FILTER = 'saturate(0.55)'
// Velocidade de reprodução do vídeo do olho (60%).
const PLAYBACK_RATE = 0.6
// Camada azul-marinho (#0B1730) sobreposta ao vídeo e à capa.
const TINT_OVERLAY = 'rgba(11,23,48,0.35)'

type NetworkInformationLike = {
  saveData?: boolean
  effectiveType?: string
}

function isSlowConnection(): boolean {
  if (typeof navigator === 'undefined') return false
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection
  if (!conn) return false
  if (conn.saveData) return true
  const et = conn.effectiveType
  return et === 'slow-2g' || et === '2g' || et === '3g'
}

/**
 * Vídeo do olho no fundo do Hero.
 * - Desktop: olho-hero-1080 (webm preferencial, mp4 fallback); conexão lenta: 720.mp4
 * - Celular: olho-hero-mobile-9x16 (webm/mp4)
 * - prefers-reduced-motion: apenas a capa (sem reprodução)
 * - Inicia já no primeiro render (sem esperar window load): a capa aparece
 *   imediatamente e o vídeo começa a carregar/tocar o mais cedo possível.
 */
export function HeroVideo() {
  const isMobile = useIsMobile()
  const prefersReducedMotion = useReducedMotion()
  const [slow] = useState(() => isSlowConnection())
  const videoRef = useRef<HTMLVideoElement>(null)

  // Velocidade reduzida aplicada ao elemento (o navegador pode repor o valor ao trocar a fonte)
  const applyPlaybackRate = () => {
    if (videoRef.current) videoRef.current.playbackRate = PLAYBACK_RATE
  }

  const poster = isMobile
    ? `${VIDEO_BASE}/olho-hero-mobile-poster.jpg`
    : `${VIDEO_BASE}/olho-hero-poster.jpg`

  // Desktop: olho inteiro no terço direito; celular: centralizado um pouco acima
  // Ajuste 2026-11: sem escala extra e com o recipiente limitado a 100svh, o olho
  // aparece por completo dentro da primeira dobra (sem rolar a página).
  const objectPosition = isMobile ? 'center 35%' : '72% 45%'
  const objectFit = 'contain' as const

  return (
    <div
      className="absolute inset-x-0 top-0 h-full max-h-[100svh] z-0 pointer-events-none"
      aria-hidden="true"
    >
      {/* Preenchimento desfocado atrás do vídeo (evita bordas vazias no modo contain) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-2xl brightness-[0.85]"
        style={{
          backgroundImage: `url(${poster})`,
          transform: 'scale(1.1)',
        }}
      />
      {prefersReducedMotion ? (
        // Capa estática (prefers-reduced-motion)
        <div
          className="absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: `url(${poster})`,
            backgroundPosition: objectPosition,
            backgroundSize: 'contain',
            transformOrigin: 'center center',
            filter: MEDIA_FILTER,
          }}
        />
      ) : (
        <>
          {/* Capa filtrada atrás do vídeo: o atributo poster não recebe filtro CSS */}
          <div
            className="absolute inset-0 bg-no-repeat"
            aria-hidden="true"
            style={{
              backgroundImage: `url(${poster})`,
              backgroundPosition: objectPosition,
              backgroundSize: 'contain',
              filter: MEDIA_FILTER,
            }}
          />
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-contain"
            style={{
              objectPosition,
              objectFit,
              transformOrigin: 'center center',
              filter: MEDIA_FILTER,
            }}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={applyPlaybackRate}
            onPlay={applyPlaybackRate}
          >
            {!isMobile && !slow && (
              <source src={`${VIDEO_BASE}/olho-hero-1080.webm`} type="video/webm" />
            )}
            {!isMobile && !slow && (
              <source src={`${VIDEO_BASE}/olho-hero-1080.mp4`} type="video/mp4" />
            )}
            {isMobile && (
              <source src={`${VIDEO_BASE}/olho-hero-mobile-9x16.webm`} type="video/webm" />
            )}
            {isMobile && (
              <source src={`${VIDEO_BASE}/olho-hero-mobile-9x16.mp4`} type="video/mp4" />
            )}
            {!isMobile && slow && (
              <source src={`${VIDEO_BASE}/olho-hero-720.mp4`} type="video/mp4" />
            )}
          </video>
        </>
      )}

      {/* Camada azul-marinho sobre o vídeo/capa */}
      <div className="absolute inset-0" style={{ backgroundColor: TINT_OVERLAY }} />

      {/* Degradês de legibilidade sobre o vídeo */}
      {isMobile ? (
        // Celular: vertical — escuro no topo, transparente no meio, escuro na base
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,15,28,0.92) 0%, rgba(10,15,28,0) 50%, rgba(10,15,28,0.92) 100%)',
          }}
        />
      ) : (
        <>
          {/* Desktop: horizontal — escuro até 45% da largura, transparente a partir de 75% */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(10,15,28,0.94) 0%, rgba(10,15,28,0.94) 45%, rgba(10,15,28,0) 75%)',
            }}
          />
          {/* Desktop: vertical escuro nos 18% inferiores */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(10,15,28,0.92) 0%, rgba(10,15,28,0) 18%)',
            }}
          />
        </>
      )}
    </div>
  )
}
