import { useEffect, useRef } from 'react'

interface TurnstileWidgetProps {
  onVerify: (token: string) => void
}

export function TurnstileWidget({ onVerify }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY

  useEffect(() => {
    if (!siteKey) {
      return
    }

    let widgetId: string | undefined

    const render = () => {
      if ((window as any).turnstile && containerRef.current) {
        widgetId = (window as any).turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: 'light',
          callback: onVerify,
          'error-callback': () => onVerify(''),
          'expired-callback': () => onVerify(''),
        })
      }
    }

    if (!(window as any).turnstile) {
      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.onload = render
      document.head.appendChild(script)
    } else {
      setTimeout(render, 100)
    }

    return () => {
      if (widgetId !== undefined && (window as any).turnstile) {
        try {
          ;(window as any).turnstile.remove(widgetId)
        } catch (_e) {
          // Ignore if already removed
        }
      }
    }
  }, [onVerify, siteKey])

  // Se a chave não estiver configurada no frontend, não renderiza o widget nem mensagem de erro
  if (!siteKey) {
    return null
  }

  return (
    <div className="w-full max-w-full bg-white border border-[#D9D7D0] rounded-lg p-3 sm:p-4 min-h-[97px] flex items-center justify-center sm:justify-start overflow-hidden">
      <div
        ref={containerRef}
        className="flex justify-center sm:justify-start w-full max-w-full overflow-hidden"
      />
    </div>
  )
}
