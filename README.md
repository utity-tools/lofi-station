# 📻 Lofi Radio Station

Una app de radio lofi estilo TV retro construida con React + Vite + TypeScript + Tailwind CSS v4.

## Estructura de carpetas

```
lofi-station/
├── public/
│   ├── videos/
│   │   ├── station-1.mp4      ← Video de fondo "Tokyo Nights"
│   │   ├── station-2.mp4      ← Video de fondo "Rainy Café"
│   │   ├── station-3.mp4      ← Video de fondo "Space Lounge"
│   │   ├── station-4.mp4      ← Video de fondo "Forest Dreams"
│   │   └── station-5.mp4      ← Video de fondo "Neon City"
│   ├── audio/
│   │   ├── station-1.mp3      ← Audio "Tokyo Nights"
│   │   ├── station-2.mp3      ← Audio "Rainy Café"
│   │   ├── station-3.mp3      ← Audio "Space Lounge"
│   │   ├── station-4.mp3      ← Audio "Forest Dreams"
│   │   └── station-5.mp3      ← Audio "Neon City"
│   └── images/
│       └── station-N.jpg      ← Imágenes de portada (opcionales)
├── src/
│   ├── data/
│   │   └── stations.ts        ← Configuración de todas las estaciones
│   ├── components/
│   │   ├── Station.tsx        ← Pantalla TV + video/audio + controles
│   │   ├── CarouselNav.tsx    ← Botón de navegación (← o →)
│   │   └── StationInfo.tsx    ← Nombre, indicador EN VIVO, dots
│   ├── App.tsx                ← Layout principal + estado global
│   ├── main.tsx               ← Punto de entrada React
│   └── index.css              ← Tailwind v4 + animaciones CSS
├── index.html
├── vite.config.ts
└── package.json
```

## Instalación y desarrollo

```bash
npm install
npm run dev
```

## Añadir archivos de media

### Video de fondo
- Formato recomendado: **MP4 (H.264)**, resolución mínima 1280×720
- Nombra el archivo como `station-N.mp4` (donde N es el `id` de la estación)
- Colócalo en `/public/videos/`
- El video se reproduce en **loop y sin sonido** (el audio es independiente)

### Audio
- Formato recomendado: **MP3**, bitrate 128–320 kbps
- Nombra el archivo como `station-N.mp3`
- Colócalo en `/public/audio/`
- El usuario controla el volumen con el slider en la pantalla

## Añadir una nueva estación

1. Abre `src/data/stations.ts`
2. Agrega un nuevo objeto al array `stations`:

```typescript
{
  id: 6,
  name: 'Mi Nueva Estación',
  description: 'Descripción corta del vibe',
  videoSrc: '/videos/station-6.mp4',
  audioSrc: '/audio/station-6.mp3',
  coverImage: '/images/station-6.jpg',
  color: '#f43f5e',          // color de acento principal (hex)
  colorSecondary: '#be123c', // color secundario para gradientes
  emoji: '🎸',
  genre: 'Indie Lo-fi',
},
```

3. Coloca los archivos de media en las rutas correspondientes de `/public/`
4. ¡Listo! La estación aparece automáticamente en el carrusel.

## Atajos de teclado

| Tecla     | Acción              |
|-----------|---------------------|
| `←`       | Estación anterior   |
| `→`       | Siguiente estación  |
| `Espacio` | Play / Pause audio  |

## Tecnologías

- [React 19](https://react.dev/)
- [Vite 6](https://vitejs.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
