// =====================================================
// App — Componente raíz de la aplicación.
// Gestiona el estado global: estación activa, animaciones,
// reproducción y volumen. También captura teclas ←/→/Espacio.
// =====================================================

import { useCallback, useEffect, useState } from 'react'
import { stations } from './data/stations'
import Station from './components/Station'
import CarouselNav from './components/CarouselNav'
import StationInfo from './components/StationInfo'
import SpaceBackground from './components/SpaceBackground'

// Duración de cada fase de la animación de cambio de canal (ms)
const ENTER_DELAY   = 210  // momento en que se hace el swap de estación
const TOTAL_DURATION = 480 // tiempo total hasta limpiar la animación

export default function App() {
  // Índice de la estación activa
  const [currentIndex, setCurrentIndex] = useState(0)

  // Fase de animación: null = reposo, 'exit' = saliendo, 'enter' = entrando
  const [animPhase, setAnimPhase] = useState<'exit' | 'enter' | null>(null)

  // Estado del reproductor de audio
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume]       = useState(0.7)

  const station    = stations[currentIndex]!
  const isChanging = animPhase !== null

  // ── Lógica de navegación ───────────────────────────────────────────
  const changeStation = useCallback(
    (direction: 'prev' | 'next') => {
      if (isChanging) return

      // 1. Inicia fase de salida (colapso de pantalla)
      setAnimPhase('exit')

      // 2. En el punto medio → swap de estación + inicia entrada
      setTimeout(() => {
        setCurrentIndex((prev) =>
          direction === 'next'
            ? (prev + 1) % stations.length
            : (prev - 1 + stations.length) % stations.length
        )
        setAnimPhase('enter')
      }, ENTER_DELAY)

      // 3. Fin de animación → limpiar fase
      setTimeout(() => setAnimPhase(null), TOTAL_DURATION)
    },
    [isChanging]
  )

  const handlePrev = useCallback(() => changeStation('prev'), [changeStation])
  const handleNext = useCallback(() => changeStation('next'), [changeStation])

  // ── Atajos de teclado: ← → Espacio ───────────────────────────────
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Ignorar si el foco está en un input/slider
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowLeft')  handlePrev()
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === ' ')          setIsPlaying((p) => !p)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handlePrev, handleNext])

  // ── Gradiente de fondo que cambia con la estación ─────────────────
  const bgGradient = `
    radial-gradient(ellipse at 15% 85%, ${station.color}18 0%, transparent 55%),
    radial-gradient(ellipse at 85% 15%, ${station.colorSecondary}12 0%, transparent 55%),
    #080808
  `

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8 overflow-hidden"
      style={{ background: bgGradient, transition: 'background 1.2s ease' }}
    >
      {/* Fondo espacial animado */}
      <SpaceBackground />
      {/* ── Contenido sobre el fondo espacial ────────────────────── */}
      <div className="relative z-10 flex flex-col items-center w-full">

      {/* ── Header ──────────────────────────────────────────────────── */}
      <header className="mb-8 text-center">
        <div className="flex items-center gap-3 justify-center">
          <span className="text-xl select-none">📻</span>
          <span
            className="text-xs tracking-[0.4em] uppercase font-medium text-neutral-600"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Lofi Radio Station
          </span>
          <span className="text-xl select-none">📻</span>
        </div>
      </header>

      {/* ── Layout principal: [←] [TV] [→] ───────────────────────── */}
      <div
        className="flex items-center gap-3 w-full"
        style={{ maxWidth: 'min(72vw, 920px)' }}
      >
        {/* Flecha izquierda */}
        <CarouselNav
          direction="prev"
          onClick={handlePrev}
          disabled={isChanging}
          accentColor={station.color}
        />

        {/* Pantalla TV — ocupa el espacio restante */}
        <div className="flex-1 min-w-0">
          <Station
            station={station}
            animPhase={animPhase}
            isPlaying={isPlaying}
            volume={volume}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            onVolumeChange={setVolume}
            channelNumber={currentIndex + 1}
          />
        </div>

        {/* Flecha derecha */}
        <CarouselNav
          direction="next"
          onClick={handleNext}
          disabled={isChanging}
          accentColor={station.color}
        />
      </div>

      {/* ── Información de la estación ────────────────────────────── */}
      <StationInfo
        station={station}
        currentIndex={currentIndex}
        total={stations.length}
        isChanging={isChanging}
      />

      {/* ── Atajos de teclado ────────────────────────────────────── */}
      <footer className="mt-8">
        <p
          className="text-xs text-neutral-700 tracking-widest"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          ← → &nbsp; cambiar canal &nbsp;·&nbsp; espacio &nbsp; play/pause
        </p>
      </footer>
      </div>{/* fin z-10 */}
    </div>
  )
}
