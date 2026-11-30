export function resolveViewMode(search, hash) {
    const params = new URLSearchParams(search)
    if (params.get('v') === 'story' || hash === '#story') {
        return 'story'
    }
    return 'site'
}

export function resolveProjectHash(hash, validIds) {
    if (!hash || !hash.startsWith('#project=')) {
        return null
    }
    const id = hash.slice('#project='.length)
    return validIds.includes(id) ? id : null
}
