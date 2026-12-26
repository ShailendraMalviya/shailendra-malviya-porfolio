import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { links, profile, site } from './src/data/site.ts'

const escapeAttr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Fills the SEO / social-preview tags in index.html from src/data/site.ts. */
function injectSeo(html: string): string {
  const url = site.url.replace(/\/+$/, '')
  const sameAs = [links.linkedin, links.github].filter(Boolean)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    description: profile.seoDescription,
    image: `${url}${profile.photo.src}`,
    ...(url && { url }),
    ...(links.email && { email: `mailto:${links.email}` }),
    worksFor: { '@type': 'Organization', name: profile.currentCompany },
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.city,
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    knowsAbout: profile.knowsAbout,
    ...(sameAs.length > 0 && { sameAs }),
  }

  const urlTags = url
    ? `<link rel="canonical" href="${escapeAttr(url)}/" />\n    <meta property="og:url" content="${escapeAttr(url)}/" />`
    : ''

  return html
    .replace('<!-- SEO_URL_TAGS -->', urlTags)
    .replace(
      '<!-- JSON_LD -->',
      `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
    )
    .replaceAll('%SEO_DESCRIPTION%', escapeAttr(profile.seoDescription))
    .replaceAll('%SITE_URL%', escapeAttr(url))
}

/** Keeps profile details in one place (src/data/site.ts) for both the app and index.html. */
function portfolioSeo(): Plugin {
  return {
    name: 'portfolio-seo',
    // Runs before Vite's own %ENV% replacement in index.html.
    transformIndexHtml: { order: 'pre', handler: injectSeo },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioSeo()],
})
