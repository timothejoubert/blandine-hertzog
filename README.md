# Blandine Hertzog

Portfolio built with Nuxt 4 and Prismic (repository `blandine-hertzog`).

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

--- 

## Prismic stater roadmap

### Local setup
* Clone skeleton project [Nuxt | Prismic starter](https://github.com/timothejoubert/nuxt-prismic-skeleton)
* Update .env file from .sample.env (PRISMIC_REPOSITORY_NAME)
* Push on your github repo
* Edit the content models with the Prismic CLI (`npx prismic --help`), then regenerate the types with `pnpm type-gen`

### Preprod on netlify
* Login in your Netlify account
* Sync your github repo
* Customize your domain name
* Add your environment variables in "site settings"

### Webhook
If you are creating a Static Website:  
Use Prismic webhook for rebuild the app each time Prismic data is updated. [Prismic tuto](https://prismic.io/docs/webhooks) | [Netlify build hook page](https://app.netlify.com/sites/hugo-tomasi/settings/deploys#build-hooks)


### Preview
Works on the Netlify preprod only. In the Prismic settings, the preview must point to the preprod domain with the path `/prismic-preview`.

### Redirection
* Create netlify.toml file in static folder with specific rules [Netlify tuto](https://docs.netlify.com/routing/redirects/)

---

## Editorial sticky note

* Set image meta date (alt, copyright, dimension...)
* Set data in document meta tab

#### Project specifications
Tags:
- Project tag are filtered by prefixing with 'Project:' or 'Projet:'
