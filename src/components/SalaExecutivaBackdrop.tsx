import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const VIDEO_BASE = 'https://qzdsxtqskwrslsxodexc.supabase.co/storage/v1/object/public/site-media'
const NAME = '07-sala-executiva'

// Tratamento sóbrio igual ao do hero: vídeo e capa dessaturados.
const MEDIA_FILTER = 'saturate(0.55)'
// Velocidade de reprodução do vídeo (60%).
const PLAYBACK_RATE = 0.6
// Camada azul-marinho (#0B1730) a 35% sobre o vídeo e a capa.
const TINT_OVERLAY = 'rgba(11,23,48,0.35)'
// Degradê radial centralizado para legibilidade do texto (mais escuro no centro, sala visível nas laterais).
const READABILITY_OVERLAY =
  'radial-gradient(ellipse at center, rgba(10,15,28,0.72) 0%, rgba(10,15,28,0.30) 70%)'

/**
 * Fundo de vídeo da chamada final ("Comece pelo Diagnóstico Estratégico").
 * - Sala executiva (07-sala-executiva), em laço, sem som, 100% de opacidade, object-fit cover.
 * - Capa filtrada sempre atrás do vídeo (o atributo poster não recebe filtro CSS).
 * - prefers-reduced-motion: apenas a capa, sem reprodução.
 * - O vídeo só começa a carregar quando a seção se aproxima da tela.
 * - Decorativo: aria-hidden; o conteúdo da seção fica acima (z-10).
 */
export function SalaExecutivaBackdrop() {
  const prefersReducedMotion = useReducedMotion()
  const [shouldLoad, setShouldLoad] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Velocidade reduzida aplicada ao elemento (o navegador pode repor o valor ao trocar a fonte)
  const applyPlaybackRate = () => {
    if (videoRef.current) videoRef.current.playbackRate = PLAYBACK_RATE
  }

  useEffect(() => {
    if (prefersReducedMotion || shouldLoad) return
    const el = containerRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          io.disconnect()
        }
      },
      { rootMargin: '1200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [prefersReducedMotion, shouldLoad])

  const poster = `${VIDEO_BASE}/videos/${NAME}-poster.jpg`
  const showVideo = !prefersReducedMotion && shouldLoad

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Capa filtrada: fica atrás do vídeo e é a única imagem com reduced-motion */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${poster})`,
          filter: MEDIA_FILTER,
        }}
      />

      {showVideo && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ filter: MEDIA_FILTER }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={applyPlaybackRate}
          onPlay={applyPlaybackRate}
        >
          <source src={`${VIDEO_BASE}/videos/${NAME}.webm`} type="video/webm" />
          <source src={`${VIDEO_BASE}/videos/${NAME}.mp4`} type="video/mp4" />
        </video>
      )}

      {/* Camada azul-marinho #0B1730 a 35% */}
      <div className="absolute inset-0" style={{ backgroundColor: TINT_OVERLAY }} />

      {/* Degradê radial para o texto centralizado */}
      <div className="absolute inset-0" style={{ backgroundImage: READABILITY_OVERLAY }} />
    </div>
  )
}
