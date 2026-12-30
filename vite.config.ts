import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { cases } from './src/cases'

const site = 'https://www.parajuliganesh.com.np'
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Writes projects/<slug>.html and the sitemap, so each project page has its own title, summary and picture. */
function projectPages(): Plugin {
  return {
    name: 'project-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') return this.error('index.html is missing from the build')
      const home = String(index.source)
      for (const c of cases) {
        const url = `${site}/projects/${c.slug}`
        const set = (html: string, find: RegExp, value: string) => {
          if (!find.test(html)) this.error(`index.html has no match for ${find}`)
          return html.replace(find, (_m, before, after) => before + escape(value) + after)
        }
        let html = home
        html = set(html, /(<title>)[^<]*(<)/, `${c.name} — Ganesh Parajuli`)
        html = set(html, /(name="description" content=")[^"]*(")/, c.summary)
        html = set(html, /(rel="canonical" href=")[^"]*(")/, url)
        html = set(html, /(property="og:url" content=")[^"]*(")/, url)
        html = set(html, /(property="og:title" content=")[^"]*(")/, `${c.name} — Ganesh Parajuli`)
        html = set(html, /(property="og:description" content=")[^"]*(")/, c.summary)
        html = set(html, /(property="og:image" content=")[^"]*(")/, site + c.cover.image)
        html = html.replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
        this.emitFile({ type: 'asset', fileName: `projects/${c.slug}.html`, source: html })
      }
      const urls = [`${site}/`, ...cases.map((c) => `${site}/projects/${c.slug}`)]
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectPages()],
})
