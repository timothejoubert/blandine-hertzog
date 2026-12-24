import { joinURL } from 'ufo'
import { getShareImage } from '~/utils/image/share-image'
import { getPageUrl } from '~/utils/url'
import { getText } from '~/utils/prismic/prismic-rich-field'
import type { ReachableDocument } from '~/types/api'
import type { DefaultPageDocumentData } from '~~/prismicio-types'

export function usePrismicSeoMeta(document: ReachableDocument) {
    const config = useRuntimeConfig()
    const siteName = config.public.site.name
    const siteUrl = config.public.site.url

    const { content, image: documentImage } = document.data as Partial<DefaultPageDocumentData>

    const title = document.data?.meta_title || document.data?.title || siteName
    const description = document.data?.meta_description || getText(content)
    const apiImgUrl = document.data?.meta_image?.url || documentImage?.url

    const generateImg = useImage()
    const imageSize = { width: 1200, height: apiImgUrl ? 630 : 700 } // public/share.jpg is 1200x700
    const shareImage = apiImgUrl ? getShareImage(apiImgUrl, imageSize) : undefined
    const image = shareImage
        ? generateImg(shareImage.src, shareImage.modifiers, { provider: 'imgix' })
        : joinURL(siteUrl, '/share.jpg')

    const { path } = useRoute()

    useSeoMeta({
        ogSiteName: siteName,
        ogType: 'website',
        ogLocale: 'fr_FR',
        ogTitle: title,
        description,
        ogDescription: description,
        twitterDescription: description,
        twitterCard: 'summary_large_image',
        twitterTitle: title,
        ogImage: image,
        ogImageWidth: imageSize.width,
        ogImageHeight: imageSize.height,
        twitterImage: image,
        ogUrl: getPageUrl(siteUrl, document.url || path),
    })
}
