import { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import acceptLanguage from 'accept-language'
import { fallbackLng, languages, cookieName } from './app/i18n/settings'
import ServerGeneralAuth from './serverHelpers/Middlewares/ServerGeneralAuth/ServerGeneralAuth'

acceptLanguage.languages(languages)

export async function middleware(req) {
    const { pathname } = req.nextUrl
    const requestHeaders = new Headers(req.headers)

    if (
        pathname.startsWith('/_next') ||
        pathname.includes('.') ||
        pathname.startsWith('/favicon.ico')
    ) {
        return NextResponse.next()
    }

    // 🔹 API
    if (pathname.startsWith('/api/')) {
        const GAuth = await ServerGeneralAuth({ pathname })
        if (!GAuth?.status)
            return NextResponse.json(
                { message: GAuth.message },
                { status: 400 }
            )
        if (GAuth.userData) {
            requestHeaders.set('UserData', JSON.stringify(GAuth.userData))
        }
        return NextResponse.next({
            request: { headers: requestHeaders },
        })
    } else {
        const publicFiles = ['/manifest.json', '/sw.js', '/workbox-', '/icons']

        if (publicFiles.some((path) => pathname.startsWith(path))) {
            return NextResponse.next()
        }

        if (
            req.nextUrl.pathname.indexOf('icon') > -1 ||
            req.nextUrl.pathname.indexOf('chrome') > -1
        )
            return NextResponse.next()
        let lng
        if (req.cookies.has(cookieName))
            lng = acceptLanguage.get(req.cookies.get(cookieName).value)
        if (!lng) lng = acceptLanguage.get(req.headers.get('Accept-Language'))
        if (!lng) lng = fallbackLng

        // Redirect if lng in path is not supported
        if (
            !languages.some((loc) =>
                req.nextUrl.pathname.startsWith(`/${loc}`)
            ) &&
            !req.nextUrl.pathname.startsWith('/_next')
        ) {
            return NextResponse.redirect(
                new URL(`/${lng}${req.nextUrl.pathname}`, req.url)
            )
        }

        if (req.headers.has('referer')) {
            const refererUrl = new URL(req.headers.get('referer'))
            const lngInReferer = languages.find((l) =>
                refererUrl.pathname.startsWith(`/${l}`)
            )
            const response = NextResponse.next()
            if (lngInReferer) response.cookies.set(cookieName, lngInReferer)
            return response
        }
        return NextResponse.next()
    }

    let lng
    if (req.cookies.has(cookieName))
        lng = acceptLanguage.get(req.cookies.get(cookieName).value)
    if (!lng) lng = acceptLanguage.get(req.headers.get('Accept-Language'))
    if (!lng) lng = fallbackLng

    if (!languages.some((loc) => pathname.startsWith(`/${loc}`))) {
        return NextResponse.redirect(new URL(`/${lng}${pathname}`, req.url))
    }

    if (req.headers.has('referer')) {
        const refererUrl = new URL(req.headers.get('referer'))
        const lngInReferer = languages.find((l) =>
            refererUrl.pathname.startsWith(`/${l}`)
        )
        const response = NextResponse.next()
        if (lngInReferer) response.cookies.set(cookieName, lngInReferer)
        return response
    }

    return NextResponse.next()
}
