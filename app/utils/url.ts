import { joinURL, withTrailingSlash } from 'ufo'

export function encodeUrlParams(params: object): string {
    return Object.entries(params)
        .map(kv => kv.map(encodeURIComponent).join('='))
        .join('&')
}

/** Absolute URL of a page, with the trailing slash the server redirects to. */
export function getPageUrl(siteUrl: string, ...paths: string[]) {
    return withTrailingSlash(joinURL(siteUrl, ...paths))
}
