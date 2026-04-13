'use client'
import { useEffect, useRef, useState } from 'react'
import type { QRStyleConfig } from '@/types'

interface Props {
  data: string
  style: QRStyleConfig
  size?: number
  onReady?: () => void
}

export default function QRPreview({ data, style, size = 260, onReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const qrRef = useRef<unknown>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!containerRef.current || !data) return

    const buildOptions = () => {
      const dotsGradient = style.useGradient && style.gradient.colorStops?.length >= 2
        ? {
            type: style.gradient.type as 'linear' | 'radial',
            rotation: (style.gradient.rotation * Math.PI) / 180,
            colorStops: style.gradient.colorStops,
          }
        : undefined

      return {
        width: size,
        height: size,
        data: data || 'https://qr-maker.dev',
        margin: style.margin,
        qrOptions: {
          errorCorrectionLevel: style.errorLevel,
        },
        dotsOptions: {
          type: style.dotStyle,
          ...(dotsGradient ? { gradient: dotsGradient } : { color: style.fgColor }),
        },
        cornersSquareOptions: {
          type: style.cornerSquareStyle,
          color: style.fgColor,
        },
        cornersDotOptions: {
          type: style.cornerDotStyle,
          color: style.fgColor,
        },
        backgroundOptions: {
          color: style.bgColor,
        },
        ...(style.logo.url
          ? {
              image: style.logo.url,
              imageOptions: {
                crossOrigin: 'anonymous',
                margin: style.logo.margin,
                imageSize: style.logo.size,
                hideBackgroundDots: style.logo.hideBackgroundDots,
              },
            }
          : {}),
      }
    }

    let cancelled = false

    import('qr-code-styling').then((mod) => {
      if (cancelled || !containerRef.current) return
      const QRCodeStyling = mod.default

      if (!qrRef.current) {
        const instance = new QRCodeStyling(buildOptions())
        qrRef.current = instance
        containerRef.current.innerHTML = ''
        instance.append(containerRef.current)
        setReady(true)
        onReady?.()
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(qrRef.current as any).update(buildOptions())
        setReady(true)
        onReady?.()
      }
    })

    return () => {
      cancelled = true
    }
  }, [data, style, size, onReady])

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="transition-opacity duration-200"
        style={{ opacity: ready ? 1 : 0.5 }}
      />
      {!ready && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-gray-50 rounded-lg"
          style={{ width: size, height: size }}
        >
          <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}
