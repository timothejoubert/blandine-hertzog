# AGENTS.md

Portfolio de Blandine Hertzog, directrice artistique et UX/UI designer (Nuxt 4 +
Prismic). Projet personnel de Timothé. Ce fichier ne contient que ce qui est
propre au site, en complément des conventions de `../home/docs/`.

- Écrire du code : lire `../home/docs/front-conventions.md`,
  `nuxt-conventions.md` et `prismic-conventions.md` (même dossier). Le site est
  antérieur au starter (`../prismic-nuxt-4-starter`) : suivre la convention dans
  le code neuf, sans réécrire l'existant.
- Déboguer Prismic, le rendu, un déploiement ou l'a11y : lire d'abord
  `../home/docs/learnings.md`.

## Branches et déploiement

- Un push sur `main` met en production https://blandinehertzog.com : GitHub
  Actions génère le site et l'envoie en SFTP chez IONOS (Apache).
- L'envoi ne supprime rien sur le serveur : une page retirée de Prismic y reste
  en ligne jusqu'à sa suppression à la main.
- Site statique : une publication Prismic n'apparaît qu'après un build, lancé
  par le webhook `netlify/functions/run-gh-dispatches.mts`.
- Preprod : https://blandine-hertzog.netlify.app. La preview Prismic ne marche
  que là : en production, `toolbar: false` efface ses cookies.

## Vérifier un changement

`pnpm lint`, `pnpm typecheck` et `pnpm test`, puis `pnpm generate`, qui lit le
vrai repository Prismic. `pnpm generate` exige les variables `NUXT_PUBLIC_SITE_*`
de `.env.sample`, sans quoi le sitemap échoue.

`pnpm type-gen` lance `npx prismic gen types`, qu'un agent doit appeler avec
`--task-id` et `--user-intent`.

## Architecture

- Une seule adresse par page, avec slash final, car Apache redirige vers elle.
  Construire les URL absolues avec `getPageUrl()` ; les redirections sont dans
  `public/.htaccess`.
- Toute requête Prismic passe par `usePrismicRequest()` et `getCachedPayload`,
  sinon la preview affiche la version publiée. Un composant qui reçoit un projet
  le lit par un getter (`useProjectUtils(() => props.project)`) pour la même raison.
- `app/plugins/fail-prerender.server.ts` fait échouer le build quand une requête
  échoue, pour ne pas déployer des listes vides.
- Animations : la règle `prefers-reduced-motion` de `_common.scss` couvre le CSS ;
  une animation en JavaScript doit la vérifier avec `usePreferredReducedMotion()`.
- Les données structurées (identité, créateur du site, agences) viennent des
  documents Prismic `settings` et `project_page` : aucune valeur en dur. `client`
  en est exclu, car il contient aussi des écoles et des projets fictifs.

## Notes de version

`typescript` est forcé en 6.0 par un override de `pnpm-workspace.yaml`, qui en
documente la raison : le revoir à chaque mise à jour des dépendances.
