import { createHash } from 'node:crypto'
import { readFile, writeFile, rename, open, unlink } from 'node:fs/promises'
import { INDEXABLE_ROUTES, SITE_URL } from '../src/config/seo.js'

const origin = 'https://adarshakk.vercel.app'
const key = '9d33d2d25c72870822a7b28964571372'
const state = '.indexnow.local'
const dry = process.argv.includes('--dry-run')
if (SITE_URL !== origin || process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
    throw Error('Production only')
}

async function request(url, options = {}) {
    return fetch(url, { ...options, redirect: 'error', signal: AbortSignal.timeout(20000) })
}

async function live(path) {
    const response = await request(origin + path)
    if (!response.ok) throw Error(path + ' returned ' + response.status)
    return response.text()
}

// Ignore build asset names and deployment timestamps when comparing page content.
function fingerprint(html, url) {
    if (!html.includes('<link rel="canonical" href="' + url + '"') ||
        !html.includes('<meta name="robots" content="index,') || !html.includes('<h1')) {
        throw Error('Unexpected page at ' + url)
    }
    const content = html.replace(/\/assets\/[^"]+/g, '/assets/')
        .replace(/"dateModified":"[^"]+"/g, '')
    return createHash('sha256').update(content).digest('hex')
}

async function submit() {
    const previous = JSON.parse(await readFile(state, 'utf8').catch(error => {
        if (error.code !== 'ENOENT') throw error
        return '{}'
    }))
    const keyLocation = origin + '/' + key + '.txt'
    if ((await live('/' + key + '.txt')).trim() !== key) throw Error('Key verification failed')
    const sitemap = await live('/sitemap.xml')
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
    const expected = INDEXABLE_ROUTES.map(route => route.canonical)
    if (JSON.stringify(urls) !== JSON.stringify(expected)) throw Error('Deployment inventory mismatch')
    const current = {}
    const urlList = []
    for (const url of new Set([...urls, ...Object.keys(previous)])) {
        const { pathname } = new URL(url)
        if (origin + pathname !== url || !/^\/[a-z0-9/-]*$/.test(pathname)) throw Error('Invalid canonical')
        if (!urls.includes(url)) {
            const response = await request(url, { method: 'HEAD' })
            if (![404, 410].includes(response.status)) throw Error('Removal unconfirmed for ' + url)
            urlList.push(url)
            continue
        }
        const html = await readFile('dist' + (pathname === '/' ? '/index' : pathname) + '.html', 'utf8')
        current[url] = fingerprint(html, url)
        if (fingerprint(await live(pathname), url) !== current[url]) throw Error('Deployment mismatch for ' + url)
        if (previous[url] !== current[url]) urlList.push(url)
    }
    console.log(urlList.length, 'changed URLs', urlList)
    if (dry || !urlList.length) return
    const response = await request('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
    })
    console.log('IndexNow HTTP', response.status)
    if (![200, 202].includes(response.status)) throw Error(await response.text())
    await writeFile(state + '.tmp', JSON.stringify(current))
    await rename(state + '.tmp', state)
}

const lock = await open(state + '.lock', 'wx')
try {
    await submit()
} finally {
    await lock.close()
    await unlink(state + '.lock')
}
