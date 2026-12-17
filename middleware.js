export const config = {
    matcher: '/',
}

export default function middleware(request) {
    const accept = request.headers.get('accept') || ''
    if (accept.toLowerCase().includes('text/markdown')) {
        return new Response(null, {
            headers: {
                'x-middleware-rewrite': new URL('/llms-full.txt', request.url).toString(),
                Vary: 'Accept',
            },
        })
    }

    return new Response(null, {
        headers: {
            'x-middleware-next': '1',
        },
    })
}
