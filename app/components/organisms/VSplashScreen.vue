<script lang="ts" setup>
const state = useSplashScreenState()

const LOCK_CLASS = 'splash-screen-displayed'
const isScrollLocked = computed(() => {
    return state.value === 'pending' || state.value === 'enter' || state.value === 'leave'
})

watch(isScrollLocked, (isLock) => {
    if (!isLock) {
        document.body.classList.remove(LOCK_CLASS)
    }
    else if(isLock && !document.body.classList.contains(LOCK_CLASS)) {
        document.body.classList.add(LOCK_CLASS)
    }
})

useServerHead({
    bodyAttrs: {
        class: {
            [LOCK_CLASS]: isScrollLocked.value
        }
    }
})


// Shown once per session. The page is prerendered with the splash screen: this script hides it before the first paint
const SEEN_KEY = 'splash-screen-seen'
const SEEN_ATTRIBUTE = 'data-splash-screen-seen'
useServerHead({
    script: [{
        innerHTML: `try{if(sessionStorage.getItem('${SEEN_KEY}'))document.documentElement.setAttribute('${SEEN_ATTRIBUTE}','')}catch{}`,
    }],
})
const isSkipped = ref(false)

const scrollToTop = () => {
    if (!isSkipped.value) window.scrollTo({ top: 0 })
}

function onAfterLeave() {
    state.value = 'done'
}

const vTitleTranslate = useTemplateRef<{ slideTop: () => void }>('vTitleTranslate')
const counter = ref(0)
const { pause, resume } = useIntervalFn(
    () => {
        counter.value = counter.value + 1

        if (counter.value >= 3) {
            pause()
            state.value = 'done'
        }
        else {
            vTitleTranslate.value?.slideTop?.()
        }
    }, 
    400 // three steps and the leave transition: the page shows after about 2 seconds
)

const rootStyle = computed(() => {
    if (state.value === 'done') return {}

    return {
        '--v-main-logo-background-position-x': counter.value % 2 ? '-60px' : '60px'
    }
})

onMounted(() => {
    if (document.documentElement.hasAttribute(SEEN_ATTRIBUTE)) {
        pause()
        isSkipped.value = true
        state.value = 'done'
        return
    }

    try {
        sessionStorage.setItem(SEEN_KEY, '1')
    }
    catch {
        // Storage is blocked: the splash screen shows on every page load
    }

    window.scrollTo({ top: 0 })
    state.value = 'enter'
    resume()
})
</script>

<template>
    <Transition
        :name="$style.root"
        :css="!isSkipped"
        @after-leave="onAfterLeave"
        @leave="scrollToTop"
    >
        <div
            v-if="state !== 'done'"
            class="body-lg"
            :style="rootStyle"
            :class="$style.body"
        >
            <VMainLogo
                :class="$style.logo"
                size="100px"
            />
            <div :class="$style.loading">
                <VTitleTranslate
                    ref="vTitleTranslate"
                    class="text-h6"
                    title="Loading"
                />
                <VSpinner
                    :class="$style.spinner"
                    size="32"
                />
            </div>
        </div>
    </Transition>
</template>

 <style lang="scss">
 html:not([data-splash-screen-seen]) body.splash-screen-displayed {
     overflow: hidden;
     max-height: 100vh;
 }
 </style>

<style lang="scss" module>
.root {
    &:global(#{'-enter-active'}),
    &:global(#{'-leave-active'}) {
        transition: opacity 0.8s ease(out-quad) 0.4s, translate 0.8s ease(out-quad) 0.4s;
    }

    &:global(#{'-enter-from'}),
    &:global(#{'-leave-to'}) {
        // opacity: 0;
        translate: 0 -100%;
    }
}

.body {
    position: fixed;
    z-index: 1001;
    display: flex;
    height: 100svh;
    align-items: center;
    justify-content: center;
    background-color: var(--theme-color-background);
    inset: 0;

    :global(html[data-splash-screen-seen]) & {
        display: none;
    }
}

.logo {
    --v-main-logo-size: #{rem(60)};
}

.loading {
    position: absolute;
    right: var(--gutter);
    bottom: var(--gutter);
    display: flex;
    align-items: center;
    gap: rem(12);

    // text-transform: uppercase;
}

.spinner {
    margin-top: -4%;
    opacity: 0.3;
}
</style>
