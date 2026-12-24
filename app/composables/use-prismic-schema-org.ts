import { getPageUrl } from '~/utils/url'
import { SITE_CREATOR, SITE_OWNER_JOB_TITLE } from '~/constants/schema-org'
import type { ReachableDocument } from '~/types/api'
import type { ProjectPageDocument, SettingsDocument } from '~~/prismicio-types'

type SchemaOrgNode = Record<string, unknown>

/** Outputs a JSON-LD graph; the last call with the same key replaces the previous one. */
function useJsonLd(key: string, graph: SchemaOrgNode[]) {
    useHead({
        script: [{
            key,
            type: 'application/ld+json',
            innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c'),
        }],
    })
}

function getWebPageType(document: ReachableDocument) {
    if (document.type === 'project_listing_page' || document.type === 'archive_page') return 'CollectionPage'
    if (document.uid === 'a-propos') return 'AboutPage'
    if (document.uid === 'contact') return 'ContactPage'
    return 'WebPage'
}

function getBreadcrumb(items: { name: string, url: string }[]) {
    return {
        '@type': 'BreadcrumbList',
        'itemListElement': items.map(({ name, url }, index) => ({ '@type': 'ListItem', 'position': index + 1, name, 'item': url })),
    }
}

export function usePrismicSchemaOrg(document: ReachableDocument, settings?: SettingsDocument['data']) {
    const { site } = useRuntimeConfig().public
    const { path } = useRoute()

    const homeUrl = getPageUrl(site.url, '/')
    const pageUrl = getPageUrl(site.url, document.url || path)
    const identity = { '@id': `${homeUrl}#identity` }
    const description = document.data.meta_description || undefined
    const name = settings?.site_name || site.name

    const graph: SchemaOrgNode[] = [
        {
            '@type': 'Person',
            ...identity,
            name,
            'jobTitle': SITE_OWNER_JOB_TITLE,
            'url': homeUrl,
            'email': settings?.email || undefined,
            'sameAs': settings?.socials.map(social => social.external_url).filter(url => !!url),
        },
        {
            '@type': 'WebSite',
            '@id': `${homeUrl}#website`,
            name,
            'url': homeUrl,
            'inLanguage': 'fr',
            'publisher': identity,
            'creator': SITE_CREATOR,
        },
        {
            '@type': getWebPageType(document),
            '@id': `${pageUrl}#webpage`,
            'url': pageUrl,
            'name': document.data.meta_title || document.data.title || name,
            description,
            'inLanguage': 'fr',
            'datePublished': document.first_publication_date,
            'dateModified': document.last_publication_date,
            'isPartOf': { '@id': `${homeUrl}#website` },
            'about': document.type === 'home_page' ? identity : undefined,
            'mainEntity': document.type === 'project_page' ? { '@id': `${pageUrl}#project` } : undefined,
        },
    ]

    if (document.type === 'project_page') {
        const { title, image, creation_date, archived } = document.data
        const listing = archived ? { name: 'Archives', path: '/archive' } : { name: 'Projets', path: '/projets' }

        // `client` is left out: it also holds schools, tools and fictional briefs
        graph.push(
            {
                '@type': 'CreativeWork',
                '@id': `${pageUrl}#project`,
                'name': title,
                description,
                'url': pageUrl,
                'image': image.url?.split('?')[0],
                'dateCreated': creation_date || undefined,
                'keywords': document.tags.join(', ') || undefined,
                'creator': identity,
            },
            getBreadcrumb([
                { name: 'Accueil', url: homeUrl },
                { name: listing.name, url: getPageUrl(site.url, listing.path) },
                { name: title || document.uid, url: pageUrl },
            ]),
        )
    }

    useJsonLd('schema-org', graph)
}

export function useProjectListSchemaOrg(projects: (ProjectPageDocument | null)[]) {
    const siteUrl = useRuntimeConfig().public.site.url

    useJsonLd('schema-org-projects', [{
        '@type': 'ItemList',
        'itemListElement': projects.filter(project => !!project).map((project, index) => ({
            '@type': 'ListItem',
            'position': index + 1,
            'name': project.data.title,
            'url': getPageUrl(siteUrl, project.url || ''),
        })),
    }])
}
