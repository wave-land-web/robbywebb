import sitemap from '@astrojs/sitemap'
import icon from 'astro-icon'
import { defineConfig } from 'astro/config'
import { Features } from 'lightningcss'

// https://astro.build/config
export default defineConfig({
  site: 'https://www.robbywebb.com',
  scopedStyleStrategy: 'class',
  prefetch: {
    prefetchAll: true,
  },
  build: {
    inlineStylesheets: 'always',
  },
  image: {
    // Let Astro download and optimize album covers from this Sanity project at build time
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/o6m55439/**' },
    ],
  },
  vite: {
    build: {
      // Without this the CSS minifier rewrites `min-width` media queries to
      // range syntax, which Safari before 16.4 ignores.
      cssTarget: ['chrome100', 'firefox100', 'safari15', 'ios15'],
    },
    css: {
      // Astro 7's compiler leaves nested selectors unscoped, so they leak into
      // child components. Flattening nesting first keeps every selector scoped.
      transformer: 'lightningcss',
      lightningcss: {
        include: Features.Nesting,
      },
    },
  },
  integrations: [
    icon(),
    sitemap({
      lastmod: new Date(),
    }),
  ],
})
