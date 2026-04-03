// =====================================================
// StationInfo — Nombre de la estación, indicador EN VIVO
// y género musical. Se muestra debajo del TV.
// =====================================================

import { Station } from '../data/stations'

interface StationInfoProps {
  station: Station
  currentIndex: number
  total: number
  isChanging: boolean
}

export default function StationInfo({
  station,
  currentIndex,
  total,
  isChanging,
}: StationInfoProps) {
  return (
    <div
      className="flex flex-col items-center gap-2 mt-6 select-none"
      // Reducir opacidad durante el cambio de canal
      style={{ opacity: isChanging ? 0.3 : 1, transition: 'opacity 0.15s ease' }}
    >
      {/* Nombre de la estación */}
      <h1
        className="text-2xl font-bold tracking-widest uppercase"
        style={{
          color: station.color,
          textShadow: `0 0 20px ${station.color}88, 0 0 40px ${station.color}44`,
          fontFamily: 'var(--font-mono)',
          transition: 'color 0.3s ease, text-shadow 0.3s ease',
        }}
      >
        {station.name}
      </h1>

      {/* Descripción y género */}
      <p className="text-sm text-neutral-400 tracking-wider">
        {station.description} · <span className="text-neutral-500">{station.genre}</span>
      </p>

      {/* Fila inferior: indicador EN VIVO + contador de estaciones */}
      <div className="flex items-center gap-6 mt-1">
        {/* Indicador EN VIVO */}
        <div className="flex items-center gap-2">
          {/* Punto pulsante */}
          <span
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: station.color,
              boxShadow: `0 0 6px ${station.color}`,
              animation: 'livePulse 1.4s ease-in-out infinite',
            }}
          />
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: station.color, fontFamily: 'var(--font-mono)' }}
          >
            En Vivo
          </span>
        </div>

        {/* Separador */}
        <span className="text-neutral-700">·</span>

        {/* Contador de estaciones (ej: "03 / 05") */}
        <span
          className="text-xs tracking-widest text-neutral-500"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      {/* Indicadores de posición (puntos) */}
      <div className="flex items-center gap-2 mt-2">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === currentIndex ? '20px' : '6px',
              height: '6px',
              backgroundColor:
                i === currentIndex ? station.color : '#333',
              boxShadow:
                i === currentIndex ? `0 0 8px ${station.color}88` : 'none',
            }}
          />
        ))}
      </div>
    </div>
  )
}
