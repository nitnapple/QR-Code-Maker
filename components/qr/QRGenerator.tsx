'use client'
import { useState, useCallback, useRef } from 'react'
import {
  Download, Copy, Share2, RefreshCw, ChevronDown, ChevronUp,
  AlertTriangle, CheckCircle, Zap, Lock, Upload, RotateCcw,
  Palette, Type, Image as ImageIcon, Frame,
} from 'lucide-react'
import type { QRType, QRStyleConfig, DotStyle, CornerSquareStyle, CornerDotStyle } from '@/types'
import { STYLE_PRESETS, FG_COLORS, BG_COLORS, DOT_STYLES, CTA_PRESETS } from '@/lib/constants'
import { buildQRContent, checkScanSafety, DEFAULT_STYLE } from '@/lib/qr-utils'
import QRTypeSelector from './QRTypeSelector'
import QRFieldInputs from './QRFieldInputs'
import QRPreview from './QRPreview'

type Tab = 'content' | 'style' | 'export'

const CORNER_SQUARE_STYLES: { value: CornerSquareStyle; label: string }[] = [
  { value: 'square',        label: 'Square' },
  { value: 'extra-rounded', label: 'Rounded' },
  { value: 'dot',           label: 'Dot' },
]

const CORNER_DOT_STYLES: { value: CornerDotStyle; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'dot',    label: 'Dot' },
]

