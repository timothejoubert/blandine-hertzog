import { prismicDocumentRoutes } from '~/constants/prismic-page'
import type { PrismicDocumentType, ReachableDocument } from '~/types/api'
import { I18N_LOCALES } from '~/constants/i18n'


function findLocalizedPrismicRouteType(routeName: string | undefined, routesNameSeparator?: string) {
    return prismicDocumentRoutes.find((registerPrismicRoute) => {
        const storedName = registerPrismicRoute.name
        if (storedName === routeName) return true

        // match localized route name
        // e.g. 'index___fr' => 'index'
        return routesNameSeparator && I18N_LOCALES.find(locale => {
            return storedName === routeName?.toString().replace(`${routesNameSeparator}${locale}`, '')
        })
    })?.type
}

export async function useFetchPage<T extends ReachableDocument>(type?: PrismicDocumentType) {
    const route = useRoute()

    const config = useRuntimeConfig()
    // Same condition as the i18n strategy of nuxt.config.ts, which @nuxtjs/i18n 10 no longer exposes at runtime
    const routesNameSeparator = I18N_LOCALES.length > 1 ? '___' : undefined

    const internalRouteType = type || findLocalizedPrismicRouteType(route.name?.toString(), routesNameSeparator)

    if (!internalRouteType) {
        throw createError({ message: 'can\'t interpret route name during page fetch', status: 500 })
    }

    const [{ document, error }, settings] = await Promise.all([
        usePrismicFetchDocument<T>(internalRouteType),
        usePrismicSettingsDocument(),
    ])

    if (!document.value || !document.value?.data) {
        throw createError({
            statusCode: 404,
            message: `Can't find page document for ${internalRouteType} ${route.params.uid ? 'with uid ' + route.params.uid : ''}`,
        })
    }
    else if (error.value) {
        throw showError(error.value)
    }

    const currentPage = useCurrentPage()
    currentPage.value = {
        document: document.value,
    }

    usePrismicHead(document.value)
    usePrismicSeoMeta(document.value)
    usePrismicSchemaOrg(document.value, settings.value?.data)

    const siteName = config.public.site.name
    const pageTitle = document.value.data.meta_title || document.value.data.title || siteName
    useHead({
        title: pageTitle.includes(siteName) ? pageTitle : `${pageTitle} | ${siteName}`,
    })

    // Follows a refresh (Prismic preview), and keeps the page on screen when its data is cleared or fails to reload
    const loadedDocument = document.value as T
    const pageDocument = computed(() => document.value?.data ? document.value as T : loadedDocument)

    return {
        document: pageDocument,
        documentData: computed<T['data']>(() => pageDocument.value.data),
        error,
    }
}
