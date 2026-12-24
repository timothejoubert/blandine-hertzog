import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import type { ReachableDocument } from '~/types/api'
import type { SettingsDocument } from '~~/prismicio-types'

const project = {
    type: 'project_page',
    uid: 'peugeot',
    url: '/projets/peugeot',
    tags: [],
    data: { title: 'Peugeot', image: {}, archived: false, agencies: [{ name: 'Studio', link: { link_type: 'Any' } }, { name: null, link: {} }], location: 'Lyon' },
} as unknown as ReachableDocument

const getNode = (graph: Record<string, unknown>[], type: string) => graph.find(node => node['@type'] === type)!

async function getGraph(settings: { site_name: string } & Record<string, unknown>, page = project) {
    await mountSuspended(defineComponent({
        setup() {
            usePrismicSchemaOrg(page, settings as SettingsDocument['data'])
            return () => h('div')
        },
    }))

    return await vi.waitFor(() => {
        const script = document.head.querySelector('script[type="application/ld+json"]')
        const graph = JSON.parse(script!.textContent!)['@graph'] as Record<string, unknown>[]
        // The head updates later: until then it still holds the graph of the previous test
        expect(getNode(graph, 'Person').name).toBe(settings.site_name)
        return graph
    })
}

describe('usePrismicSchemaOrg', () => {
    it('reads the identity, the site creators and the agencies from Prismic', async () => {
        const graph = await getGraph({
            site_name: 'Blandine',
            owner_job_title: 'Designer',
            owner_city: 'Lyon',
            owner_country: 'FR',
            owner_skills: [{ name: 'Branding' }, { name: null }],
            socials: [],
            creators: [{ name: 'Dev', job_title: null, link: { link_type: 'Web', url: 'https://example.com' } }, { name: null, link: {} }],
        })

        expect(getNode(graph, 'Person')).toMatchObject({
            jobTitle: 'Designer',
            address: { addressLocality: 'Lyon', addressCountry: 'FR' },
            knowsAbout: ['Branding'],
        })
        expect(getNode(graph, 'WebSite').creator).toEqual([
            { '@type': 'Person', '@id': 'https://example.com/#identity', 'name': 'Dev', 'url': 'https://example.com' },
        ])
        expect(getNode(graph, 'CreativeWork')).toMatchObject({
            producer: [{ '@type': 'Organization', 'name': 'Studio' }],
            locationCreated: { name: 'Lyon' },
        })
    })

    it('declares the about page as the profile of the identity', async () => {
        const about = { type: 'default_page', uid: 'a-propos', url: '/a-propos', data: { title: 'À propos' } } as unknown as ReachableDocument
        const graph = await getGraph({ site_name: 'Profil', socials: [] }, about)

        expect(getNode(graph, 'ProfilePage').mainEntity).toEqual({ '@id': getNode(graph, 'Person')['@id'] })
    })

    it('leaves out the fields a settings document published before them does not have', async () => {
        const graph = await getGraph({ site_name: 'Hertzog', socials: [] })

        expect(getNode(graph, 'Person')).not.toHaveProperty('jobTitle')
        expect(getNode(graph, 'WebSite')).not.toHaveProperty('creator')
    })
})
