import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import middleware from '../../middleware.js'
import {
    SITE_URL,
    buildJsonLdGraph,
    buildLlmsFullText,
    buildLlmsTxt,
    buildNoscriptHtml,
    buildRobotsTxt,
    buildSitemapXml,
} from './aiCrawlDocs.js'

describe('aiCrawlDocs', () => {
    it('builds llms.txt with canonical links, summary, and pointer to llms-full.txt', () => {
        const txt = buildLlmsTxt()
        assert.match(txt, /^# Adarsha K K/)
        assert.match(txt, /https:\/\/adarsha-kk-port\.vercel\.app\/llms-full\.txt/)
        assert.match(txt, /https:\/\/scritur\.space/)
        assert.match(txt, /adarshakk1234@gmail\.com/)
        assert.match(txt, /Adarsha_\.pdf/)
    })

    it('builds llms-full.txt containing every knowledge chunk and project URL without prompt framing', () => {
        const full = buildLlmsFullText()
        assert.match(full, /Royal Epic Interior & Furniture/)
        assert.match(full, /HOST — Multi-Tenant Cloud Deployment Platform/)
        assert.match(full, /VoiceOps/)
        assert.match(full, /AgencyDesk/)
        assert.match(full, /GlobalNews API/)
        assert.match(full, /GM-UNet/)
        assert.match(full, /#project=scritur/)
        assert.doesNotMatch(full, /always in scope/i)
        assert.doesNotMatch(full, /this grounded Q&A assistant/i)
    })

    it('builds valid schema.org JSON-LD graph with Person, WebSite, and SoftwareApplication items', () => {
        const graph = buildJsonLdGraph()
        assert.equal(graph['@context'], 'https://schema.org')
        assert.ok(Array.isArray(graph['@graph']))
        const person = graph['@graph'].find((n) => n['@type'] === 'Person')
        assert.ok(person)
        assert.equal(person.name, 'Adarsha K K')
        assert.equal(person.email, 'mailto:adarshakk1234@gmail.com')
        assert.ok(Array.isArray(person.sameAs))
        assert.ok(person.sameAs.includes('https://github.com/AdarshaAdi5379'))

        const itemList = graph['@graph'].find((n) => n['@type'] === 'ItemList')
        assert.ok(itemList)
        assert.ok(itemList.itemListElement.length >= 5)
    })

    it('builds robots.txt allowing standard and AI crawlers with sitemap URL', () => {
        const robots = buildRobotsTxt()
        assert.match(robots, /User-agent: \*/)
        assert.match(robots, /User-agent: GPTBot/)
        assert.match(robots, /User-agent: ClaudeBot/)
        assert.match(robots, /User-agent: PerplexityBot/)
        assert.match(robots, new RegExp(`Sitemap: ${SITE_URL.replace(/\./g, '\\.')}/sitemap\\.xml`))
    })

    it('builds sitemap.xml with homepage, llms.txt, llms-full.txt, and resume PDF', () => {
        const xml = buildSitemapXml()
        assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/)
        assert.match(xml, /<loc>https:\/\/adarsha-kk-port\.vercel\.app\/<\/loc>/)
        assert.match(xml, /<loc>https:\/\/adarsha-kk-port\.vercel\.app\/llms\.txt<\/loc>/)
        assert.match(xml, /<loc>https:\/\/adarsha-kk-port\.vercel\.app\/llms-full\.txt<\/loc>/)
        assert.match(xml, /<loc>https:\/\/adarsha-kk-port\.vercel\.app\/Adarsha_\.pdf<\/loc>/)
    })

    it('builds escaped noscript HTML dossier with all projects and safe escaping', () => {
        const html = buildNoscriptHtml()
        assert.match(html, /^<noscript>/)
        assert.match(html, /<\/noscript>$/)
        assert.match(html, /Scritur/)
        assert.match(html, /VoiceOps/)
        assert.match(html, /llms-full\.txt/)
        assert.doesNotMatch(html, /<script/i)
    })

    it('routes Accept: text/markdown on / to /llms-full.txt and passes HTML requests through', () => {
        const mdRes = middleware(
            new Request('https://adarsha-kk-port.vercel.app/', {
                headers: { accept: 'text/markdown, text/html;q=0.8' },
            }),
        )
        assert.equal(
            mdRes.headers.get('x-middleware-rewrite'),
            'https://adarsha-kk-port.vercel.app/llms-full.txt',
        )
        assert.equal(mdRes.headers.get('vary'), 'Accept')

        const htmlRes = middleware(
            new Request('https://adarsha-kk-port.vercel.app/', {
                headers: { accept: 'text/html,application/xhtml+xml' },
            }),
        )
        assert.equal(htmlRes.headers.get('x-middleware-next'), '1')
        assert.equal(htmlRes.headers.get('x-middleware-rewrite'), null)
    })
})
