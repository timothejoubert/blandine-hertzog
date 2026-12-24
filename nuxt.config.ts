import svgLoader from 'vite-svg-loader'
import { withTrailingSlash } from 'ufo'
import type { Route } from '@prismicio/client'
import { repositoryName } from './prismic.config.json'
import { version } from './package.json'
import { I18N_DEFAULT_LOCALE, I18N_LOCALES } from './app/constants/i18n'
import { prismicDocumentRoutes } from './app/constants/prismic-page'
import { PREVIEW_PATH } from './app/constants/prismic-preview'
import { getPrismicSitemapUrls } from './shared/prismic-sitemap-urls'

const isProd = process.env.NUXT_PUBLIC_SITE_ENV === 'production'

export default defineNuxtConfig({
    modules: [
        '@nuxt/image',
        '@nuxtjs/prismic',
        '@nuxt/eslint',
        '@vueuse/nuxt',
        '@nuxt/icon',
        '@nuxtjs/i18n',
        '@nuxtjs/robots',
        '@nuxtjs/sitemap',
    ],
    plugins: [],
    components: [
        '~/components/atoms',
        '~/components/molecules',
        '~/components/organisms',
    ],
    devtools: { enabled: true },
    app: {
        layoutTransition: false, // Prevent issue with layout without root element
        head: {
            htmlAttrs: {
                lang: I18N_DEFAULT_LOCALE,
                class: 'app',
            },
            bodyAttrs:{
                id: 'body',
            },
            link: [
                { rel: 'icon', href: '/favicon.svg' },
                { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
                { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
                { rel: 'manifest', href: '/site.webmanifest' },
                { rel: 'mask-icon', href: '/safari-pinned-tab.svg', color: '#fff' },
            ],
            script: [
                isProd ? undefined : {
                    src: `https://static.cdn.prismic.io/prismic.js?new=true&repo=${repositoryName}`,
                    async: true,
                    defer: true,
                },
            ],
        },
    },
    css: ['~/assets/scss/main.scss'],
    runtimeConfig: {
        github: {
            repo: '',
            userToken: '',
        },
        prismic: {
            webhookPassword: '',
        },
        public: {
            version,
            site: {
                name: 'Blandine hertzog staging',
                url: '',
                env: '',
            },
            featureFlag: {
                splashScreen: '0',
            },
        },
    },
    ignore: [
        'assets/backup/**',
    ],
    site: {
        trailingSlash: true, // the server redirects to the URL with a slash
    },
    experimental: {
        defaults: {
            nuxtLink: { trailingSlash: 'append' },
        },
        payloadExtraction: false, // Page prerendering don't need payload to keep data persistant between SSR and client
        asyncContext: true,
        appManifest: false, // We don't need client route rules for now, and Nuxt makes an extra request to get them.
    },
    compatibilityDate: '2025-07-15',
    nitro: {
        compressPublicAssets: true,
        minify: true,
        prerender: {
            // crawlLinks: true, // enabled by default with nuxt generate, not required
            routes: ['/', '/llms.txt'] // add any routes to prerender (usefull for sitemap generation)
        },
        routeRules: {
            '/**': {
                prerender: true, // pre-rendered at build time
                ssr: true, // when prerendered, it will have the full html of the page present, not an empty div
                isr: true, //  generated on demand once until next deployment, cached on CDN
                headers: {
                    // 'Access-Control-Allow-Origin': 'Same-Origin \'self\' \'http://localhost:3000\' \'https://i.ytimg.com\'',
                    'Access-Control-Allow-Origin': '*',
                    // https://web.dev/articles/floc?hl=fr#can_websites_opt_out_of_being_included_in_the_floc_computation
                    'Permissions-Policy': 'interest-cohort=()',
                    // Hardening client security policies
                    // https://developer.mozilla.org/fr/docs/Web/HTTP/CSP
                    'Content-Security-Policy': [
                        // Only allows these iframe origins
                        'frame-src \'self\' https://blandine-hertzog.prismic.io *.youtube-nocookie.com *.youtube.com *.vimeo.com',
                        // Only allows these script origins
                        'script-src \'self\' \'unsafe-inline\' https://html2canvas.hertzen.com https://prismic.io https://static.cdn.prismic.io *.youtube.com *.youtube-nocookie.com',
                        // Only allows these images origins
                        // "img-src 'self' 'unsafe-inline' *.googleapis.com *.gstatic.com",
                    ].join('; '),
                },
            },
            [PREVIEW_PATH]: {
                prerender: false,
                ssr: false, // Client-Side rendered
                robots: false,
            },
            '/slice-simulator': {
                prerender: false,
                ssr: false, // Client-Side rendered
                robots: false,
            },
        },
    },
    typescript: {
        // TS 6+ no longer auto-includes every @types package — nuxt.config.ts needs Node's `process` types.
        nodeTsConfig: {
            compilerOptions: {
                types: ['node'],
            },
        },
    },
    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: '@use "assets/scss/_resources.scss" as *;',
                    quietDeps: true,
                },
            },
        },
        plugins: [
            // https://github.com/jpkleemans/vite-svg-loader?tab=readme-ov-file#setup
            svgLoader({
                svgoConfig: {
                    multipass: true,
                    plugins: [
                        {
                            name: 'preset-default',
                            params: {
                                overrides: {
                                    removeTitle: false,
                                    // viewBox is required to resize SVGs with CSS.
                                    // @see https://github.com/svg/svgo/issues/1128
                                    removeViewBox: false,
                                },
                            },
                        },

                    ],
                },
                defaultImport: 'url',
            }),
        ],
    },
    // https://eslint.nuxt.com/packages/module
    eslint: {
        config: {
            // Never applied to this codebase so far: turning it on means reformatting every file
            stylistic: false,
        },
    },
    // https://i18n.nuxtjs.org/docs/getting-started
    i18n: {
        // strategy: 'prefix_except_default',
        strategy: I18N_LOCALES.length > 1 ? 'prefix_except_default' : 'no_prefix',
        detectBrowserLanguage: false,
        defaultLocale: I18N_DEFAULT_LOCALE,
        locales: I18N_LOCALES.map(locale => ({
            code: locale,
            file: `nuxt.${locale}.json`,
        })),
        compilation: {
            strictMessage: false, // Allow value to include HTML
        },
    },
    // https://nuxt.com/modules/icon#usage
    icon: {
        componentName: 'NuxtIcon',
        class: '',
        fallbackToApi: false,
        localApiEndpoint: '/_nuxt_icon',
        customCollections: [
            {
                normalizeIconName: false,
                prefix: 'icon',
                dir: './app/assets/images/icons',
            },
        ],
    },
    // https://image.nuxt.com/get-started/configuration
    image: {
        // Every image comes from Prismic, served by imgix
        provider: 'imgix',
        imgix: {
            baseURL: '',
        },
        quality: 75,
        // https://image.nuxt.com/get-started/configuration#screens
        screens: {
            xs: 375,
            sm: 480,
            vl: 1280, // initially xl
            xl: 1440,
            xxl: 1600,
            hd: 1920,
            qhd: 2500,
        },
        // An array is merged with the default [1, 2] and adds 2x candidates to every srcset
        // @ts-expect-error typed as an array only
        densities: '1',
        presets: {
            default: {
                sizes: 'xs:100vw md:100vw lg:100vw xl:100vw hd:100vw qhd:100vw',
            },
        },
    },
    prismic: {
        endpoint: repositoryName,
        preview: PREVIEW_PATH,
        toolbar: !isProd,
        clientConfig: {
            routes: prismicDocumentRoutes as unknown as Route[],
        },
    },
    robots: {
        // enabled: false, // Enabled will prevent to generate sitemap urls
        // provide simple disallow rules for all robots `user-agent: *`
        disallow: ['/slice-simulator', '/prismic-preview'],
    },
    // https://www.nuxtseo.com/sitemap/getting-started/installation
    sitemap: {
        urls: () => getPrismicSitemapUrls(repositoryName),
        exclude: ['/slice-simulator', `${PREVIEW_PATH}/**`, '/404', '/200'],
    },
    hooks: {
        // The crawler only follows links: a document linked from no page is still reachable by its URL
        'nitro:config': async (nitroConfig) => {
            const urls = await getPrismicSitemapUrls(repositoryName)
            nitroConfig.prerender ??= {}
            nitroConfig.prerender.routes = [...(nitroConfig.prerender.routes ?? []), ...urls.map(url => withTrailingSlash(url))]
        },
    },
})