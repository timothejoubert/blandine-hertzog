export async function usePrismicFooterMenuDocument() {
    const { client } = usePrismicRequest()

    const { data } = await useAsyncData('footer-menu-document', () => client.getSingle('footer_menu'), {
        getCachedData: getCachedPayload,
        dedupe: 'defer',
        deep: false,
    })

    return data
}