export default function QRGenerator() {
  const [activeType, setActiveType] = useState<QRType>('URL')
  const [fields, setFields] = useState<Record<string, string>>({ url: 'https://example.com' })
  const [style, setStyle] = useState<QRStyleConfig>(DEFAULT_STYLE)
  const [isDynamic, setIsDynamic] = useState(false)
  const [activeTab, setActiveTab] = useState<Tab>('content')
  const [exportSize, setExportSize] = useState(512)
  const [copied, setCopied] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const [showFrameOptions, setShowFrameOptions] = useState(false)
  const [showGradient, setShowGradient] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)
  const qrContainerRef = useRef<HTMLDivElement>(null)

  const content = buildQRContent(activeType, fields)
  const safety = checkScanSafety(style, !!style.logo.url)

  const patchStyle = useCallback((patch: Partial<QRStyleConfig>) => {
    setStyle((s) => ({ ...s, ...patch }))
  }, [])

  const applyPreset = (id: string) => {
    const p = STYLE_PRESETS.find((x) => x.id === id)
    if (!p) return
    setStyle((s) => ({
      ...s,
      fgColor: p.fgColor,
      bgColor: p.bgColor,
      dotStyle: p.dotStyle,
      cornerSquareStyle: p.cornerSquareStyle,
      cornerDotStyle: p.cornerDotStyle,
      useGradient: p.useGradient ?? false,
      gradient: p.gradient
        ? { ...s.gradient, ...p.gradient }
        : s.gradient,
    }))
  }

  const handleDownload = () => {
    // Get the canvas inside the qr-code-styling container
    const canvas = qrContainerRef.current?.querySelector('canvas')
    if (!canvas) return
    const link = document.createElement('a')
    link.download = `qr-${activeType.toLowerCase()}-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png', 1.0)
    link.click()
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2000)
  }

  const handleDownloadSVG = () => {
    const svgEl = qrContainerRef.current?.querySelector('svg')
    if (!svgEl) return
    const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = `qr-${activeType.toLowerCase()}-${Date.now()}.svg`
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleCopy = async () => {
    const canvas = qrContainerRef.current?.querySelector('canvas')
    if (!canvas) return
    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    } catch {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    patchStyle({ logo: { ...style.logo, url } })
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'content', label: 'Content' },
    { id: 'style',   label: 'Style' },
    { id: 'export',  label: 'Export' },
  ]

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-5">

        {/* ─── LEFT: Controls ───────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Tabs */}
          <div className="flex bg-white rounded-xl border border-gray-100 p-1 mb-4 gap-1 shadow-soft">
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                  activeTab === id
                    ? 'bg-brand-600 text-white shadow-brand'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Tab: Content ── */}
          {activeTab === 'content' && (
            <div className="space-y-3 animate-fade-in">
              <QRTypeSelector
                active={activeType}
                onChange={(t) => { setActiveType(t); setFields({}) }}
              />

              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
                <QRFieldInputs type={activeType} fields={fields} onChange={setFields} />

                {/* Dynamic toggle */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mt-4 border border-gray-100">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Zap size={14} className="text-brand-600" />
                      <span className="text-sm font-medium text-gray-800">Dynamic QR</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-brand-50 text-brand-700 rounded-full font-medium border border-brand-100">PRO</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">Edit the destination after printing</p>
                  </div>
                  <button
                    onClick={() => setIsDynamic(!isDynamic)}
                    className={`relative w-10 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${isDynamic ? 'bg-brand-600' : 'bg-gray-200'}`}
                    role="switch"
                    aria-checked={isDynamic}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${isDynamic ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
                {isDynamic && (
                  <div className="mt-3 p-3 bg-brand-50 border border-brand-100 rounded-xl flex items-start gap-2">
                    <Lock size={13} className="text-brand-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-brand-700 leading-relaxed">
                      Dynamic QR codes require a <strong>Pro plan</strong>. Upgrade to edit destinations anytime.{' '}
                      <a href="/pricing" className="underline font-medium">See plans →</a>
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveTab('style')}
                className="w-full btn-secondary justify-center gap-2 py-3"
              >
                <Palette size={15} />
                Customize style →
              </button>
            </div>
          )}

          {/* ── Tab: Style ── */}
          {activeTab === 'style' && (
            <div className="space-y-3 animate-fade-in">

              {/* Presets */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
                <p className="label-base mb-3">Style presets</p>
                <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                  {STYLE_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => applyPreset(p.id)}
                      title={p.name}
                      className="flex-shrink-0 flex flex-col items-center gap-1.5 focus:outline-none group"
                    >
                      <div
                        className="w-14 h-14 rounded-xl border-2 transition-all group-hover:scale-105 flex items-center justify-center text-xl"
                        style={{
                          background: p.bgColor,
                          borderColor: '#E5E7EB',
                        }}
                      >
                        <span style={{ color: p.fgColor }}>{p.emoji}</span>
                      </div>
                      <span className="text-[10px] text-gray-500 font-medium">{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Palette size={14} className="text-gray-500" />
                  <p className="label-base mb-0">Colors</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-2 font-medium">Foreground</p>
                    <div className="flex gap-1.5 flex-wrap mb-2">
                      {FG_COLORS.map((c) => (
                        <button
                          key={c.value}
                          title={c.label}
                          onClick={() => patchStyle({ fgColor: c.value })}
                          className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${style.fgColor === c.value ? 'border-brand-500 scale-110' : 'border-transparent'}`}
                          style={{ background: c.value }}
                        />
                      ))}
                    </div>
                    <input
                      type="color"
                      value={style.fgColor}
                      onChange={(e) => patchStyle({ fgColor: e.target.value })}
                      className="w-full h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-2 font-medium">Background</p>
                    <div className="flex gap-1.5 flex-wrap mb-2">
                      {BG_COLORS.map((c) => (
                        <button
                          key={c.value}
                          title={c.label}
                          onClick={() => patchStyle({ bgColor: c.value })}
                          className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${style.bgColor === c.value ? 'border-brand-500 scale-110' : 'border-gray-200'}`}
                          style={{ background: c.value }}
                        />
                      ))}
                    </div>
                    <input
                      type="color"
                      value={style.bgColor}
                      onChange={(e) => patchStyle({ bgColor: e.target.value })}
                      className="w-full h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5"
                    />
                  </div>
                </div>

                {/* Gradient toggle */}
                <button
                  onClick={() => setShowGradient(!showGradient)}
                  className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-600 transition-colors font-medium"
                >
                  {showGradient ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  Gradient colors
                </button>

                {showGradient && (
                  <div className="mt-3 pt-3 border-t border-gray-100 space-y-3 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-700">Enable gradient</span>
                      <button
                        onClick={() => patchStyle({ useGradient: !style.useGradient })}
                        className={`relative w-9 h-5 rounded-full transition-colors ${style.useGradient ? 'bg-brand-600' : 'bg-gray-200'}`}
                        role="switch"
                        aria-checked={style.useGradient}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${style.useGradient ? 'translate-x-4' : 'translate-x-0'}`} />
                      </button>
                    </div>
                    {style.useGradient && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">Color 1</label>
                          <input
                            type="color"
                            value={style.gradient.colorStops[0]?.color || '#4F46E5'}
                            onChange={(e) => patchStyle({
                              gradient: {
                                ...style.gradient,
                                colorStops: [
                                  { offset: 0, color: e.target.value },
                                  style.gradient.colorStops[1] || { offset: 1, color: '#0EA5E9' },
                                ],
                              },
                            })}
                            className="w-full h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">Color 2</label>
                          <input
                            type="color"
                            value={style.gradient.colorStops[1]?.color || '#0EA5E9'}
                            onChange={(e) => patchStyle({
                              gradient: {
                                ...style.gradient,
                                colorStops: [
                                  style.gradient.colorStops[0] || { offset: 0, color: '#4F46E5' },
                                  { offset: 1, color: e.target.value },
                                ],
                              },
                            })}
                            className="w-full h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5 mt-1"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="text-[10px] text-gray-400 uppercase tracking-wide font-medium block mb-1">Rotation: {style.gradient.rotation}°</label>
                          <input
                            type="range" min={0} max={360} step={15}
                            value={style.gradient.rotation}
                            onChange={(e) => patchStyle({ gradient: { ...style.gradient, rotation: Number(e.target.value) } })}
                            className="w-full accent-brand-600"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Dot / Module Style */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
                <p className="label-base mb-3">Dot style</p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {DOT_STYLES.map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => patchStyle({ dotStyle: value as DotStyle })}
                      className={`py-2.5 rounded-xl border text-xs font-medium transition-all ${
                        style.dotStyle === value
                          ? 'bg-brand-600 border-brand-600 text-white shadow-sm'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-brand-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <p className="label-base mb-2">Corner style</p>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {CORNER_SQUARE_STYLES.map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => patchStyle({ cornerSquareStyle: value })}
                      className={`py-2 rounded-xl border text-xs font-medium transition-all ${
                        style.cornerSquareStyle === value
                          ? 'bg-brand-600 border-brand-600 text-white'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-brand-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CORNER_DOT_STYLES.map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => patchStyle({ cornerDotStyle: value })}
                      className={`py-2 rounded-xl border text-xs font-medium transition-all ${
                        style.cornerDotStyle === value
                          ? 'bg-brand-600 border-brand-600 text-white'
                          : 'bg-white border-gray-200 text-gray-600 hover:border-brand-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logo */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
                <div className="flex items-center gap-2 mb-3">
                  <ImageIcon size={14} className="text-gray-500" />
                  <p className="label-base mb-0">Logo</p>
                </div>

                {style.logo.url ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={style.logo.url} alt="Logo" className="w-10 h-10 object-contain rounded" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-700">Logo uploaded</p>
                        <p className="text-xs text-gray-400">Use H error correction for best results</p>
                      </div>
                      <button
                        onClick={() => patchStyle({ logo: { ...style.logo, url: null } })}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove logo"
                      >
                        ✕
                      </button>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-500 font-medium">Logo size: {Math.round(style.logo.size * 100)}%</label>
                      </div>
                      <input
                        type="range" min={15} max={45} step={1}
                        value={Math.round(style.logo.size * 100)}
                        onChange={(e) => patchStyle({ logo: { ...style.logo, size: Number(e.target.value) / 100 } })}
                        className="w-full accent-brand-600"
                      />
                      <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                        <span>15%</span><span>Recommended: 25–35%</span><span>45%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 font-medium">Hide dots behind logo</span>
                      <button
                        onClick={() => patchStyle({ logo: { ...style.logo, hideBackgroundDots: !style.logo.hideBackgroundDots } })}
                        className={`relative w-9 h-5 rounded-full transition-colors ${style.logo.hideBackgroundDots ? 'bg-brand-600' : 'bg-gray-200'}`}
                        role="switch"
                      >
                        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${style.logo.hideBackgroundDots ? 'translate-x-4' : 'translate-x-0'}`} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="block cursor-pointer">
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-5 text-center hover:border-brand-300 hover:bg-brand-50/30 transition-all">
                      <Upload size={20} className="text-gray-400 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-600">Upload your logo</p>
                      <p className="text-xs text-gray-400 mt-1">PNG, SVG, or JPG — transparent background recommended</p>
                    </div>
                    <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                  </label>
                )}
              </div>

              {/* Frame / CTA */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
                <button
                  onClick={() => setShowFrameOptions(!showFrameOptions)}
                  className="flex items-center justify-between w-full"
                >
                  <div className="flex items-center gap-2">
                    <Frame size={14} className="text-gray-500" />
                    <p className="label-base mb-0">Frame &amp; call-to-action</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        patchStyle({ frame: { ...style.frame, enabled: !style.frame.enabled } })
                      }}
                      className={`relative w-9 h-5 rounded-full transition-colors ${style.frame.enabled ? 'bg-brand-600' : 'bg-gray-200'}`}
                      role="switch"
                      aria-checked={style.frame.enabled}
                    >
                      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${style.frame.enabled ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                    {showFrameOptions ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
                  </div>
                </button>

                {(showFrameOptions || style.frame.enabled) && (
                  <div className="mt-4 space-y-3 animate-fade-in">
                    <div>
                      <label className="label-base">CTA text</label>
                      <input
                        type="text"
                        value={style.frame.text}
                        onChange={(e) => patchStyle({ frame: { ...style.frame, text: e.target.value } })}
                        placeholder="Scan Me"
                        className="input-base mb-2"
                        maxLength={30}
                      />
                      <div className="flex gap-1.5 flex-wrap">
                        {CTA_PRESETS.slice(0, 6).map((t) => (
                          <button
                            key={t}
                            onClick={() => patchStyle({ frame: { ...style.frame, text: t } })}
                            className="px-2.5 py-1 text-xs bg-gray-50 border border-gray-200 rounded-full text-gray-600 hover:border-brand-300 hover:text-brand-600 transition-all"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="label-base">Text color</label>
                        <input
                          type="color"
                          value={style.frame.textColor}
                          onChange={(e) => patchStyle({ frame: { ...style.frame, textColor: e.target.value } })}
                          className="w-full h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5"
                        />
                      </div>
                      <div>
                        <label className="label-base">Frame color</label>
                        <input
                          type="color"
                          value={style.frame.frameColor}
                          onChange={(e) => patchStyle({ frame: { ...style.frame, frameColor: e.target.value } })}
                          className="w-full h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Advanced */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors w-full"
                >
                  {showAdvanced ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  Advanced options
                </button>

                {showAdvanced && (
                  <div className="mt-4 space-y-4 animate-fade-in">
                    <div>
                      <p className="label-base">Error correction level</p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {(['L', 'M', 'Q', 'H'] as const).map((l) => (
                          <button
                            key={l}
                            onClick={() => patchStyle({ errorLevel: l })}
                            className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                              style.errorLevel === l
                                ? 'bg-brand-600 text-white border-brand-600'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-brand-300'
                            }`}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-gray-400 mt-1.5">Use <strong>H</strong> (30%) when adding a logo</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-500 font-medium">Quiet zone margin: {style.margin}</label>
                      </div>
                      <input
                        type="range" min={0} max={8} step={1}
                        value={style.margin}
                        onChange={(e) => patchStyle({ margin: Number(e.target.value) })}
                        className="w-full accent-brand-600"
                      />
                    </div>
                    <button
                      onClick={() => setStyle(DEFAULT_STYLE)}
                      className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <RotateCcw size={12} />
                      Reset all styles to default
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Tab: Export ── */}
          {activeTab === 'export' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4 space-y-4 animate-fade-in">
              <div className="grid grid-cols-2 gap-2">
                <button onClick={handleDownload} className="btn-primary justify-center py-3 gap-2">
                  <Download size={15} /> PNG
                </button>
                <button onClick={handleDownloadSVG} className="btn-secondary justify-center py-3 gap-2">
                  <Download size={15} /> SVG
                </button>
                <button onClick={handleCopy} className="btn-secondary justify-center py-3 gap-2">
                  <Copy size={15} />
                  {copied ? 'Copied!' : 'Copy image'}
                </button>
                <button className="btn-secondary justify-center py-3 gap-2">
                  <Share2 size={15} /> Share
                </button>
              </div>

              {downloaded && (
                <div className="flex items-center gap-2 p-3 bg-emerald-50 text-emerald-700 text-sm rounded-xl border border-emerald-200 animate-fade-in">
                  <CheckCircle size={14} /> QR code downloaded!
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="label-base mb-0">Export size</p>
                  <span className="text-xs text-gray-500 font-medium">{exportSize} × {exportSize}px</span>
                </div>
                <input
                  type="range" min={256} max={2048} step={256}
                  value={exportSize}
                  onChange={(e) => setExportSize(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>256px</span><span>Web</span><span>Print</span><span>2048px</span>
                </div>
              </div>

              <div className="p-3 bg-brand-50 border border-brand-100 rounded-xl">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Lock size={12} className="text-brand-600" />
                  <span className="text-xs font-semibold text-brand-700">Pro export formats</span>
                </div>
                <p className="text-xs text-brand-600 mb-2">PDF, transparent PNG, print-ready up to 4000px, batch ZIP export.</p>
                <a href="/pricing" className="text-xs font-medium text-brand-700 hover:text-brand-800 underline">Upgrade to Pro →</a>
              </div>
            </div>
          )}
        </div>

        {/* ─── RIGHT: Preview ───────────────────────────── */}
        <div className="lg:w-[300px] lg:flex-shrink-0">
          <div className="sticky top-6 space-y-3">

            {/* QR Preview card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-5 flex flex-col items-center gap-4">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider self-start">Live Preview</p>

              {/* Frame wrapper */}
              {style.frame.enabled ? (
                <div
                  className="flex flex-col items-center rounded-2xl overflow-hidden"
                  style={{ border: `2px solid ${style.frame.frameColor}`, background: style.bgColor }}
                >
                  <div className="p-3" ref={qrContainerRef}>
                    <QRPreview
                      data={content}
                      style={style}
                      size={232}
                      onReady={() => setPreviewReady(true)}
                    />
                  </div>
                  <div
                    className="w-full py-2 text-center font-semibold"
                    style={{
                      background: style.frame.frameColor,
                      color: style.frame.textColor,
                      fontSize: style.frame.fontSize,
                    }}
                  >
                    {style.frame.text || 'Scan Me'}
                  </div>
                </div>
              ) : (
                <div
                  className="rounded-xl overflow-hidden"
                  style={{ background: style.bgColor, padding: 8 }}
                  ref={qrContainerRef}
                >
                  <QRPreview
                    data={content}
                    style={style}
                    size={244}
                    onReady={() => setPreviewReady(true)}
                  />
                </div>
              )}

              {/* Scan safety */}
              <div className={`w-full flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-xl border ${
                safety.issues.some((i) => i.level === 'error')
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : safety.issues.some((i) => i.level === 'warning')
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}>
                {safety.issues.some((i) => i.level === 'error') ? (
                  <AlertTriangle size={13} />
                ) : safety.issues.some((i) => i.level === 'warning') ? (
                  <AlertTriangle size={13} />
                ) : (
                  <CheckCircle size={13} />
                )}
                <span>
                  {safety.issues.length === 0
                    ? 'Scannable and ready'
                    : safety.issues[0].message}
                </span>
              </div>
            </div>

            {/* Quick download */}
            <button
              onClick={handleDownload}
              className="w-full btn-primary justify-center gap-2 py-3.5 text-base"
            >
              <Download size={17} />
              Download QR code
            </button>

            {/* Analytics teaser */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-gray-700">Scan Analytics</p>
                <span className="text-[10px] px-1.5 py-0.5 bg-brand-50 text-brand-700 rounded-full font-medium border border-brand-100">PRO</span>
              </div>
              {/* Blurred preview rows */}
              <div className="space-y-2 blur-sm pointer-events-none select-none" aria-hidden="true">
                {[['Total scans', '1,284'], ['Unique', '961'], ['Top state', 'California']].map(([l, v]) => (
                  <div key={l} className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{l}</span>
                    <span className="text-xs font-semibold text-gray-700">{v}</span>
                  </div>
                ))}
                <div className="flex gap-1 mt-2">
                  {[40, 55, 35, 70, 60, 85, 65].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm bg-brand-200" style={{ height: h * 0.4 }} />
                  ))}
                </div>
              </div>
              <a href="/pricing" className="block mt-3 text-center text-xs text-brand-600 font-medium hover:text-brand-700 underline">
                Unlock analytics →
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
