import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type ArchivePageDocumentDataSlicesSlice = CtaSliceSlice | ContactSliceSlice | SimpleTextSliceSlice | ContentSliceSlice

/**
 * Content for Archive Page documents
 */
interface ArchivePageDocumentData {
	/**
	 * Title field in *Archive Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: archive_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Content field in *Archive Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: archive_page.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image field in *Archive Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: archive_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Slice Zone field in *Archive Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: archive_page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ArchivePageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Archive Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: archive_page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Archive Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: archive_page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Archive Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: archive_page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Archive Page document from Prismic
 *
 * - **API ID**: `archive_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ArchivePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ArchivePageDocumentData>, "archive_page", Lang>;

type DefaultPageDocumentDataSlicesSlice = CtaSliceSlice | ContactSliceSlice | ContentSliceSlice | SimpleTextSliceSlice

/**
 * Content for Default page documents
 */
interface DefaultPageDocumentData {
	/**
	 * Title field in *Default page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: default_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Content field in *Default page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: default_page.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image field in *Default page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: default_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Slice Zone field in *Default page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: default_page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<DefaultPageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Default page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: default_page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Default page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: default_page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Default page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: default_page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Default page document from Prismic
 *
 * - **API ID**: `default_page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type DefaultPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<DefaultPageDocumentData>, "default_page", Lang>;

/**
 * Item in *Footer menu → Links*
 */
export interface FooterMenuDocumentDataLinksItem {
	/**
	 * Label field in *Footer menu → Links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer_menu.links[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Internal page field in *Footer menu → Links*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer_menu.links[].internal_page
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	internal_page: prismic.ContentRelationshipField<"default_page"> | prismic.ContentRelationshipField<"home_page"> | prismic.ContentRelationshipField<"project_listing_page"> | prismic.ContentRelationshipField<"archive_page">;
	
	/**
	 * external url field in *Footer menu → Links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer_menu.links[].external_url
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	external_url: prismic.KeyTextField;
}

/**
 * Content for Footer menu documents
 */
interface FooterMenuDocumentData {
	/**
	 * Links field in *Footer menu*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: footer_menu.links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<FooterMenuDocumentDataLinksItem>>;
}

/**
 * Footer menu document from Prismic
 *
 * - **API ID**: `footer_menu`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FooterMenuDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<FooterMenuDocumentData>, "footer_menu", Lang>;

/**
 * Item in *Home page → media*
 */
export interface HomePageDocumentDataMediaItem {
	/**
	 * image field in *Home page → media*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.media[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * video embed field in *Home page → media*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.media[].video_embed
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video_embed: prismic.EmbedField
}

type HomePageDocumentDataSlicesSlice = CtaSliceSlice | ServicesSliceSlice | ProjectFeedSliceSlice | ContentSliceSlice | ContactSliceSlice

/**
 * Content for Home page documents
 */
interface HomePageDocumentData {
	/**
	 * Title field in *Home page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * tagline field in *Home page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.tagline
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tagline: prismic.KeyTextField;
	
	/**
	 * location field in *Home page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.location
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * media field in *Home page*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.media[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	media: prismic.GroupField<Simplify<HomePageDocumentDataMediaItem>>;
	
	/**
	 * Slice Zone field in *Home page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomePageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Home page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: home_page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Home page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: home_page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Home page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Home page document from Prismic
 *
 * - **API ID**: `home_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomePageDocumentData>, "home_page", Lang>;

/**
 * Item in *Menu → links*
 */
export interface MenuDocumentDataLinksItem {
	/**
	 * Label field in *Menu → links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.links[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Internal page field in *Menu → links*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.links[].internal_page
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	internal_page: prismic.ContentRelationshipField<"home_page"> | prismic.ContentRelationshipField<"default_page"> | prismic.ContentRelationshipField<"project_listing_page"> | prismic.ContentRelationshipField<"archive_page">;
	
	/**
	 * External url field in *Menu → links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.links[].external_url
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	external_url: prismic.KeyTextField;
}

/**
 * Content for Menu documents
 */
interface MenuDocumentData {
	/**
	 * Title field in *Menu*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * links field in *Menu*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: menu.links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<MenuDocumentDataLinksItem>>;
}

/**
 * Menu document from Prismic
 *
 * - **API ID**: `menu`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MenuDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<MenuDocumentData>, "menu", Lang>;

type ProjectListingPageDocumentDataSlicesSlice = SimpleTextSliceSlice | CtaSliceSlice | ContactSliceSlice

/**
 * Content for Project listing page documents
 */
interface ProjectListingPageDocumentData {
	/**
	 * Title field in *Project listing page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Content field in *Project listing page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image field in *Project listing page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Slice Zone field in *Project listing page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ProjectListingPageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Project listing page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: project_listing_page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Project listing page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: project_listing_page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Project listing page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_listing_page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Project listing page document from Prismic
 *
 * - **API ID**: `project_listing_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ProjectListingPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ProjectListingPageDocumentData>, "project_listing_page", Lang>;

/**
 * Item in *Projet → Lien*
 */
export interface ProjectPageDocumentDataLinkItem {
	/**
	 * label field in *Projet → Lien*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.link[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * link field in *Projet → Lien*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.link[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

type ProjectPageDocumentDataSlicesSlice = SimpleTextSliceSlice | ContentSliceSlice | CtaSliceSlice

/**
 * Item in *Projet → Agences*
 */
export interface ProjectPageDocumentDataAgenciesItem {
	/**
	 * Nom field in *Projet → Agences*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une ligne par agence
	 * - **API ID Path**: project_page.agencies[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Site de l'agence field in *Projet → Agences*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.agencies[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Projet documents
 */
interface ProjectPageDocumentData {
	/**
	 * Titre field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.title
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *Projet*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.content
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image principale field in *Projet*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.image
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Lien field in *Projet*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.link[]
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	link: prismic.GroupField<Simplify<ProjectPageDocumentDataLinkItem>>;
	
	/**
	 * Slice Zone field in *Projet*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.slices[]
	 * - **Tab**: Contenu
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ProjectPageDocumentDataSlicesSlice>;/**
	 * Titre Google field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Affiché dans Google et l'onglet. 45 caractères max
	 * - **API ID Path**: project_page.meta_title
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description Google field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Résumé affiché dans Google et les partages, 150 caractères max
	 * - **API ID Path**: project_page.meta_description
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Image de partage field in *Projet*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: 1200 × 630 px. Vide : l'image de la page
	 * - **API ID Path**: project_page.meta_image
	 * - **Tab**: SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;/**
	 * Date de réalisation field in *Projet*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.creation_date
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	creation_date: prismic.DateField;
	
	/**
	 * Client field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.client
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	client: prismic.KeyTextField;
	
	/**
	 * Agences field in *Projet*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.agencies[]
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	agencies: prismic.GroupField<Simplify<ProjectPageDocumentDataAgenciesItem>>;
	
	/**
	 * Lieu field in *Projet*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Où le projet a été montré ou installé
	 * - **API ID Path**: project_page.location
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * Autres crédits field in *Projet*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_page.credits
	 * - **Tab**: Fiche technique
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	credits: prismic.RichTextField;/**
	 * Date de publication field in *Projet*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: Classe les projets, du plus récent au plus ancien
	 * - **API ID Path**: project_page.order_date
	 * - **Tab**: Publication
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	order_date: prismic.DateField;
	
	/**
	 * Archivé field in *Projet*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: project_page.archived
	 * - **Tab**: Publication
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	archived: prismic.BooleanField;
}

/**
 * Projet document from Prismic
 *
 * - **API ID**: `project_page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ProjectPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ProjectPageDocumentData>, "project_page", Lang>;

type SettingsDocumentDataSlicesSlice = ContactSliceSlice

/**
 * Item in *Réglages du site → Compétences*
 */
export interface SettingsDocumentDataOwnerSkillsItem {
	/**
	 * Compétence field in *Réglages du site → Compétences*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.owner_skills[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
}

/**
 * Item in *Réglages du site → Réseaux*
 */
export interface SettingsDocumentDataSocialsItem {
	/**
	 * Nom field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.socials[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Adresse du profil field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: https://…
	 * - **API ID Path**: settings.socials[].external_url
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	external_url: prismic.KeyTextField;
	
	/**
	 * Icône field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.socials[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	icon: prismic.SelectField<"instagram" | "facebook" | "x" | "tiktok" | "vimeo" | "behance" | "youtube" | "linkedin">;
	
	/**
	 * Afficher dans la section Contact field in *Réglages du site → Réseaux*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: settings.socials[].show_in_contact_slice
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_in_contact_slice: prismic.BooleanField;
}

/**
 * Item in *Réglages du site → Créateurs du site*
 */
export interface SettingsDocumentDataCreatorsItem {
	/**
	 * Nom field in *Réglages du site → Créateurs du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une ligne par personne
	 * - **API ID Path**: settings.creators[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Métier field in *Réglages du site → Créateurs du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Ex. Développement
	 * - **API ID Path**: settings.creators[].job_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	job_title: prismic.KeyTextField;
	
	/**
	 * Site field in *Réglages du site → Créateurs du site*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.creators[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Réglages du site documents
 */
interface SettingsDocumentData {
	/**
	 * Nom du site field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Mon site
	 * - **API ID Path**: settings.site_name
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	site_name: prismic.KeyTextField;
	
	/**
	 * Description du site field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une phrase, transmise à Google
	 * - **API ID Path**: settings.site_description
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	site_description: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Réglages du site*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.slices[]
	 * - **Tab**: Site
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<SettingsDocumentDataSlicesSlice>;/**
	 * Présentation field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Une phrase : métier, spécialités, ville
	 * - **API ID Path**: settings.owner_description
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_description: prismic.KeyTextField;
	
	/**
	 * Portrait field in *Réglages du site*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: Transmis à Google, pas affiché sur le site
	 * - **API ID Path**: settings.owner_image
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	owner_image: prismic.ImageField<never>;
	
	/**
	 * Métier field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.owner_job_title
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_job_title: prismic.KeyTextField;
	
	/**
	 * Ville field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.owner_city
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_city: prismic.KeyTextField;
	
	/**
	 * Pays field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Code à deux lettres. Ex. FR
	 * - **API ID Path**: settings.owner_country
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner_country: prismic.KeyTextField;
	
	/**
	 * Compétences field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.owner_skills[]
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	owner_skills: prismic.GroupField<Simplify<SettingsDocumentDataOwnerSkillsItem>>;
	
	/**
	 * Email field in *Réglages du site*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.email
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
	
	/**
	 * Réseaux field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.socials[]
	 * - **Tab**: Identité
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	socials: prismic.GroupField<Simplify<SettingsDocumentDataSocialsItem>>;/**
	 * Créateurs du site field in *Réglages du site*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.creators[]
	 * - **Tab**: Crédit du site
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	creators: prismic.GroupField<Simplify<SettingsDocumentDataCreatorsItem>>;
}

/**
 * Réglages du site document from Prismic
 *
 * - **API ID**: `settings`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SettingsDocumentData>, "settings", Lang>;

export type AllDocumentTypes = ArchivePageDocument | DefaultPageDocument | FooterMenuDocument | HomePageDocument | MenuDocument | ProjectListingPageDocument | ProjectPageDocument | SettingsDocument;

/**
 * Item in *ContactSlice → Default → Primary → Body*
 */
export interface ContactSliceSliceDefaultPrimaryBodyItem {
	/**
	 * Title field in *ContactSlice → Default → Primary → Body*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.body[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Content field in *ContactSlice → Default → Primary → Body*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.body[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Primary content in *ContactSlice → Default → Primary*
 */
export interface ContactSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *ContactSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: contact_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * Title field in *ContactSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Body field in *ContactSlice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_slice.default.primary.body[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	body: prismic.GroupField<Simplify<ContactSliceSliceDefaultPrimaryBodyItem>>;
}

/**
 * Default variation for ContactSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContactSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ContactSlice*
 */
type ContactSliceSliceVariation = ContactSliceSliceDefault

/**
 * ContactSlice Shared Slice
 *
 * - **API ID**: `contact_slice`
 * - **Description**: ContactSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSliceSlice = prismic.SharedSlice<"contact_slice", ContactSliceSliceVariation>;

/**
 * Item in *ContentSlice → Default → Primary → columns*
 */
export interface ContentSliceSliceDefaultPrimaryColumnsItem {
	/**
	 * Embed video field in *ContentSlice → Default → Primary → columns*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content_slice.default.primary.columns[].embed
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	embed: prismic.EmbedField
	
	/**
	 * Image field in *ContentSlice → Default → Primary → columns*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content_slice.default.primary.columns[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Text field in *ContentSlice → Default → Primary → columns*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content_slice.default.primary.columns[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * External_url field in *ContentSlice → Default → Primary → columns*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content_slice.default.primary.columns[].external_url
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	external_url: prismic.KeyTextField;
	
	/**
	 * Link label field in *ContentSlice → Default → Primary → columns*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content_slice.default.primary.columns[].link_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	link_label: prismic.KeyTextField;
}

/**
 * Primary content in *ContentSlice → Default → Primary*
 */
export interface ContentSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *ContentSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: content_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * columns field in *ContentSlice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content_slice.default.primary.columns[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	columns: prismic.GroupField<Simplify<ContentSliceSliceDefaultPrimaryColumnsItem>>;
}

/**
 * Default variation for ContentSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContentSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ContentSlice*
 */
type ContentSliceSliceVariation = ContentSliceSliceDefault

/**
 * ContentSlice Shared Slice
 *
 * - **API ID**: `content_slice`
 * - **Description**: ContentSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceSlice = prismic.SharedSlice<"content_slice", ContentSliceSliceVariation>;

/**
 * Primary content in *CtaSlice → Default → Primary*
 */
export interface CtaSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *CtaSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: cta_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * Title field in *CtaSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Link field in *CtaSlice → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_slice.default.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for CtaSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CtaSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CtaSliceSliceDefaultPrimary>, never>;

/**
 * Primary content in *CtaSlice → Minified → Primary*
 */
export interface CtaSliceSliceMinifiedPrimary {
	/**
	 * Spacing field in *CtaSlice → Minified → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: cta_slice.minified.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * Title field in *CtaSlice → Minified → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_slice.minified.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Link field in *CtaSlice → Minified → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_slice.minified.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Minified variation for CtaSlice Slice
 *
 * - **API ID**: `minified`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CtaSliceSliceMinified = prismic.SharedSliceVariation<"minified", Simplify<CtaSliceSliceMinifiedPrimary>, never>;

/**
 * Slice variation for *CtaSlice*
 */
type CtaSliceSliceVariation = CtaSliceSliceDefault | CtaSliceSliceMinified

/**
 * CtaSlice Shared Slice
 *
 * - **API ID**: `cta_slice`
 * - **Description**: CtaSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CtaSliceSlice = prismic.SharedSlice<"cta_slice", CtaSliceSliceVariation>;

/**
 * Item in *ProjectFeedSlice → Default → Primary → Custom projects*
 */
export interface ProjectFeedSliceSliceDefaultPrimaryCustomProjectsItem {
	/**
	 * Project field in *ProjectFeedSlice → Default → Primary → Custom projects*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.custom_projects[].project
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	project: prismic.ContentRelationshipField<"project_page">;
}

/**
 * Primary content in *ProjectFeedSlice → Default → Primary*
 */
export interface ProjectFeedSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl">;
	
