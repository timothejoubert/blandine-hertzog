import type { PropType } from 'vue'

export const videoAttributes = {
    width: { type: [Number, String] },
    height: { type: [Number, String] },
    autoplay: Boolean,
    controls: { type: Boolean, default: true },
    playsinline: { type: Boolean, default: true },
    loop: { type: Boolean, default: undefined },
    muted: { type: Boolean, default: undefined },
    poster: String,
}

export const videoSrc = {
    src: { type: String },
    mimeType: { type: String },
    altSources: { type: Array as PropType<{ relativePath: string, mimeType: string, media?: string }[]> },
}

export const videoProps = {
    background: Boolean,
    fit: { type: String as PropType<'cover' | 'contain'> },
}

export const embedVideoProps = {
    embedPlatform: { type: String as PropType<string | 'youtube' | 'vimeo'> },
    embedId: { type: String },
    youtube: { type: Object as PropType<Record<string, string>> },
    vimeo: { type: Object as PropType<Record<string, string>> },
}
