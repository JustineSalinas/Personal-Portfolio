import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Adrian Salinas | Forward Deployed AI Engineer',
    short_name: 'Adrian Salinas',
    description: 'Portfolio of Adrian Salinas: projects, hackathons, and experience.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fcfcfb',
    theme_color: '#fcfcfb',
    icons: [{ src: '/icon', sizes: 'any', type: 'image/png' }],
  };
}