	/**
	 * Title field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Automatic projects length field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: Default is 3
	 * - **API ID Path**: project_feed_slice.default.primary.automatic_projects_length
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	automatic_projects_length: prismic.NumberField;
	
	/**
	 * Custom projects field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.custom_projects[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	custom_projects: prismic.GroupField<Simplify<ProjectFeedSliceSliceDefaultPrimaryCustomProjectsItem>>;
	
	/**
	 * Link field in *ProjectFeedSlice → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: project_feed_slice.default.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for ProjectFeedSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectFeedSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ProjectFeedSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ProjectFeedSlice*
 */
type ProjectFeedSliceSliceVariation = ProjectFeedSliceSliceDefault

/**
 * ProjectFeedSlice Shared Slice
 *
 * - **API ID**: `project_feed_slice`
 * - **Description**: ProjectFeedSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProjectFeedSliceSlice = prismic.SharedSlice<"project_feed_slice", ProjectFeedSliceSliceVariation>;

/**
 * Item in *ServicesSlice → Default → Primary → Services*
 */
export interface ServicesSliceSliceDefaultPrimaryServicesItem {
	/**
	 * Title field in *ServicesSlice → Default → Primary → Services*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services_slice.default.primary.services[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Content field in *ServicesSlice → Default → Primary → Services*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services_slice.default.primary.services[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Primary content in *ServicesSlice → Default → Primary*
 */
export interface ServicesSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *ServicesSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: services_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * Title field in *ServicesSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Link label field in *ServicesSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services_slice.default.primary.link_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	link_label: prismic.KeyTextField;
	
