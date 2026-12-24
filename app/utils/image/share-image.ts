import { getQuery } from 'ufo'

/**
 * Splits a Prismic image URL into its source and imgix params, so that the crop set by the editor (`rect`) is kept.
 * `auto` is replaced: its `format` value could serve a format that social networks can't read.
 */
export function getShareImage(url: string, size: { width: number, height: number }) {
    const { w: _w, h: _h, ...params } = getQuery(url)

    return {
        src: url.split('?')[0] || url,
        modifiers: { ...params, auto: 'compress', fit: 'crop', format: 'jpg', ...size },
    }
}
