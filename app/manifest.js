export default function manifest() {
  return {
    name: 'Maîtresse Sassou · SassouSchool',
    short_name: 'SassouSchool',
    description: "SassouSchool, l'école en ligne de Maîtresse Sassou",
    start_url: '/ecole',
    scope: '/',
    display: 'standalone',
    background_color: '#FFF8EE',
    theme_color: '#2F7D6D',
    lang: 'fr',
    icons: [
      { src: '/app-icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
      { src: '/app-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  };
}
