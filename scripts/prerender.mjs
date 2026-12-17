import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { buildJsonLdGraph, escapeHtml } from '../src/utils/aiCrawlDocs.js'
import { resolveRouteLastmods, writePublicCrawlerFiles } from './generate-ai-docs.mjs'

import { ROUTE_REGISTRY, NOT_FOUND_METADATA, ENTITY_IDS } from '../src/config/seo.js'

function structuredData(meta, dateModified) {
    if (!meta.canonical) return ''
    const graph = buildJsonLdGraph({ dateModified })
    if (meta.path !== '/') {
        const page = {
            '@type': meta.pageType,
            '@id': meta.canonical + '#page',
            url: meta.canonical,
            name: meta.title,
            description: meta.description,
            isPartOf: { '@id': ENTITY_IDS.website },
            author: { '@id': ENTITY_IDS.person },
            dateModified,
        }
        if (meta.projectId) {
            page.mainEntity = {
                '@type': 'Article',
                headline: meta.title,
                author: page.author,
                url: meta.canonical,
            }
        } else if (meta.key === 'experience') {
            page.mainEntity = page.author
        }
        graph['@graph'] = [graph['@graph'][0], graph['@graph'][2], page]
    }
    return `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`
}

function applyMetadata(html, meta) {
    const fields = {
        robots: meta.robots,
        description: meta.description,
        'og:title': meta.ogTitle,
        'og:description': meta.ogDescription,
        'og:url': meta.canonical,
        'twitter:title': meta.twitterTitle,
        'twitter:description': meta.twitterDescription,
    }
    return html
        .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
        .replace(/<link rel="canonical"[^>]*>/, meta.canonical ? `<link rel="canonical" href="${meta.canonical}" />` : '')
        .replace(/<meta\s+(name|property)="([^"]+)"\s+content="[^"]*"\s*\/>/g,
            (tag, attr, key) => {
                if (!Object.hasOwn(fields, key)) return tag
                return fields[key] ? `<meta ${attr}="${key}" content="${escapeHtml(fields[key])}" />` : ''
            })
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr')

async function prerender() {
    const indexPath = path.join(DIST_DIR, 'index.html')
    const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js')

    const [templateHtml, ssrModule] = await Promise.all([
        fs.readFile(indexPath, 'utf8'),
        import(pathToFileURL(ssrEntryPath).href),
    ])

    if (typeof ssrModule.render !== 'function') {
        throw new Error('SSR entry-server.js did not export a render() function.')
    }

    const rootMarker = '<div id="root"></div>'
    const jsonLdMarker = '<!--app-jsonld-->'

    if (!templateHtml.includes(rootMarker)) {
        throw new Error(`Expected ${rootMarker} in built dist/index.html`)
    }
    if (!templateHtml.includes(jsonLdMarker)) {
        throw new Error(`Expected ${jsonLdMarker} in built dist/index.html`)
    }

    const routeLastmods = resolveRouteLastmods()
    const published = []
    for (const meta of [...ROUTE_REGISTRY, NOT_FOUND_METADATA]) {
        const appHtml = ssrModule.render(meta.path)
        if (!appHtml.includes('<h1')) throw new Error('Missing heading for ' + meta.path)
        const html = applyMetadata(templateHtml, meta)
            .replace(jsonLdMarker, () => structuredData(meta, routeLastmods[meta.path]))
            .replace(rootMarker, () => `<div id="root">${appHtml}</div>`)
        const filename = meta.path === '/' ? 'index.html' : meta.canonical ? meta.path.slice(1) + '.html' : '404.html'
        const output = path.join(DIST_DIR, filename)
        await fs.mkdir(path.dirname(output), { recursive: true })
        await fs.writeFile(output, html)
        if (meta.indexable && meta.canonical) published.push(meta)
    }
    await writePublicCrawlerFiles(DIST_DIR, routeLastmods, published)
    await fs.rm(SSR_DIR, { recursive: true, force: true })
    console.log(`Prerendered ${published.length} indexable routes, story and 404.`)
}

prerender().catch(async (err) => {
    console.error('Prerender failed:', err)
    await fs.rm(SSR_DIR, { recursive: true, force: true }).catch(() => {})
    process.exitCode = 1
})
