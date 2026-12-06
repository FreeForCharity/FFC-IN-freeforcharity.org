// Self-hosted fonts for freeforcharity.org. Every family is loaded with
// next/font/local from woff2 files committed under src/fonts/, so `next build`
// never contacts Google. next/font/google downloaded them from
// fonts.googleapis.com at build time, so a slow or failed fetch broke CI,
// Lighthouse and the Pages deploy (FreeForCharity/FFC-IN-Footer_Only_Template#163).
// __tests__/lib/fonts.test.ts fails if that loader comes back. Files are the
// @fontsource 5.3.0 builds, each family with its SIL Open Font License in
// src/fonts/<family>/LICENSE. Variable families ship one file per style.
// Courier Prime was dropped earlier (single decorative use, see globals.css).
//
// Preload policy (measured against the static export): Faustina (body), Open
// Sans (header/footer) and Lato render on all 64 exported pages, so their
// upright faces preload. Raleway renders on 2 pages and the italic faces of
// Faustina/Open Sans/Lato on a handful, so those are separate preload:false
// registrations. Each italic registration declares the same literal
// font-family as its upright one (`declarations` below), exactly as
// next/font/google did, so italic text gets the true italic face, downloaded
// only on pages that render it.
//
// Every instance must still be listed in fontVariables in src/app/layout.tsx so
// its @font-face CSS is emitted. next/font/local requires literal options at
// module scope, which is why each family is spelled out.
import localFont from 'next/font/local'

export const faustina = localFont({
  src: [
    {
      path: '../fonts/faustina/faustina-latin-wght-normal.woff2',
      weight: '300 800',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-faustina',
  declarations: [{ prop: 'font-family', value: 'Faustina' }],
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const faustinaItalic = localFont({
  src: [
    {
      path: '../fonts/faustina/faustina-latin-wght-italic.woff2',
      weight: '300 800',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-faustina-italic',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Faustina' }],
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const lato = localFont({
  src: [
    { path: '../fonts/lato/lato-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/lato/lato-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-lato',
  declarations: [{ prop: 'font-family', value: 'Lato' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

// Lato italic: only ever renders at weight 400/500 (never bold), so a single 400-italic face avoids shipping a dead 700-italic file.
export const latoItalic = localFont({
  src: [{ path: '../fonts/lato/lato-latin-400-italic.woff2', weight: '400', style: 'italic' }],
  display: 'swap',
  variable: '--font-lato-italic',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Lato' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const openSans = localFont({
  src: [
    {
      path: '../fonts/open-sans/open-sans-latin-wght-normal.woff2',
      weight: '300 800',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-open-sans',
  declarations: [{ prop: 'font-family', value: 'Open Sans' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const openSansItalic = localFont({
  src: [
    {
      path: '../fonts/open-sans/open-sans-latin-wght-italic.woff2',
      weight: '300 800',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-open-sans-italic',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Open Sans' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const raleway = localFont({
  src: [
    {
      path: '../fonts/raleway/raleway-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
    {
      path: '../fonts/raleway/raleway-latin-wght-italic.woff2',
      weight: '100 900',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-raleway',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Raleway' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const montserrat = localFont({
  src: [
    {
      path: '../fonts/montserrat/montserrat-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-montserrat',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Montserrat' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const cinzel = localFont({
  src: [
    { path: '../fonts/cinzel/cinzel-latin-wght-normal.woff2', weight: '400 900', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-cinzel',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Cinzel' }],
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const cantataOne = localFont({
  src: [
    {
      path: '../fonts/cantata-one/cantata-one-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-cantata-one',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Cantata One' }],
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const faunaOne = localFont({
  src: [
    { path: '../fonts/fauna-one/fauna-one-latin-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-fauna-one',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'Fauna One' }],
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const abeezee = localFont({
  src: [
    { path: '../fonts/abeezee/abeezee-latin-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-abeezee',
  preload: false,
  declarations: [{ prop: 'font-family', value: 'ABeeZee' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})
