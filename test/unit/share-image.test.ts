import { describe, expect, it } from 'vitest'
import { getShareImage } from '~/utils/image/share-image'

const size = { width: 1200, height: 630 }

describe('getShareImage', () => {
    it('keeps the crop of the editor and drops the original size', () => {
        const { src, modifiers } = getShareImage('https://images.prismic.io/a.png?auto=format,compress&rect=0,1,2,3&w=50&h=60', size)

        expect(src).toBe('https://images.prismic.io/a.png')
        expect(modifiers).toEqual({ rect: '0,1,2,3', auto: 'compress', fit: 'crop', format: 'jpg', ...size })
    })
})
