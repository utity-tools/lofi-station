// =====================================================
// DATOS DE LAS ESTACIONES LOFI
// =====================================================
// Para agregar una nueva estación:
//   1. Añade un objeto al array `stations` siguiendo la estructura Station
//   2. Coloca el archivo de video en /public/videos/station-N.mp4
//   3. Coloca el archivo de audio en /public/audio/station-N.mp3
//   4. (Opcional) Coloca una imagen de portada en /public/images/station-N.jpg
// =====================================================

export interface Station {
  id: number
  /** Nombre visible de la estación (ej: "Tokyo Nights") */
  name: string
  /** Descripción corta del mood o temática */
  description: string
  /** Ruta al video de fondo (en /public/videos/). Dejar vacío si no hay archivo aún */
  videoSrc: string
  /** Ruta al audio principal (en /public/audio/). Dejar vacío si no hay archivo aún */
  audioSrc: string
  /** Ruta a la imagen de portada (en /public/images/). Usada como fallback visual */
  coverImage: string
  /** Color de acento principal (hex) — define la paleta visual de la estación */
  color: string
  /** Color de acento secundario (hex) — usado en gradientes del placeholder */
  colorSecondary: string
  /** Emoji representativo de la estación */
  emoji: string
  /** Género/estilo de la música */
  genre: string
}

export const stations: Station[] = [
  {
    id: 1,
    name: 'Tokyo Nights',
    description: 'City lights & neon rain',
    videoSrc: '/videos/tokyo_night.mp4',
    audioSrc: '/audio/tokyo_night.mp3',
    coverImage: '/images/station-1.jpg',
    color: '#a855f7',        // violeta
    colorSecondary: '#06b6d4', // cyan
    emoji: '🏙️',
    genre: 'City Pop · Lo-fi',
  },
  {
    id: 2,
    name: 'Rainy Café',
    description: 'Jazz beans & warm coffee',
    videoSrc: '/videos/station-2.mp4',
    audioSrc: '/audio/station-2.mp3',
    coverImage: '/images/station-2.jpg',
    color: '#f59e0b',        // ámbar
    colorSecondary: '#92400e', // marrón oscuro
    emoji: '☕',
    genre: 'Jazz Lo-fi · Chillhop',
  },
  {
    id: 3,
    name: 'Space Lounge',
    description: 'Drifting through the cosmos',
    videoSrc: '/videos/station-3.mp4',
    audioSrc: '/audio/space-lounge.mp3',
    coverImage: '/images/station-3.jpg',
    color: '#3b82f6',        // azul
    colorSecondary: '#0d9488', // teal
    emoji: '🚀',
    genre: 'Ambient · Space Lo-fi',
  },
  {
    id: 4,
    name: 'Forest Dreams',
    description: 'Birdsong & morning mist',
    videoSrc: '/videos/station-4.mp4',
    audioSrc: '/audio/station-4.mp3',
    coverImage: '/images/station-4.jpg',
    color: '#22c55e',        // verde
    colorSecondary: '#15803d', // verde oscuro
    emoji: '🌿',
    genre: 'Nature Lo-fi · Acoustic',
  },
  {
    id: 7,
    name: 'Sanctum Bellum',
    description: 'Ancient halls & dark skies',
    videoSrc: '/videos/sanctum_bellum.mp4',
    audioSrc: '/audio/sanctum_bellum.mp3',
    coverImage: '/images/station-7.jpg',
    color: '#dc2626',        // rojo oscuro
    colorSecondary: '#7c2d12', // marrón rojizo
    emoji: '⚔️',
    genre: 'Dark Ambient · Cinematic Lo-fi',
  },
  {
    id: 6,
    name: 'Majestic Mind',
    description: 'Deep focus & clarity',
    videoSrc: '',
    audioSrc: '/audio/majestic_mind.mp3',
    coverImage: '/images/station-6.jpg',
    color: '#818cf8',        // índigo suave
    colorSecondary: '#c084fc', // violeta claro
    emoji: '🧘',
    genre: 'Deep Focus · Ambient Lo-fi',
  },
  {
    id: 5,
    name: 'Neon City',
    description: 'Synthwave after midnight',
    videoSrc: '/videos/station-5.mp4',
    audioSrc: '/audio/station-5.mp3',
    coverImage: '/images/station-5.jpg',
    color: '#ec4899',        // rosa
    colorSecondary: '#7c3aed', // violeta oscuro
    emoji: '🌃',
    genre: 'Synthwave · Lo-fi Beats',
  },
]
