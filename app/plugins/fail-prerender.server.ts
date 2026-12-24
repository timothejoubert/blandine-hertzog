/**
 * `useAsyncData` keeps its errors to itself: when Prismic refuses a request, the page is rendered with an empty
 * list and `nuxt generate` succeeds. Throwing here makes the route, and so the build, fail before the deployment.
 */
export default defineNuxtPlugin((nuxtApp) => {
    if (!import.meta.prerender) return

    nuxtApp.hook('app:rendered', () => {
        const failure = Object.entries(nuxtApp.payload._errors).find(([, error]) => error)
        if (!failure) return

        const [key, error] = failure
        throw createError({
            status: 500,
            message: `Data "${key}" failed to load: ${error?.message}`,
        })
    })
})
