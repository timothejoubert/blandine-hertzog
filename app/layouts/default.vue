<script  lang="ts" setup>
import themeProperties from '~/assets/scss/export/_themes.module.scss'
import titleFontUrl from '~/assets/fonts/mango-grotesk-variable.woff2?url'
import elementId from '~/constants/element-id'

const route = useRoute()
const isSliceSimulatorRoute = computed(() => route.name === 'slice-simulator')

useRouteTitleFocus()

// Titles wrap differently in the fallback font: loading this one early avoids a layout shift
useHead({
    link: [{ rel: 'preload', as: 'font', type: 'font/woff2', href: titleFontUrl, crossorigin: '' }],
})

// useRuntimeConfig in callOnce create [nuxt] instance unavailable error
// callOnce(async () => {
if (!isSliceSimulatorRoute.value && route.name !== 'prismic-preview') await useFetchPage()
// })

// TODO: use composable tyo get current color theme dictionnary 
const theme = useUiThemeState()
const primaryColor = computed(() => themeProperties[`${theme.value}-color-primary`])

const state = useSplashScreenState()
</script>

<template>
    <template v-if="!isSliceSimulatorRoute">
        <NuxtRouteAnnouncer />
        <ClientOnly>
            <VGridVisualizer />
            <VMediaViewer />
            <NuxtLoadingIndicator :color="primaryColor" />
            <VToast />
        </ClientOnly>

        <a
            :href="`#${elementId.PAGE_CONTENT}`"
            :class="$style['skip-link']"
        >{{ $t('go_to_main_content') }}</a>
        <LazyVSplashScreen v-if="state !== 'disabled'" />
        <VTopBar />
    </template>

    <main
        :id="elementId.PAGE_CONTENT"
        :class="$style.main"
        tabindex="-1"
    >
        <NuxtPage />
        <VCommonSlices />
    </main>

    <LazyVFooter
        v-if="!isSliceSimulatorRoute"
        id="footer"
        data-nosnippet
    />
</template>

<style lang="scss" module>
.main:focus-visible {
    outline: none; // focused by the skip link only
}

.skip-link {
    position: fixed;
    z-index: 102;
    top: rem(12);
    left: var(--gutter);
    padding: rem(8) rem(16);
    background-color: var(--theme-color-primary);
    color: var(--theme-color-on-primary);

    &:not(:focus) {
        overflow: hidden;
        width: 1px;
        height: 1px;
        padding: 0;
        clip-path: inset(50%);
        white-space: nowrap;
    }
}
</style>
