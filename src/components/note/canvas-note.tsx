'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import { Undo2, Trash2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useNoteStore } from '@/stores/note-store'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type PenColor = '#000000' | '#1E40AF' | '#166534'
type PenThickness = 2 | 4 | 6

const PEN_COLORS: { color: PenColor; labelKey: 'penBlack' | 'penBlue' | 'penGreen' }[] = [
  { color: '#000000', labelKey: 'penBlack' },
  { color: '#1E40AF', labelKey: 'penBlue' },
  { color: '#166534', labelKey: 'penGreen' },
]

const PEN_THICKNESSES: { size: PenThickness; labelKey: 'penThin' | 'penMedium' | 'penThick' }[] = [
  { size: 2, labelKey: 'penThin' },
  { size: 4, labelKey: 'penMedium' },
  { size: 6, labelKey: 'penThick' },
]

// Canvas dimensions
const CANVAS_HEIGHT = 250

export function CanvasNote() {
  const t = useTranslations('note')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Drawing state (using refs to avoid re-renders during drawing)
  const isDrawingRef = useRef(false)
  const lastPointRef = useRef<{ x: number; y: number } | null>(null)
  const currentColorRef = useRef<PenColor>('#000000')
  const currentThicknessRef = useRef<PenThickness>(4)

  // History for undo
  const historyRef = useRef<ImageData[]>([])

  // Store
  const setCanvasDataUrl = useNoteStore((state) => state.setCanvasDataUrl)

  // UI state for selected color and thickness
  const [selectedColor, setSelectedColor] = useState<PenColor>('#000000')
  const [selectedThickness, setSelectedThickness] = useState<PenThickness>(4)
  const [canUndo, setCanUndo] = useState(false)

  // Draw background helper
  const drawBackground = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.fillStyle = '#fdf8f3'
    ctx.fillRect(0, 0, width, height)

    // Draw subtle lines
    ctx.strokeStyle = '#e5ddd4'
    ctx.lineWidth = 0.5
    const lineSpacing = 20
    for (let y = lineSpacing; y < height; y += lineSpacing) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
  }, [])

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const dpr = window.devicePixelRatio || 1
    const rect = container.getBoundingClientRect()
    const width = rect.width
    const height = CANVAS_HEIGHT

    // Set display size
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    // Set actual canvas size in memory (scaled for high DPI)
    canvas.width = width * dpr
    canvas.height = height * dpr

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Scale context to match DPI
    ctx.scale(dpr, dpr)

    // Draw initial background
    drawBackground(ctx, width, height)

    // Save initial state to history
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    historyRef.current = [imageData]
    setCanUndo(false)
  }, [drawBackground])

  // Get canvas coordinates from event
  const getCanvasCoords = useCallback(
    (e: MouseEvent | TouchEvent): { x: number; y: number } | null => {
      const canvas = canvasRef.current
      if (!canvas) return null

      const rect = canvas.getBoundingClientRect()
      let clientX: number, clientY: number

      if ('touches' in e) {
        if (e.touches.length === 0) return null
        clientX = e.touches[0].clientX
        clientY = e.touches[0].clientY
      } else {
        clientX = e.clientX
        clientY = e.clientY
      }

      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      }
    },
    []
  )

  // Save canvas state before starting a new stroke
  const saveToHistory = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    historyRef.current.push(imageData)

    // Limit history to 50 entries
    if (historyRef.current.length > 50) {
      historyRef.current.shift()
    }

    setCanUndo(historyRef.current.length > 1)
  }, [])

  // Export canvas to data URL (debounced)
  const exportTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const exportCanvas = useCallback(() => {
    if (exportTimeoutRef.current) {
      clearTimeout(exportTimeoutRef.current)
    }

    exportTimeoutRef.current = setTimeout(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      const dataUrl = canvas.toDataURL('image/png')
      setCanvasDataUrl(dataUrl)
    }, 200)
  }, [setCanvasDataUrl])

  // Draw line segment
  const drawLine = useCallback(
    (from: { x: number; y: number }, to: { x: number; y: number }) => {
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      if (!ctx) return

      const dpr = window.devicePixelRatio || 1

      ctx.save()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(dpr, dpr)

      ctx.beginPath()
      ctx.moveTo(from.x, from.y)
      ctx.lineTo(to.x, to.y)
      ctx.strokeStyle = currentColorRef.current
      ctx.lineWidth = currentThicknessRef.current
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.stroke()

      ctx.restore()
    },
    []
  )

  // Start drawing
  const handleStart = useCallback(
    (e: MouseEvent | TouchEvent) => {
      e.preventDefault()
      const coords = getCanvasCoords(e)
      if (!coords) return

      saveToHistory()
      isDrawingRef.current = true
      lastPointRef.current = coords

      // Draw a dot at the starting point
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      if (ctx) {
        const dpr = window.devicePixelRatio || 1
        ctx.save()
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.scale(dpr, dpr)

        ctx.beginPath()
        ctx.arc(coords.x, coords.y, currentThicknessRef.current / 2, 0, Math.PI * 2)
        ctx.fillStyle = currentColorRef.current
        ctx.fill()

        ctx.restore()
      }
    },
    [getCanvasCoords, saveToHistory]
  )

  // Continue drawing
  const handleMove = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!isDrawingRef.current) return
      e.preventDefault()

      const coords = getCanvasCoords(e)
      if (!coords || !lastPointRef.current) return

      drawLine(lastPointRef.current, coords)
      lastPointRef.current = coords
    },
    [getCanvasCoords, drawLine]
  )

  // Stop drawing
  const handleEnd = useCallback(() => {
    if (isDrawingRef.current) {
      isDrawingRef.current = false
      lastPointRef.current = null
      exportCanvas()
    }
  }, [exportCanvas])

  // Attach event listeners
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Mouse events
    const handleMouseDown = (e: MouseEvent) => handleStart(e)
    const handleMouseMove = (e: MouseEvent) => handleMove(e)
    const handleMouseUp = () => handleEnd()
    const handleMouseLeave = () => handleEnd()

    // Touch events
    const handleTouchStart = (e: TouchEvent) => handleStart(e)
    const handleTouchMove = (e: TouchEvent) => handleMove(e)
    const handleTouchEnd = () => handleEnd()

    canvas.addEventListener('mousedown', handleMouseDown)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseup', handleMouseUp)
    canvas.addEventListener('mouseleave', handleMouseLeave)
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false })
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false })
    canvas.addEventListener('touchend', handleTouchEnd)

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseup', handleMouseUp)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      canvas.removeEventListener('touchstart', handleTouchStart)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleStart, handleMove, handleEnd])

  // Undo last stroke
  const handleUndo = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || historyRef.current.length <= 1) return

    // Remove current state and restore previous
    historyRef.current.pop()
    const previousState = historyRef.current[historyRef.current.length - 1]

    if (previousState) {
      ctx.putImageData(previousState, 0, 0)
      exportCanvas()
    }

    setCanUndo(historyRef.current.length > 1)
  }, [exportCanvas])

  // Clear all
  const handleClear = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const container = containerRef.current
    if (!canvas || !ctx || !container) return

    const rect = container.getBoundingClientRect()
    const width = rect.width
    const height = CANVAS_HEIGHT
    const dpr = window.devicePixelRatio || 1

    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.scale(dpr, dpr)

    // Clear and redraw background
    drawBackground(ctx, width, height)

    ctx.restore()

    // Reset history
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    historyRef.current = [imageData]
    setCanUndo(false)

    // Clear store
    setCanvasDataUrl(null)
  }, [setCanvasDataUrl, drawBackground])

  // Set pen color
  const handleColorChange = useCallback((color: PenColor) => {
    currentColorRef.current = color
    setSelectedColor(color)
  }, [])

  // Set pen thickness
  const handleThicknessChange = useCallback((thickness: PenThickness) => {
    currentThicknessRef.current = thickness
    setSelectedThickness(thickness)
  }, [])

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Color selector */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">{t('colorLabel')}</span>
          <div className="flex gap-1">
            {PEN_COLORS.map(({ color, labelKey }) => (
              <button
                key={color}
                onClick={() => handleColorChange(color)}
                title={t(labelKey)}
                className={cn(
                  'w-7 h-7 rounded-full transition-all',
                  selectedColor === color
                    ? 'ring-2 ring-offset-2 ring-primary'
                    : 'hover:scale-110'
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Thickness selector */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">{t('sizeLabel')}</span>
          <div className="flex gap-1">
            {PEN_THICKNESSES.map(({ size, labelKey }) => (
              <button
                key={size}
                onClick={() => handleThicknessChange(size)}
                title={t(labelKey)}
                className={cn(
                  'w-8 h-8 rounded-lg border transition-all flex items-center justify-center',
                  selectedThickness === size
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                )}
              >
                <div
                  className="rounded-full bg-foreground"
                  style={{ width: size * 2, height: size * 2 }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1 ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleUndo}
            disabled={!canUndo}
          >
            <Undo2 className="h-4 w-4 mr-1" />
            {t('undo')}
          </Button>
          <Button variant="outline" size="sm" onClick={handleClear}>
            <Trash2 className="h-4 w-4 mr-1" />
            {t('clear')}
          </Button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className="relative border border-border rounded-lg overflow-hidden shadow-sm"
      >
        <canvas
          ref={canvasRef}
          className="w-full touch-none cursor-crosshair block"
        />
      </div>

      <p className="text-xs text-center text-muted-foreground">
        {t('drawInstructions')}
      </p>
    </div>
  )
}
