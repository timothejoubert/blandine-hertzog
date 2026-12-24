import { createClient, type Client, type Route } from '@prismicio/client'
import { I18N_LOCALES } from '../../app/constants/i18n'
import { prismicDocumentRoutes } from '../../app/constants/prismic-page'
import { repositoryName } from '../../prismic.config.json'

export async function getSitemap(apiClient: Client, locale?: { multi: boolean, current: string }) {
    const fetchOptions = { pageSize: 60}
    // lang key can't have undefined value
    if (locale?.current) Object.assign(fetchOptions, { lang: locale.current })

    const response = await apiClient.get(fetchOptions)
    
    const urls = response.results?.filter((document) => document?.url).map(d => d.url as string)
    return urls
}

export default defineSitemapEventHandler(async () => {
  const apiClient = createClient(repositoryName, { routes: [...prismicDocumentRoutes] as Route[] })

    if(I18N_LOCALES.length > 1) {
        const urls = await Promise.all(I18N_LOCALES.map(locale => getSitemap(apiClient, { current: locale, multi: true })))
        return urls.flat()
    }

    return getSitemap(apiClient)
})
