import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
    buildLlmsFullText,
    buildLlmsTxt,
    buildRobotsTxt,
    buildSitemapXml,
} from '../src/utils/aiCrawlDocs.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')

export async function writePublicCrawlerFiles(targetDir = path.join(ROOT_DIR, 'public')) {
    await fs.mkdir(targetDir, { recursive: true })
    await Promise.all([
        fs.writeFile(path.join(targetDir, 'llms.txt'), buildLlmsTxt(), 'utf8'),
        fs.writeFile(path.join(targetDir, 'llms-full.txt'), buildLlmsFullText(), 'utf8'),
        fs.writeFile(path.join(targetDir, 'robots.txt'), buildRobotsTxt(), 'utf8'),
        fs.writeFile(path.join(targetDir, 'sitemap.xml'), buildSitemapXml(), 'utf8'),
    ])
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    await writePublicCrawlerFiles()
    console.log('Generated public/llms.txt, public/llms-full.txt, public/robots.txt, public/sitemap.xml')
}
