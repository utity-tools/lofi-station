// =====================================================
// Station — Pantalla central tipo TV retro.
// Contiene:
//   - Marco del TV con antenas decorativas
//   - Video en loop (o placeholder animado si no hay archivo)
//   - Overlay de scanlines y viñeta estilo CRT
//   - Overlay de estático durante el cambio de canal
//   - Reproductor de audio separado con control de volumen
//   - Número de canal estilo TV antigua
// =====================================================

import { useEffect, useRef, useState } from 'react'
import { Station as StationType } from '../data/stations'

interface StationProps {
  station: StationType
  /** Fase de la animación: null = estático, 'exit' = salida, 'enter' = entrada */
  animPhase: 'exit' | 'enter' | null
  isPlaying: boolean
  volume: number
  onTogglePlay: () => void
  onVolumeChange: (v: number) => void
  channelNumber: number
}

export default function Station({
  station,
  animPhase,
  isPlaying,
  volume,
  onTogglePlay,
  onVolumeChange,
  channelNumber,
}: StationProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  // true si el archivo de video existe (se detecta al intentar cargar)
  const [videoAvailable, setVideoAvailable] = useState(false)
  // Muestra el número de canal brevemente al cambiar
  const [showChannel, setShowChannel] = useState(false)

  // ── Gestionar video al cambiar de estación ──────────────────────────
  useEffect(() => {
    setVideoAvailable(false) // reset hasta confirmar carga
    if (videoRef.current) {
      videoRef.current.load()
    }
  }, [station.videoSrc])

  // ── Sincronizar video con el estado play/pause ───────────────────────
  useEffect(() => {
    const video = videoRef.current
    if (!video || !videoAvailable) return
    if (isPlaying) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [isPlaying, videoAvailable])

  // ── Iniciar video en loop al estar disponible ────────────────────────
  const handleVideoCanPlay = () => {
    setVideoAvailable(true)
    // Arrancar reproducción si el estado ya es "playing"
    if (isPlaying && videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }

  // ── Gestionar audio: volumen y play/pause ───────────────────────────
  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    if (!audioRef.current || !station.audioSrc) return
    if (isPlaying) {
      audioRef.current.play().catch(() => {
        // El navegador bloqueó el autoplay — el usuario necesita interactuar primero
      })
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying, station.audioSrc])

  // ── Mostrar número de canal durante el cambio ───────────────────────
  useEffect(() => {
    if (animPhase === 'exit') {
      setShowChannel(true)
      const t = setTimeout(() => setShowChannel(false), 900)
      return () => clearTimeout(t)
    }
  }, [animPhase, channelNumber])

  // ── Clase CSS según la fase de animación ───────────────────────────
  const screenAnimClass =
    animPhase === 'exit' ? 'screen-exit' :
    animPhase === 'enter' ? 'screen-enter' : ''

  return (
    <div className="flex flex-col items-center w-full">
      {/* ================================================================
          MARCO EXTERIOR DEL TV
          ================================================================ */}
      <div
        className="relative w-full"
        style={{
          background: 'linear-gradient(160deg, #242424 0%, #141414 50%, #1c1c1c 100%)',
          borderRadius: '20px',
          padding: '20px 20px 28px 20px',
          boxShadow: `
            0 0 0 1px #2a2a2a,
            0 0 0 3px #0d0d0d,
            0 8px 40px rgba(0,0,0,0.9),
            0 2px 0 rgba(255,255,255,0.04) inset,
            0 -2px 0 rgba(0,0,0,0.5) inset
          `,
        }}
      >
        {/* ── Antenas decorativas ─────────────────────────────────── */}
        <div className="absolute -top-8 left-1/2 flex gap-16 -translate-x-1/2 pointer-events-none">
          {/* Antena izquierda */}
          <div
            className="w-0.5 h-8 rounded-full"
            style={{
              background: 'linear-gradient(to top, #444, #222)',
              transformOrigin: 'bottom center',
              transform: 'rotate(-20deg)',
            }}
          />
          {/* Antena derecha */}
          <div
            className="w-0.5 h-8 rounded-full"
            style={{
              background: 'linear-gradient(to top, #444, #222)',
              transformOrigin: 'bottom center',
              transform: 'rotate(20deg)',
            }}
          />
        </div>

        {/* ── Número de canal (estilo display LED) ────────────────── */}
        {showChannel && (
          <div
            className="absolute top-4 right-6 z-20 channel-num-flash"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.15em',
              color: station.color,
              textShadow: `0 0 8px ${station.color}`,
            }}
          >
            CH {String(channelNumber).padStart(2, '0')}
          </div>
        )}

        {/* ================================================================
            PANTALLA — Contenedor con aspecto 16:9
            ================================================================ */}
        <div
          className={`relative overflow-hidden w-full ${screenAnimClass}`}
          style={{
            aspectRatio: '16 / 9',
            borderRadius: '8px',
            backgroundColor: '#000',
            boxShadow: `
              inset 0 0 40px rgba(0,0,0,0.8),
              inset 0 0 0 1px rgba(255,255,255,0.04),
              0 0 30px ${station.color}22
            `,
          }}
        >
          {/* ── VIDEO (si está disponible) ──────────────────────── */}
          {station.videoSrc && (
            <video
              ref={videoRef}
              key={station.videoSrc}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ display: videoAvailable ? 'block' : 'none' }}
              loop
              muted
              playsInline
              onCanPlay={handleVideoCanPlay}
              onError={() => setVideoAvailable(false)}
            >
              <source src={station.videoSrc} type="video/mp4" />
            </video>
          )}

          {/* ── PLACEHOLDER animado (cuando no hay video) ────────── */}
          {!videoAvailable && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              style={{
                background: `linear-gradient(135deg, ${station.color}22, ${station.colorSecondary}33, ${station.color}11, ${station.colorSecondary}22)`,
                backgroundSize: '300% 300%',
                animation: 'placeholderShift 6s ease infinite',
              }}
            >
              {/* Emoji flotante */}
              <span
                className="text-6xl"
                style={{ animation: 'float 3s ease-in-out infinite' }}
              >
                {station.emoji}
              </span>

              {/* Nombre de la estación en el placeholder */}
              <div className="flex flex-col items-center gap-1">
                <span
                  className="text-sm font-semibold tracking-widest uppercase opacity-60"
                  style={{
                    color: station.color,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {station.name}
                </span>
                <span
                  className="text-xs tracking-wider opacity-40"
                  style={{ color: '#aaa', fontFamily: 'var(--font-mono)' }}
                >
                  Añade /public/videos/station-{station.id}.mp4
                </span>
              </div>

              {/* Líneas de fondo decorativas */}
              <div className="absolute inset-0 pointer-events-none opacity-10">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-full"
                    style={{
                      height: '1px',
                      top: `${12.5 * (i + 1)}%`,
                      background: `linear-gradient(to right, transparent, ${station.color}88, transparent)`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── Overlay de ESTÁTICO (solo durante el cambio de canal) */}
          {animPhase !== null && (
            <div
              className="absolute inset-0 z-10 static-overlay pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
                backgroundSize: '150px 150px',
                mixBlendMode: 'screen',
                opacity: 0.5,
              }}
            />
          )}

          {/* ── Overlay de SCANLINES CRT ──────────────────────────── */}
          <div className="absolute inset-0 scanlines z-20" />

          {/* ── Viñeta oscura en esquinas ────────────────────────── */}
          <div className="absolute inset-0 vignette z-20" />

          {/* ── Destello de pantalla (esquina superior izquierda) ── */}
          <div className="absolute inset-0 screen-glare z-20" />

          {/* ── CONTROLES en barra inferior de la pantalla ────────── */}
          <div
            className="absolute bottom-0 left-0 right-0 z-30 flex items-center gap-3 px-4 py-3"
            style={{
              background:
                'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 70%, transparent 100%)',
            }}
          >
            {/* Botón Play / Pause */}
            <button
              onClick={onTogglePlay}
              className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-transform hover:scale-110 active:scale-95"
              style={{
                backgroundColor: station.color + '33',
                border: `1px solid ${station.color}66`,
                color: station.color,
              }}
              aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
            >
              {isPlaying ? (
                // Icono pausa
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <rect x="2" y="1" width="3" height="10" rx="1" />
                  <rect x="7" y="1" width="3" height="10" rx="1" />
                </svg>
              ) : (
                // Icono play
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <polygon points="2,1 11,6 2,11" />
                </svg>
              )}
            </button>

            {/* Icono de volumen */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              {volume === 0 ? (
                // Silenciado
                <>
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </>
              ) : volume < 0.5 ? (
                // Volumen bajo
                <>
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </>
              ) : (
                // Volumen alto
                <>
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </>
              )}
            </svg>

            {/* Slider de volumen */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="volume-slider flex-1"
              style={{
                background: `linear-gradient(to right, ${station.color} ${volume * 100}%, rgba(255,255,255,0.15) ${volume * 100}%)`,
                accentColor: station.color,
              }}
              aria-label="Volumen"
            />

            {/* Valor del volumen en % */}
            <span
              className="text-xs shrink-0 w-8 text-right"
              style={{
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {Math.round(volume * 100)}
            </span>
          </div>
        </div>
        {/* fin pantalla */}

        {/* ── Botones decorativos debajo de la pantalla ─────────── */}
        <div className="flex items-center justify-between px-4 mt-4">
          {/* Grupo de botones izquierdo */}
          <div className="flex gap-2">
            {[station.color, '#333', '#333'].map((c, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: c,
                  boxShadow: i === 0 ? `0 0 6px ${c}88` : 'none',
                }}
              />
            ))}
          </div>

          {/* Marca del TV (decorativa) */}
          <span
            className="text-xs tracking-widest opacity-20 uppercase"
            style={{ fontFamily: 'var(--font-mono)', color: '#888' }}
          >
            LOFI·TV
          </span>

          {/* Knob de volumen decorativo (derecha) */}
          <div
            className="w-6 h-6 rounded-full"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #555, #1a1a1a)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)',
            }}
          />
        </div>
      </div>
      {/* fin marco TV */}

      {/* ── Elemento AUDIO (oculto — controlado por estado) ─────── */}
      {station.audioSrc && (
        <audio
          ref={audioRef}
          key={station.audioSrc}
          loop
          preload="metadata"
        >
          <source src={station.audioSrc} type="audio/mpeg" />
        </audio>
      )}
    </div>
  )
}
