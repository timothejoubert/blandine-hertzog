import { describe, expect, it } from 'vitest'
import { getPageUrl } from '~/utils/url'

describe('getPageUrl', () => {
    it('ends with the slash the server redirects to', () => {
        expect(getPageUrl('https://example.com', '/projets')).toBe('https://example.com/projets/')
    })

    it('adds no second slash', () => {
        expect(getPageUrl('https://example.com/', '/projets/')).toBe('https://example.com/projets/')
        expect(getPageUrl('https://example.com', '/')).toBe('https://example.com/')
    })
})
