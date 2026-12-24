import type { AllDocumentTypes } from '~~/prismicio-types'
import type { PrismicDocumentType } from '~/types/api'
import { isDynamicDocument, isExistingDocumentType } from '~/utils/prismic/document-type'

export async function usePrismicFetchDocument<T extends AllDocumentTypes>(prismicDocument: PrismicDocumentType | undefined) {
    const route = useRoute()
    const routeUid = route.params?.uid || ''
    const uid = Array.isArray(routeUid) ? routeUid.at(-1) : routeUid // get the last uid when route has subPage

    const dataKey = `page-${prismicDocument}-${uid || 'single-document'}`

    const { client, fetchOptions } = usePrismicRequest()

    const { data, error } = await useAsyncData(dataKey, async () => {
        try {
            if (uid && prismicDocument && isDynamicDocument(prismicDocument)) {
                return await client.getByUID(prismicDocument, uid, fetchOptions.value)
            }
            else if (prismicDocument && isExistingDocumentType(prismicDocument)) {
                return await client.getSingle(prismicDocument, fetchOptions.value)
            }
        }
        catch (error) {
            console.error('Error during Prismic document fetch', error)
            return { data: null }
        }
    }, {
        getCachedData: getCachedPayload,
        dedupe: 'defer',
        deep: false,
    })

    const document = computed(() => data.value as T | null)

    return { document, error }
}
