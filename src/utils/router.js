import { NOT_FOUND_METADATA, ROUTES_BY_PATH } from '../config/seo.js'

/**
 * Normalizes a pathname cleanly (strips trailing slash except root, collapses duplicate slashes).
 */
export function normalizePathname(pathname = '/') {
    if (typeof pathname !== 'string' || pathname.trim() === '') {
        return '/'
    }
    const clean = pathname.split(/[?#]/)[0].replace(/\/{2,}/g, '/')
    if (clean === '/' || clean === '') {
        return '/'
    }
    return clean.endsWith('/') ? clean.slice(0, -1) : clean
}

/**
 * Matches a pathname against the centralized ROUTE_REGISTRY.
 * Unknown routes resolve to { is404: true, meta: NOT_FOUND_METADATA }.
 */
export function matchRoute(pathname = '/') {
    const normalized = normalizePathname(pathname)
    const entry = ROUTES_BY_PATH[normalized]
    if (!entry) {
        return {
            path: normalized,
            key: 'not-found',
            is404: true,
            isHome: false,
            isStory: false,
            projectId: null,
            meta: NOT_FOUND_METADATA,
        }
    }

    return {
        path: entry.path,
        key: entry.key,
        is404: false,
        isHome: entry.path === '/',
        isStory: entry.path === '/story',
        projectId: entry.projectId ?? null,
        meta: entry,
    }
}
