import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { buildJsonLdGraph, buildNoscriptHtml } from '../src/utils/aiCrawlDocs.js'
import { resolveRouteLastmods, writePublicCrawlerFiles } from './generate-ai-docs.mjs'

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
    const appHtml = ssrModule.render()
    const noscriptHtml = buildNoscriptHtml()
    const safeJsonLd = JSON.stringify(
        buildJsonLdGraph({ dateModified: routeLastmods['/'] }),
    ).replace(/</g, '\\u003c')
    const jsonLdTag = `<script type="application/ld+json">${safeJsonLd}</script>`

    const finalHtml = templateHtml
        .replace(jsonLdMarker, jsonLdTag)
        .replace(rootMarker, `<div id="root">${appHtml}</div>\n    ${noscriptHtml}`)

    await Promise.all([
        fs.writeFile(indexPath, finalHtml, 'utf8'),
        writePublicCrawlerFiles(DIST_DIR, routeLastmods),
    ])

    await fs.rm(SSR_DIR, { recursive: true, force: true })
    console.log(`Prerendered dist/index.html (${Buffer.byteLength(finalHtml, 'utf8')} bytes) and synced AI crawler files.`)
}

prerender().catch(async (err) => {
    console.error('Prerender failed:', err)
    await fs.rm(SSR_DIR, { recursive: true, force: true }).catch(() => {})
    process.exitCode = 1
})
