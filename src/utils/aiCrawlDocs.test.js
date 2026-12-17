import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SERVICES } from '../data/services.js'
import { matchRoute } from './router.js'
import middleware from '../../middleware.js'
import {
    ENTITY_IDS,
    GOOGLE_SITE_VERIFICATION,
    INDEXABLE_ROUTES,
    PAGE_METADATA,
    PERSON_IDENTITY,
} from '../config/seo.js'
import {
    SITE_URL,
    buildJsonLdGraph,
    buildLlmsFullText,
    buildLlmsTxt,
    buildNoscriptHtml,
    buildRobotsTxt,
    buildSitemapXml,
} from './aiCrawlDocs.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '../..')

describe('aiCrawlDocs & SEO foundation', () => {
    it('resolves canonical pages and keeps error and archive URLs out of discovery', () => {
        const xml = buildSitemapXml()
        for (const route of INDEXABLE_ROUTES) {
            assert.equal(matchRoute(route.path + '/?ref=test').meta, route)
            assert.ok(xml.includes(`<loc>${route.canonical}</loc>`))
            assert.ok(buildLlmsTxt().includes(route.canonical))
            assert.ok(buildLlmsFullText().includes(route.canonical))
        }
        assert.equal(matchRoute('/projects/host').projectId, 'host')
        assert.equal(matchRoute('/projects/missing').is404, true)
        assert.equal(matchRoute('/story').meta.indexable, false)
        assert.ok(!xml.includes('/story'))
        assert.ok(!PERSON_IDENTITY.sameAs.includes('https://scritur.space'))
    })

    it('maps every service to published case studies and distinct metadata', () => {
        assert.equal(SERVICES.length, 6)
        for (const service of SERVICES) {
            const route = matchRoute('/services/' + service.slug)
            assert.equal(route.meta.service, service)
            assert.ok(service.projects.length)
            for (const id of service.projects) assert.equal(matchRoute('/projects/' + id).projectId, id)
        }
        for (const field of ['canonical', 'title', 'description']) {
            assert.equal(new Set(INDEXABLE_ROUTES.map(r => r[field])).size, INDEXABLE_ROUTES.length)
        }
    })

    it('keeps index.html metadata synchronized with centralized SEO config and Google verification', () => {
        const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8')
        assert.ok(html.includes(GOOGLE_SITE_VERIFICATION))
        assert.ok(html.includes(`href="${PAGE_METADATA.home.canonical}"`))
        assert.ok(html.includes(`content="${PAGE_METADATA.home.ogUrl ?? PAGE_METADATA.home.canonical}"`))
        assert.ok(html.includes(PAGE_METADATA.home.description))
        assert.ok(html.includes(PAGE_METADATA.home.ogSiteName))
        assert.ok(html.includes(PAGE_METADATA.home.twitterDescription))
        assert.ok(html.includes('<title>Adarsha K K — Full-Stack Software Engineer, AI &amp; Systems Architect</title>'))
    })

    it('builds llms.txt with canonical links, summary, and pointer to llms-full.txt', () => {
        const txt = buildLlmsTxt()
        assert.match(txt, /^# Adarsha K K/)
        assert.match(txt, /https:\/\/adarshakk\.vercel\.app\/llms-full\.txt/)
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

    it('builds valid schema.org JSON-LD graph with WebSite, ProfilePage, enhanced Person, and ItemList', () => {
        const graph = buildJsonLdGraph({ dateModified: '2026-12-17T17:33:51+05:30' })
        assert.equal(graph['@context'], 'https://schema.org')
        assert.ok(Array.isArray(graph['@graph']))

        const website = graph['@graph'].find((n) => n['@type'] === 'WebSite')
        assert.equal(website['@id'], ENTITY_IDS.website)
        assert.deepEqual(website.author, { '@id': ENTITY_IDS.person })

        const profilePage = graph['@graph'].find((n) => n['@type'] === 'ProfilePage')
        assert.equal(profilePage['@id'], ENTITY_IDS.profilePage)
        assert.deepEqual(profilePage.isPartOf, { '@id': ENTITY_IDS.website })
        assert.deepEqual(profilePage.mainEntity, { '@id': ENTITY_IDS.person })
        assert.equal(profilePage.dateModified, '2026-12-17T17:33:51+05:30')

        const person = graph['@graph'].find((n) => n['@type'] === 'Person')
        assert.equal(person['@id'], ENTITY_IDS.person)
        assert.equal(person.name, PERSON_IDENTITY.name)
        assert.equal(person.email, 'mailto:adarshakk1234@gmail.com')
        assert.deepEqual(person.alternateName, [...PERSON_IDENTITY.alternateNames])
        assert.deepEqual(person.sameAs, [...PERSON_IDENTITY.sameAs])
        assert.equal(person.worksFor.name, 'Royal Epic Interior & Furniture')
        assert.ok(person.alumniOf.some((org) => org.name === 'PES Institute of Technology & Management'))
        assert.ok(person.alumniOf.some((org) => org.name === 'Edubricz Technologies'))
        assert.ok(person.hasCredential.length >= 5)
        assert.ok(person.award.includes('Pine Labs AWS Hackathon 1st Place Winner (PayStream)'))

        const itemList = graph['@graph'].find((n) => n['@type'] === 'ItemList')
        assert.equal(itemList['@id'], ENTITY_IDS.projects)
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

    it('builds sitemap.xml strictly from canonical indexable URLs with accurate lastmod and no fragments or APIs', () => {
        const xml = buildSitemapXml({ '/': '2026-12-17T17:33:51+05:30', '/Adarsha_.pdf': '2026-11-30T15:25:30+05:30' })
        assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/)
        assert.match(xml, /<loc>https:\/\/adarshakk\.vercel\.app\/<\/loc>/)
        assert.match(xml, /<lastmod>2026-12-17T17:33:51\+05:30<\/lastmod>/)

        const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
        assert.equal(locs.length, INDEXABLE_ROUTES.length)
        for (const loc of locs) {
            assert.ok(loc.startsWith(SITE_URL))
            assert.ok(!loc.includes('#'))
            assert.ok(!loc.includes('?'))
            assert.ok(!loc.includes('/api/'))
        }
    })

    it('builds escaped noscript HTML dossier with semantic profile/repo links and safe escaping', () => {
        const html = buildNoscriptHtml()
        assert.match(html, /^<noscript>/)
        assert.match(html, /<\/noscript>$/)
        assert.match(html, /href="https:\/\/github\.com\/AdarshaAdi5379"/)
        assert.match(html, /href="https:\/\/linkedin\.com\/in\/adarshakk"/)
        assert.match(html, /href="\/Adarsha_\.pdf"/)
        assert.match(html, /Scritur/)
        assert.match(html, /VoiceOps/)
        assert.match(html, /llms-full\.txt/)
        assert.doesNotMatch(html, /<script/i)
    })

    it('routes Accept: text/markdown on / to /llms-full.txt and passes HTML requests through', () => {
        const mdRes = middleware(
            new Request('https://adarshakk.vercel.app/', {
                headers: { accept: 'text/markdown, text/html;q=0.8' },
            }),
        )
        assert.equal(
            mdRes.headers.get('x-middleware-rewrite'),
            'https://adarshakk.vercel.app/llms-full.txt',
        )
        assert.equal(mdRes.headers.get('vary'), 'Accept')

        const htmlRes = middleware(
            new Request('https://adarshakk.vercel.app/', {
                headers: { accept: 'text/html,application/xhtml+xml' },
            }),
        )
        assert.equal(htmlRes.headers.get('x-middleware-next'), '1')
        assert.equal(htmlRes.headers.get('x-middleware-rewrite'), null)
    })
})
