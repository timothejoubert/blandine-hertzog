import type { BuildQueryURLArgs } from '@prismicio/client'
import type { PrismicDocumentType } from '~/types/api'
import type { AllDocumentTypes } from '~~/prismicio-types'
import { generateHashFromObject } from '~/utils/string/generate-hash-from-object'

export type PrismicFetchDocumentsOptions = Partial<BuildQueryURLArgs>

export function usePrismicFetchDocuments<T extends AllDocumentTypes>(
    prismicDocument: PrismicDocumentType, options: PrismicFetchDocumentsOptions = {},
) {
    const hash: string[] = [prismicDocument]
    if (Object.keys(options).length) hash.push(generateHashFromObject(options))
        
    const key = `fetch-documents-${hash.join('-')}`
    const size = options.pageSize || 20

    const { client, fetchOptions } = usePrismicRequest()

    return useAsyncData(key, () => client.getByType<T>(prismicDocument, {
        pageSize: size, // default 20
        ...fetchOptions.value,
        ...options,
    }), {
        getCachedData: getCachedPayload,
        dedupe: 'defer', // wait for the first request to finish before making another request
        deep: false,
        // lazy: true,
        default: () => {
            return {
                page: options.page || 0,
                results_per_page: 0,
                results_size: 0,
                total_results_size: size,
                total_pages: 0,
                next_page: null,
                prev_page: null,
                results: [...Array(size).keys()].map(() => null),
            }
        },
    })
}
