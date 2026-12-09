import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

const VIDEO_BASE = 'https://qzdsxtqskwrslsxodexc.supabase.co/storage/v1/object/public/site-media'
const NAME = '11-sala-decisao'

// Tratamento sóbrio igual ao do hero: vídeo e capa dessaturados.
const MEDIA_FILTER = 'saturate(0.55)'
// Velocidade de reprodução do vídeo (60%).
const PLAYBACK_RATE = 0.6
// Opacidade de vídeo e capa sobre o fundo #0A0F1C da seção.
const MEDIA_OPACITY = 0.55
// Camada escura uniforme sobre o vídeo, para legibilidade do texto.
const DARK_OVERLAY = 'rgba(10,15,28,0.15)'

/**
 * Fundo de vídeo da chamada final ("Comece pelo Diagnóstico Estratégico").
 * - Sala de decisão (11-sala-decisao), só mp4, em laço, sem som, opacidade 0.55, object-fit cover.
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
          opacity: MEDIA_OPACITY,
        }}
      />

      {showVideo && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ filter: MEDIA_FILTER, opacity: MEDIA_OPACITY }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={applyPlaybackRate}
          onPlay={applyPlaybackRate}
        >
          <source src={`${VIDEO_BASE}/videos/${NAME}.mp4`} type="video/mp4" />
        </video>
      )}

      {/* Camada escura uniforme para o texto centralizado */}
      <div className="absolute inset-0" style={{ backgroundColor: DARK_OVERLAY }} />
    </div>
  )
}
