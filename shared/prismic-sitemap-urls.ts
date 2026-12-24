import { createClient, type Route } from '@prismicio/client'
import { prismicDocumentRoutes } from '../app/constants/prismic-page'

/** Path of every published document that has a page, whether or not another page links to it. */
export async function getPrismicSitemapUrls(repositoryName: string) {
    const client = createClient(repositoryName, { routes: [...prismicDocumentRoutes] as Route[] })
    const documents = await client.dangerouslyGetAll({ lang: '*' })

    return documents.flatMap(({ url }) => url ? [url] : [])
}
