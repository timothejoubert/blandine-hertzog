import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises } from '@vue/test-utils'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { cookie } from '@prismicio/client'

const getByType = vi.hoisted(() => vi.fn())
mockNuxtImport('usePrismicRequest', () => () => ({ client: { getByType }, fetchOptions: { value: {} } }))

const List = defineComponent({
    async setup() {
        const projects = await usePrismicMainProjects()
        return () => h('p', projects.value.map(project => project?.id).join())
    },
})

// A list that stays mounted would keep its data for the next test
enableAutoUnmount(afterEach)

describe('usePrismicMainProjects', () => {
    beforeEach(() => {
        clearNuxtData()
        clearNuxtState()
        document.cookie = `${cookie.preview}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
        getByType.mockReset().mockResolvedValue({ results: [{ id: 'published' }] })
    })

    it('fetches the projects once for every list', async () => {
        await mountSuspended(List)
        const second = await mountSuspended(List)

        expect(second.text()).toBe('published')
        expect(getByType).toHaveBeenCalledOnce()
    })

    it('shows the draft when the Prismic module refreshes the data', async () => {
        const list = await mountSuspended(List)
        getByType.mockResolvedValue({ results: [{ id: 'draft' }] })
        await refreshNuxtData()
        await flushPromises()

        expect(list.text()).toBe('draft')
    })

    it('fetches again on the next page during a preview', async () => {
        const first = await mountSuspended(List)
        first.unmount()
        await flushPromises()
        document.cookie = `${cookie.preview}=${encodeURIComponent('https://example.prismic.io/previews/abc')}; path=/`
        getByType.mockResolvedValue({ results: [{ id: 'draft' }] })
        const second = await mountSuspended(List)

        expect(second.text()).toBe('draft')
    })
})
