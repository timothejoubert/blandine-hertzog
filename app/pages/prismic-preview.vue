<script lang="ts" setup>
useSeoMeta({ title: 'Prismic Preview', robots: 'noindex, nofollow' })

// `usePrismicPreview` reads the token and the document id from the URL once mounted. On a statically generated
// page, Nuxt hydrates on the prerendered path (without query) and restores the real URL, query included,
// only after hydration: resolving the preview before that finds no token and redirects to the home.
const isReady = ref(false)
onNuxtReady(() => {
    isReady.value = true
})
</script>

<template>
    <div :class="$style.root">
        <p
            class="text-h5"
            role="status"
        >
            {{ $t('preview_loading') }}
        </p>
        <VPrismicPreviewResolver v-if="isReady" />
    </div>
</template>

<style lang="scss" module>
.root {
    display: grid;
    min-height: 50svh;
    place-items: center;
}
</style>
