// =====================================================
// CarouselNav — Un botón de navegación (←  o →) para
// cambiar entre estaciones. Se instancia dos veces en
// App.tsx: uno a cada lado del TV.
// =====================================================

interface CarouselNavProps {
  direction: 'prev' | 'next'
  onClick: () => void
  /** Deshabilita el botón mientras hay cambio de canal en curso */
  disabled: boolean
  accentColor: string
}

export default function CarouselNav({
  direction,
  onClick,
  disabled,
  accentColor,
}: CarouselNavProps) {
  const handleHoverEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return
    const btn = e.currentTarget
    btn.style.color = accentColor
    btn.style.textShadow = `0 0 20px ${accentColor}88`
    btn.style.transform = 'scale(1.15)'
    btn.style.borderColor = `${accentColor}66`
  }

  const handleHoverLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget
    btn.style.color = '#555'
    btn.style.textShadow = 'none'
    btn.style.transform = 'scale(1)'
    btn.style.borderColor = 'transparent'
  }

  const handlePress = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return
    e.currentTarget.style.transform = 'scale(0.9)'
  }

  const handleRelease = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = 'scale(1.15)'
  }

  // Puntos de la flecha SVG según dirección
  const points = direction === 'prev' ? '17,5 8,14 17,23' : '11,5 20,14 11,23'
  const label  = direction === 'prev' ? 'Estación anterior' : 'Siguiente estación'

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={handleHoverEnter}
      onMouseLeave={handleHoverLeave}
      onMouseDown={handlePress}
      onMouseUp={handleRelease}
      aria-label={label}
      className="flex items-center justify-center w-12 h-12 rounded-full shrink-0"
      style={{
        color: disabled ? '#333' : '#555',
        border: '1px solid transparent',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'color 0.2s ease, transform 0.15s ease, text-shadow 0.2s ease, border-color 0.2s ease',
        userSelect: 'none',
        backgroundColor: 'rgba(255,255,255,0.02)',
      }}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points={points} />
      </svg>
    </button>
  )
}
