// =====================================================
// SpaceBackground — Fondo animado de universo/espacio.
// Genera capas de estrellas con parpadeo y deriva lenta,
// más nebulosas con gradientes animados.
// =====================================================

import { useMemo } from 'react'

interface Star {
  x: number       // posición X en %
  y: number       // posición Y en %
  size: number    // tamaño en px
  opacity: number
  twinkleDuration: number  // duración del parpadeo (s)
  twinkleDelay: number     // delay del parpadeo (s)
  driftDuration: number    // duración de la deriva (s)
  driftDelay: number
}

// Genera N estrellas con propiedades aleatorias
function generateStars(count: number, minSize: number, maxSize: number): Star[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * (maxSize - minSize) + minSize,
    opacity: Math.random() * 0.6 + 0.2,
    twinkleDuration: Math.random() * 3 + 2,
    twinkleDelay: Math.random() * 6,
    driftDuration: Math.random() * 60 + 40,
    driftDelay: -(Math.random() * 60), // arrancar en punto aleatorio del ciclo
  }))
}

export default function SpaceBackground() {
  // Tres capas: pequeñas (muchas), medianas, grandes (pocas)
  const smallStars  = useMemo(() => generateStars(180, 0.5, 1.2), [])
  const mediumStars = useMemo(() => generateStars(60, 1.2, 2.2), [])
  const largeStars  = useMemo(() => generateStars(20, 2.2, 3.5), [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>

      {/* ── Fondo base: degradado espacial ───────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, #0d0821 0%, transparent 60%),
            radial-gradient(ellipse at 0% 100%, #050d1a 0%, transparent 50%),
            radial-gradient(ellipse at 100% 80%, #0a0515 0%, transparent 50%),
            #04030a
          `,
        }}
      />

      {/* ── Nebulosa 1 — azul/violeta, deriva lenta ──────────────── */}
      <div
        className="absolute"
        style={{
          width: '70vw',
          height: '70vw',
          top: '-20vw',
          left: '-15vw',
          background: 'radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, rgba(139,92,246,0.04) 40%, transparent 70%)',
          animation: 'nebulaDrift1 80s ease-in-out infinite alternate',
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />

      {/* ── Nebulosa 2 — rosa/índigo, movimiento opuesto ─────────── */}
      <div
        className="absolute"
        style={{
          width: '60vw',
          height: '60vw',
          bottom: '-10vw',
          right: '-10vw',
          background: 'radial-gradient(ellipse, rgba(236,72,153,0.05) 0%, rgba(99,102,241,0.04) 50%, transparent 70%)',
          animation: 'nebulaDrift2 100s ease-in-out infinite alternate',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }}
      />

      {/* ── Nebulosa 3 — teal sutil, centro ──────────────────────── */}
      <div
        className="absolute"
        style={{
          width: '50vw',
          height: '40vw',
          top: '30%',
          left: '25%',
          background: 'radial-gradient(ellipse, rgba(20,184,166,0.04) 0%, transparent 70%)',
          animation: 'nebulaDrift3 120s ease-in-out infinite alternate',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />

      {/* ── Capa de estrellas pequeñas ────────────────────────────── */}
      <div className="absolute inset-0" style={{ animation: 'starLayerDrift 90s linear infinite' }}>
        {smallStars.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: '#fff',
              opacity: s.opacity,
              animation: `twinkle ${s.twinkleDuration}s ease-in-out ${s.twinkleDelay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* ── Capa de estrellas medianas ────────────────────────────── */}
      <div className="absolute inset-0" style={{ animation: 'starLayerDrift 130s linear infinite reverse' }}>
        {mediumStars.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: i % 4 === 0 ? '#c4b5fd' : i % 5 === 0 ? '#93c5fd' : '#fff',
              opacity: s.opacity,
              boxShadow: `0 0 ${s.size * 2}px rgba(255,255,255,0.4)`,
              animation: `twinkle ${s.twinkleDuration}s ease-in-out ${s.twinkleDelay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* ── Capa de estrellas grandes (con halo) ─────────────────── */}
      <div className="absolute inset-0" style={{ animation: 'starLayerDrift 60s linear infinite' }}>
        {largeStars.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: i % 3 === 0 ? '#fde68a' : i % 3 === 1 ? '#a5f3fc' : '#fff',
              opacity: s.opacity,
              boxShadow: `0 0 ${s.size * 3}px rgba(255,255,255,0.6), 0 0 ${s.size * 6}px rgba(255,255,255,0.2)`,
              animation: `twinkleBright ${s.twinkleDuration}s ease-in-out ${s.twinkleDelay}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
