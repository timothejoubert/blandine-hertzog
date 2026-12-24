import { asDate, createClient, type Route } from '@prismicio/client'
import { prismicDocumentRoutes } from '../app/constants/prismic-page'

/** Path and last publication of every published document that has a page, whether or not another page links to it. */
export async function getPrismicSitemapUrls(repositoryName: string) {
    const client = createClient(repositoryName, { routes: [...prismicDocumentRoutes] as Route[] })
    const documents = await client.dangerouslyGetAll({ lang: '*' })

    // Prismic writes the offset as +0000, which the sitemap module drops as invalid
    return documents.flatMap(({ url, last_publication_date }) => url ? [{ loc: url, lastmod: asDate(last_publication_date)?.toISOString() }] : [])
}
