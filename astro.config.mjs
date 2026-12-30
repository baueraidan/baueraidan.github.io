import { defineConfig, fontProviders } from 'astro/config';
import { trimFonts } from './fonts.build.mjs';

export default defineConfig({
  site: 'https://aidanbauer.me',
  devToolbar: { enabled: false },
  // Where the app and the App Store listing had them first
  redirects: { '/app/privacy': '/driftway/privacy/', '/app/support': '/driftway/support/' },
  // Not _astro: GitHub Pages can skip folders that start with an underscore.
  build: { assets: 'assets', inlineStylesheets: 'always' },
  integrations: [trimFonts()],
  fonts: [
    {
      // Google's build carries only the weight axis (Fontsource's has all five: 1 MB).
      provider: fontProviders.google(),
      name: 'Google Sans Flex',
      cssVariable: '--font-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    // For the projects' screens. Each loads only once its screen is on the page.
    { provider: fontProviders.google(), name: 'Roboto', cssVariable: '--screen-roboto', weights: [400, 500], styles: ['normal'], subsets: ['latin'], fallbacks: ['sans-serif'] },
    { provider: fontProviders.google(), name: 'Varela Round', cssVariable: '--screen-varela', weights: [400], styles: ['normal'], subsets: ['latin'], fallbacks: ['sans-serif'] },
    { provider: fontProviders.google(), name: 'Lobster', cssVariable: '--screen-lobster', weights: [400], styles: ['normal'], subsets: ['latin'], fallbacks: ['sans-serif'] },
    { provider: fontProviders.google(), name: 'Albert Sans', cssVariable: '--screen-albert', weights: ['300 600'], styles: ['normal'], subsets: ['latin'], fallbacks: ['sans-serif'] },
    {
      provider: fontProviders.local(),
      name: 'D-DIN',
      cssVariable: '--screen-din',
      options: {
        variants: [400, 700].map((weight) => ({ weight, style: 'normal', src: [`./src/assets/fonts/d-din/d-din-${weight}.woff2`] })),
      },
      fallbacks: ['sans-serif'],
    },
  ],
});
