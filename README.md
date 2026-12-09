Voici ce que je suivrais, classé par importance. J'ai revérifié l'état des issues et PR aujourd'hui. Il y a du nouveau depuis ce matin : un chantier a été ouvert le 3 décembre pour Vue, Svelte et Astro, et il pose les fondations dont Angular aura besoin.

## Les dépôts

| Dépôt | Pourquoi |
|---|---|
| [oxc-project/oxc](https://github.com/oxc-project/oxc) | Le cœur : OXLint, OXFMT, language plugins |
| [oxc-project/oxc-intellij-plugin](https://github.com/oxc-project/oxc-intellij-plugin) | Le plugin de ton IDE, c'est lui qui décidera de l'affichage dans les `.html` |
| [oxc-project/tsrs](https://github.com/oxc-project/tsrs) | Le moteur des règles typées et des « content mappers » sur les fichiers de framework. À regarder si un mapper Angular apparaît un jour |
| [angular-eslint/angular-eslint](https://github.com/angular-eslint/angular-eslint) | Les règles elles-mêmes et leurs presets |
| [MerlinMoos/oxlint-plugin-angular-template](https://github.com/MerlinMoos/oxlint-plugin-angular-template) | Le contournement actuel pour les templates |

`oxc-project/oxc` est très actif, plusieurs dizaines de PR par jour. Ne fais pas « Watch → All activity » dessus. Fais **Watch → Custom → Releases**, et abonne-toi aux issues ci-dessous une par une avec le bouton « Subscribe ».

## Les issues à suivre en priorité

1. **[#30721](https://github.com/oxc-project/oxc/issues/30721), chantier « Linting Vue, Svelte, and Astro files »**. C'est le plus actif (mis à jour aujourd'hui). Angular n'y est pas, mais la phase 2 construit exactement ce qu'il faut : la config `languagePlugins` (item 7) et l'exécution des règles des JS plugins sur l'AST d'un framework (item 8). Quand ces deux points seront cochés, un plugin de langage Angular deviendra possible.
2. **[#23207](https://github.com/oxc-project/oxc/issues/23207), plan d'implémentation des Language Plugins**, avec ses sous-issues :
   - [#23208](https://github.com/oxc-project/oxc/issues/23208) : forme de l'API ;
   - [#23209](https://github.com/oxc-project/oxc/issues/23209) : chargement et choix des fichiers, crucial pour distinguer un `.html` Angular d'un HTML ordinaire ;
   - [#23210](https://github.com/oxc-project/oxc/issues/23210) : sources virtuelles et diagnostics remappés ;
   - [#23211](https://github.com/oxc-project/oxc/issues/23211) : règles typées ;
   - [#23212](https://github.com/oxc-project/oxc/issues/23212) : règles JS sur l'AST natif ;
   - [#23213](https://github.com/oxc-project/oxc/issues/23213) : performance et cache.
3. **[Discussion #21936](https://github.com/oxc-project/oxc/discussions/21936), la RFC des language plugins.** C'est là qu'ont été discutés les `.html` Angular et le fait que les templates inline sont exclus de la v1.

## Les PR à surveiller

- **[#24597](https://github.com/oxc-project/oxc/pull/24597)** : phase 1 de l'API `languagePlugins`. Ouverte, mais ne contient que la config, pas le pipeline.
- **[#24262](https://github.com/oxc-project/oxc/pull/24262)** : parseurs JS custom (`languageOptions.parser`). Fermée en octobre, les mainteneurs ont dit qu'ils y reviendraient début 2027. À surveiller si elle est rouverte ou remplacée. La PR liée [#26236](https://github.com/oxc-project/oxc/pull/26236) branche les règles typées sur ces fichiers.

## Le reste, sur un rythme plus lent

- [#20373](https://github.com/oxc-project/oxc/issues/20373) et [#19918](https://github.com/oxc-project/oxc/issues/19918) : `languageOptions.parser` et le jalon 3 des JS plugins. Ce serait l'autre voie pour faire tourner `@angular-eslint/template-parser`.
- [#19398](https://github.com/oxc-project/oxc/issues/19398) : presets et configuration en masse. Si ça arrive, tu pourras faire `extends` du recommended d'angular-eslint sans l'astuce `oxlint.config.ts`.
- [#15761](https://github.com/oxc-project/oxc/issues/15761) : support Vue. C'est le cas pilote : tout ce qui marche pour Vue arrivera à Angular après.
- La page [oxc.rs/compatibility](https://oxc.rs/compatibility) : le jour où la ligne Angular n'indique plus « No template linting yet », c'est le signal.

## Les flux RSS

- `https://github.com/oxc-project/oxc/releases.atom` : une release d'OXLint par semaine environ. Cherche « language plugin », « languagePlugins » ou « Angular » dans les notes.
- `https://github.com/oxc-project/oxc-intellij-plugin/releases.atom`
- `https://github.com/angular-eslint/angular-eslint/releases.atom`
- `https://github.com/MerlinMoos/oxlint-plugin-angular-template/releases.atom` (si l'auteur publie des releases GitHub, sinon surveille le paquet sur npm)

## Quand retester

Garde une branche avec `lint-check.ts` et le duo `tpl-check.ts` / `tpl-check.html`, et relance `npx oxlint src/app/` dans trois cas :
- les items 7 et 8 de #30721 sont cochés ;
- `languagePlugins` apparaît dans les notes de release ou la doc d'OXLint ;
- un paquet « language plugin » pour Angular est publié.

Je peux aussi créer une tâche planifiée, par exemple chaque lundi matin, qui relit ces issues, PR et notes de release et te résume ce qui a bougé pour Angular.

Tu veux que je crée cette tâche planifiée hebdomadaire ?
