// app/manifest.jsx   (or /pages/manifest.jsx if you’re on the Pages Router)

export default function manifest() {
  return {
    name: 'Sigal Distribution',
    short_name: 'Sigal',
    description: 'Wholesale & retail supplies from Sigal Distribution',
    start_url: '/',
    display: 'standalone',

    /* brand colours */
    background_color: '#ffffff',   // --white
    theme_color: '#e43131',        // --primary red

    icons: [
  {
    src: '/icon-192x192.png',
    sizes: '192x192',
    type: 'image/png',
  },
  {
    src: '/icon-512x512.png',
    sizes: '512x512',
    type: 'image/png',
  },
  {
    src: '/icon-192x192-maskable.png',
    sizes: '192x192',
    type: 'image/png',
    purpose: 'maskable',
  },
  {
    src: '/icon-512x512-maskable.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'maskable',
  },
],

  };
}
