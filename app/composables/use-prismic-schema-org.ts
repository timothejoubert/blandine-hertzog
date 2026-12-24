import { asDate, isFilled, type LinkField } from '@prismicio/client'
import { getPageUrl } from '~/utils/url'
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
    if (document.uid === 'a-propos') return 'ProfilePage' // the only page type Google shows as a rich result
    if (document.uid === 'contact') return 'ContactPage'
    return 'WebPage'
}

function getBreadcrumb(items: { name: string, url: string }[]) {
    return {
        '@type': 'BreadcrumbList',
        'itemListElement': items.map(({ name, url }, index) => ({ '@type': 'ListItem', 'position': index + 1, name, 'item': url })),
    }
}

function getLinkUrl(link: LinkField) {
    return isFilled.link(link) ? link.url : undefined
}

export function usePrismicSchemaOrg(document: ReachableDocument, settings?: SettingsDocument['data']) {
    const { site } = useRuntimeConfig().public
    const { path } = useRoute()

    const homeUrl = getPageUrl(site.url, '/')
    const pageUrl = getPageUrl(site.url, document.url || path)
    const identity = { '@id': `${homeUrl}#identity` }
    const description = document.data.meta_description || undefined
    const name = settings?.site_name || site.name

    const webPageType = getWebPageType(document)
    let mainEntity: SchemaOrgNode | undefined
    if (document.type === 'project_page') mainEntity = { '@id': `${pageUrl}#project` }
    else if (webPageType === 'ProfilePage') mainEntity = identity

    const graph: SchemaOrgNode[] = [
        {
            '@type': 'Person',
            ...identity,
            name,
            'jobTitle': settings?.owner_job_title || undefined,
            'description': settings?.owner_description || undefined,
            'image': settings?.owner_image?.url?.split('?')[0],
            'address': settings?.owner_city
                ? {
                    '@type': 'PostalAddress',
                    'addressLocality': settings.owner_city,
                    'addressCountry': settings.owner_country || undefined,
                }
                : undefined,
            'knowsAbout': settings?.owner_skills?.map(skill => skill.name).filter(skill => !!skill),
            'url': homeUrl,
            'email': settings?.email || undefined,
            'sameAs': settings?.socials.map(social => social.external_url).filter(url => !!url),
        },
        {
            '@type': 'WebSite',
            '@id': `${homeUrl}#website`,
            name,
            'description': settings?.site_description || undefined,
            'url': homeUrl,
            'inLanguage': 'fr',
            'publisher': identity,
            // Who made the site, not its content. Same `@id` as the Person node of their own site
            'creator': settings?.creators?.filter(creator => !!creator.name).map((creator) => {
                const url = getLinkUrl(creator.link)

                return {
                    '@type': 'Person',
                    '@id': url && `${getPageUrl(url)}#identity`,
                    'name': creator.name,
                    'jobTitle': creator.job_title || undefined,
                    url,
                }
            }),
        },
        {
            '@type': webPageType,
            '@id': `${pageUrl}#webpage`,
            'url': pageUrl,
            'name': document.data.meta_title || document.data.title || name,
            description,
            'inLanguage': 'fr',
            'datePublished': asDate(document.first_publication_date)?.toISOString(),
            'dateModified': asDate(document.last_publication_date)?.toISOString(),
            'isPartOf': { '@id': `${homeUrl}#website` },
            'about': document.type === 'home_page' ? identity : undefined,
            mainEntity,
        },
    ]

    if (document.type === 'project_page') {
        const { title, image, creation_date, archived, location } = document.data
        const agencies = document.data.agencies?.filter(agency => !!agency.name)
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
                'producer': agencies?.length
                    ? agencies.map(agency => ({ '@type': 'Organization', 'name': agency.name, 'url': getLinkUrl(agency.link) }))
                    : undefined,
                'locationCreated': location ? { '@type': 'Place', 'name': location } : undefined,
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
