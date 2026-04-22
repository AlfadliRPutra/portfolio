import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.credly.com' },
    ],
  },
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  vite: {
    ssr: {
      noExternal: [
        'three',
        '@react-three/fiber',
        '@react-three/drei',
        'detect-gpu',
        'zustand',
        'suspend-react',
        'its-fine',
        'scheduler',
        'meshline',
        'troika-three-text',
        'maath',
      ],
    },
    optimizeDeps: {
      include: ['detect-gpu', 'zustand'],
    },
  },
});
