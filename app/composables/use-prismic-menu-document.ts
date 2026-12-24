export async function usePrismicMenuDocument() {
    const { client } = usePrismicRequest()

    const { data } = await useAsyncData('menu-document', () => client.getSingle('menu'), {
        getCachedData: getCachedPayload,
        dedupe: 'defer',
        deep: false,
    })

    return data
}
