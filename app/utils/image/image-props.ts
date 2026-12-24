import type { ImageOptions } from '@nuxt/image'
import type { ImgHTMLAttributes, PropType } from 'vue'

// @nuxt/image 2 no longer exports the runtime props of its components, which VImg, VPicture and VPrismicImage extend

const baseImageProps = {
    src: String,
    format: String,
    quality: [Number, String],
    background: String,
    fit: String,
    modifiers: Object as PropType<ImageOptions['modifiers']>,
    preset: String,
    provider: String as PropType<ImageOptions['provider']>,
    sizes: [Object, String] as PropType<string | Record<string, string>>,
    densities: String,
    preload: [Boolean, Object] as PropType<boolean | { fetchPriority: 'auto' | 'high' | 'low' }>,
    width: [String, Number],
    height: [String, Number],
    alt: String,
    referrerpolicy: String as PropType<ImgHTMLAttributes['referrerpolicy']>,
    usemap: String,
    longdesc: String,
    ismap: Boolean,
    loading: String as PropType<'lazy' | 'eager'>,
    crossorigin: [Boolean, String] as PropType<'anonymous' | 'use-credentials' | boolean>,
    decoding: String as PropType<'async' | 'auto' | 'sync'>,
    nonce: String,
}

export const imgProps = {
    ...baseImageProps,
    placeholder: [Boolean, String, Number, Array],
    placeholderClass: String,
    custom: Boolean,
}

export const pictureProps = {
    ...baseImageProps,
    legacyFormat: String,
    imgAttrs: Object as PropType<Record<string, unknown>>,
}

export function getInt(value: string | number | undefined) {
    return typeof value === 'string' ? Number.parseInt(value, 10) : value
}

/** Pixels of a `100` or `100px` size, undefined for any other unit. */
export function parseSize(value: string | number | undefined) {
    if (typeof value !== 'string') return value

    return /^\d+(?:px)?$/.test(value) ? Number.parseInt(value, 10) : undefined
}
