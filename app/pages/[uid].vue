<script lang="ts" setup>
import type { DefaultPageDocument } from '~~/prismicio-types'
import { components } from '~/slices'

const { document, documentData } = await useFetchPage<DefaultPageDocument>('default_page')
</script>

<template>
    <div :id="document?.id">
        <VHeader
            :title="documentData.title"
            :content="documentData.content"
            :media="documentData.image"
        /> 
        <main v-if="documentData.slices?.length">
            <LazySliceZone
                :slices="documentData.slices"
                :components="components"
            />
        </main>
    </div>
</template>