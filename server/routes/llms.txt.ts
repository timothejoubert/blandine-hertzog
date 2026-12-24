import { createClient, type Route } from '@prismicio/client'
import { prismicDocumentRoutes } from '../../app/constants/prismic-page'
import { getPageUrl } from '../../app/utils/url'
import { repositoryName } from '../../prismic.config.json'
import type { AllDocumentTypes } from '../../prismicio-types'

export default defineEventHandler(async (event) => {
    const { public: { site } } = useRuntimeConfig(event)
    const client = createClient<AllDocumentTypes>(repositoryName, { routes: [...prismicDocumentRoutes] as Route[] })

    const [settings, home, listing, archive, pages, projects] = await Promise.all([
        client.getSingle('settings'),
        client.getSingle('home_page'),
        client.getSingle('project_listing_page'),
        client.getSingle('archive_page'),
        client.getAllByType('default_page'),
        client.getAllByType('project_page', {
            orderings: { field: 'my.project_page.creation_date', direction: 'desc' },
        }),
    ])

    const toLink = ({ url, data }: typeof home | typeof listing | typeof archive | typeof pages[number] | typeof projects[number]) => {
        const description = data.meta_description?.replace(/\s+/g, ' ').trim()
        return `- [${data.title}](${getPageUrl(site.url, url || '')})${description ? `: ${description}` : ''}`
    }

    const toProjectLink = (project: typeof projects[number]) => {
        const { agencies, creation_date } = project.data
        const facts = [
            creation_date?.slice(0, 4),
            project.tags.join(', '),
            agencies.flatMap(({ name }) => name ? [`agence ${name}`] : []).join(', '),
        ].filter(fact => !!fact)

        return `${toLink(project)}${facts.length ? ` (${facts.join(' ; ')})` : ''}`
    }

    const { owner_description, owner_skills } = settings.data
    const skills = owner_skills.flatMap(({ name }) => name ? [name] : [])

    setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')

    return [
        `# ${settings.data.site_name || site.name}`,
        '',
        `> ${home.data.meta_description || listing.data.meta_description}`,
        '',
        ...(owner_description ? [owner_description, ''] : []),
        ...(skills.length ? [`Compétences : ${skills.join(', ')}`, ''] : []),
        '## Pages',
        '',
        ...[home, listing, ...pages, archive].map(toLink),
        '',
        '## Projets',
        '',
        ...projects.filter(({ data }) => !data.archived).map(toProjectLink),
        '',
        '## Projets archivés',
        '',
        ...projects.filter(({ data }) => data.archived).map(toProjectLink),
        '',
        '## Contact',
        '',
        `- Email : ${settings.data.email}`,
        ...settings.data.socials.map(({ label, external_url }) => `- ${label} : ${external_url}`),
        '',
    ].join('\n')
})