	/**
	 * External url field in *ServicesSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services_slice.default.primary.external_url
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	external_url: prismic.KeyTextField;
	
	/**
	 * Internal page field in *ServicesSlice → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services_slice.default.primary.internal_page
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	internal_page: prismic.ContentRelationshipField<"archive_page"> | prismic.ContentRelationshipField<"home_page"> | prismic.ContentRelationshipField<"default_page"> | prismic.ContentRelationshipField<"project_listing_page"> | prismic.ContentRelationshipField<"project_page">;
	
	/**
	 * Services field in *ServicesSlice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: services_slice.default.primary.services[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	services: prismic.GroupField<Simplify<ServicesSliceSliceDefaultPrimaryServicesItem>>;
}

/**
 * Default variation for ServicesSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ServicesSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ServicesSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ServicesSlice*
 */
type ServicesSliceSliceVariation = ServicesSliceSliceDefault

/**
 * ServicesSlice Shared Slice
 *
 * - **API ID**: `services_slice`
 * - **Description**: ServicesSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ServicesSliceSlice = prismic.SharedSlice<"services_slice", ServicesSliceSliceVariation>;

/**
 * Primary content in *SimpleTextSlice → Default → Primary*
 */
export interface SimpleTextSliceSliceDefaultPrimary {
	/**
	 * Spacing field in *SimpleTextSlice → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: none
	 * - **API ID Path**: simple_text_slice.default.primary.spacing
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	spacing: prismic.SelectField<"none" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl", "filled">;
	
	/**
	 * Title field in *SimpleTextSlice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: simple_text_slice.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * content field in *SimpleTextSlice → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: simple_text_slice.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Default variation for SimpleTextSlice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SimpleTextSliceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SimpleTextSliceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *SimpleTextSlice*
 */
type SimpleTextSliceSliceVariation = SimpleTextSliceSliceDefault

/**
 * SimpleTextSlice Shared Slice
 *
 * - **API ID**: `simple_text_slice`
 * - **Description**: SimpleTextSlice
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SimpleTextSliceSlice = prismic.SharedSlice<"simple_text_slice", SimpleTextSliceSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			ArchivePageDocument,
			ArchivePageDocumentData,
			ArchivePageDocumentDataSlicesSlice,
			DefaultPageDocument,
			DefaultPageDocumentData,
			DefaultPageDocumentDataSlicesSlice,
			FooterMenuDocument,
			FooterMenuDocumentData,
			FooterMenuDocumentDataLinksItem,
			HomePageDocument,
			HomePageDocumentData,
			HomePageDocumentDataMediaItem,
			HomePageDocumentDataSlicesSlice,
			MenuDocument,
			MenuDocumentData,
			MenuDocumentDataLinksItem,
			ProjectListingPageDocument,
			ProjectListingPageDocumentData,
			ProjectListingPageDocumentDataSlicesSlice,
			ProjectPageDocument,
			ProjectPageDocumentData,
			ProjectPageDocumentDataLinkItem,
			ProjectPageDocumentDataSlicesSlice,
			ProjectPageDocumentDataAgenciesItem,
			SettingsDocument,
			SettingsDocumentData,
			SettingsDocumentDataSlicesSlice,
			SettingsDocumentDataOwnerSkillsItem,
			SettingsDocumentDataSocialsItem,
			SettingsDocumentDataCreatorsItem,
			AllDocumentTypes,
			ContactSliceSlice,
			ContactSliceSliceDefaultPrimaryBodyItem,
			ContactSliceSliceDefaultPrimary,
			ContactSliceSliceVariation,
			ContactSliceSliceDefault,
			ContentSliceSlice,
			ContentSliceSliceDefaultPrimaryColumnsItem,
			ContentSliceSliceDefaultPrimary,
			ContentSliceSliceVariation,
			ContentSliceSliceDefault,
			CtaSliceSlice,
			CtaSliceSliceDefaultPrimary,
			CtaSliceSliceMinifiedPrimary,
			CtaSliceSliceVariation,
			CtaSliceSliceDefault,
			CtaSliceSliceMinified,
			ProjectFeedSliceSlice,
			ProjectFeedSliceSliceDefaultPrimaryCustomProjectsItem,
			ProjectFeedSliceSliceDefaultPrimary,
			ProjectFeedSliceSliceVariation,
			ProjectFeedSliceSliceDefault,
			ServicesSliceSlice,
			ServicesSliceSliceDefaultPrimaryServicesItem,
			ServicesSliceSliceDefaultPrimary,
			ServicesSliceSliceVariation,
			ServicesSliceSliceDefault,
			SimpleTextSliceSlice,
			SimpleTextSliceSliceDefaultPrimary,
			SimpleTextSliceSliceVariation,
			SimpleTextSliceSliceDefault
		}
	}
}