import { execFileSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { INDEXABLE_ROUTES } from '../src/config/seo.js'
import {
    buildLlmsFullText,
    buildLlmsTxt,
    buildRobotsTxt,
    buildSitemapXml,
} from '../src/utils/aiCrawlDocs.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')

/**
 * Resolves accurate ISO-8601 last-modified timestamps from git history for audited indexable routes.
 */
export function resolveRouteLastmods() {
    const lastmods = {}
    for (const route of INDEXABLE_ROUTES) {
        let resolved = route.defaultLastmod
        try {
            const out = execFileSync(
                'git',
                ['log', '-1', '--format=%cI', '--', ...route.sourcePaths],
                { cwd: ROOT_DIR, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
            ).trim()
            if (out) {
                resolved = out
            }
        } catch {
            // Fall back to static verified defaultLastmod when git is unavailable
        }
        lastmods[route.path] = resolved
    }
    return lastmods
}

export async function writePublicCrawlerFiles(
    targetDir = path.join(ROOT_DIR, 'public'),
    routeLastmods = resolveRouteLastmods(),
    routes = INDEXABLE_ROUTES,
) {
    await fs.mkdir(targetDir, { recursive: true })
    await Promise.all([
        fs.writeFile(path.join(targetDir, 'llms.txt'), buildLlmsTxt(), 'utf8'),
        fs.writeFile(path.join(targetDir, 'llms-full.txt'), buildLlmsFullText(), 'utf8'),
        fs.writeFile(path.join(targetDir, 'robots.txt'), buildRobotsTxt(), 'utf8'),
        fs.writeFile(path.join(targetDir, 'sitemap.xml'), buildSitemapXml(routeLastmods, routes), 'utf8'),
    ])
    return routeLastmods
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    await writePublicCrawlerFiles()
    console.log('Generated public/llms.txt, public/llms-full.txt, public/robots.txt, public/sitemap.xml')
}
