export async function usePrismicSettingsDocument() {
    const { client } = usePrismicRequest()

    const { data } = await useAsyncData('settings-document', () => client.getSingle('settings'), {
        getCachedData: getCachedPayload,
        dedupe: 'defer',
        deep: false,
    })

    return data
}
