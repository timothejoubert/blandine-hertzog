<script lang="ts" setup>
import type { KeyTextField, RichTextField, RTTextNodeBase } from '@prismicio/client'
import type { RichTextComponents } from '@prismicio/vue'
import { isFilled } from '@prismicio/client'
// import { RichTextNodeType } from '@prismicio/client'

export type VTextContent = string | RichTextField | KeyTextField | null

interface VTextProps {
    tag?: string
    content?: VTextContent
    richTextSerializer?: RichTextComponents | null
}

// Use custom rendered component
// https://prismic.io/docs/fields/rich-text
const props = withDefaults(defineProps<VTextProps>(), {
    richTextSerializer: () => ({ hyperlink: undefined }),
})

const slots = useSlots()
const hasSlot = slots.default?.()

const isString = computed(() => typeof props.content === 'string')

const richTextFilled = computed(() => {
    const isRichText = props.content && typeof props.content !== 'string'
    if (isRichText && isFilled.richText(props.content)) return props.content

    return undefined
})

const flatRichTextContent = computed(() => {
    if (!props.tag || !richTextFilled.value?.length) return

    const spans = (richTextFilled.value?.[0] as RTTextNodeBase)?.spans || []
    if (richTextFilled.value?.length > 1 || spans.length > 0) return

    return (richTextFilled.value?.[0] as { text: string })?.text
})
</script>

<template>
    <component
        :is="tag || 'div'"
        v-if="isString || hasSlot || flatRichTextContent"
        :class="$style.root"
    >
        <slot>{{ flatRichTextContent ? flatRichTextContent : content }}</slot>
    </component>
    <div
        v-else-if="!!richTextFilled?.length"
        :class="$style.root"
    >
        <PrismicRichText
            :field="richTextFilled"
            :components="richTextSerializer || undefined"
        />
    </div>
</template>

<style lang="scss" module>
.root {
    *:first-child {
        margin-top: initial;
    }

    strong {
        font-weight: bold;
    }

    a {
        color: var(--theme-color-primary);

        // text-decoration: underline;
        // text-decoration-thickness: 0.5px;
        // text-underline-offset: 2px;
    }
}
</style>
