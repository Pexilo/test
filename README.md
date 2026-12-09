Point important d'abord : **OXLint ne lint pas du tout les fichiers `.html`**. Dans un template Angular, l'extension n'affichera rien, quelle que soit la config. C'est justement le « No template linting yet » dont on parlait. Pour tester l'extension, il faut passer par un fichier `.ts`.

## 1. Brancher l'extension

D'après ta capture, tu es sur un IDE JetBrains :
- Installe le plugin **Oxc** depuis le Marketplace.
- Dans les réglages, cherche « Oxc ». Active-le, vérifie qu'il prend bien `node_modules/oxlint` du projet et ton `.oxlintrc.json`.
- Désactive le plugin Biome, sinon les deux vont se superposer.
- Redémarre ou recharge le projet après avoir modifié `.oxlintrc.json`, au moins la première fois.

## 2. Un fichier de test pour l'imbrication

Ajoute temporairement dans `"rules"` :

```json
"max-depth": ["error", { "max": 2 }]
```

Puis crée `src/app/lint-test.ts` :

```ts
export function lintTest(rows: number[][]) {
  for (const row of rows) {
    if (row.length) {
      for (const n of row) {     // profondeur 3 → erreur max-depth
        if (n % 2 === 0) {
          console.log(n);
        }
      }
    }
  }
}
```

Tu devrais voir le soulignement rouge dans l'éditeur.

## 3. Vérifier que les règles Angular remontent aussi

Dans le même fichier :

```ts
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({ selector: 'app-lint-test', template: '' })
export class LintTestComponent implements OnInit {
  constructor(private http: HttpClient) {} // angular/prefer-inject
  ngOnInit() {}                            // angular/no-empty-lifecycle-method
}
```

Si les erreurs `max-depth` apparaissent mais pas les `angular/*`, l'extension tourne bien, mais les JS plugins ne sont pas chargés côté IDE. Dans ce cas, compare avec la CLI.

## 4. Comparer avec la CLI

```sh
npx oxlint src/app/lint-test.ts
```

Si la CLI affiche les erreurs et que l'IDE ne les affiche pas, le problème vient du plugin IDE : mauvais binaire, config non trouvée, ou JS plugins non chargés. Ce n'est pas ta config.

## Et les `@if` / `@for` imbriqués dans le HTML ?

Les règles qui font ça existent côté angular-eslint : `@angular-eslint/template/conditional-complexity` et `cyclomatic-complexity`. Mais elles ont besoin du parser de templates. Dans OXLint, la seule façon de les avoir aujourd'hui, c'est le plugin communautaire `oxlint-plugin-angular-template`. Il signale l'erreur dans le `.ts` du composant, jamais directement dans le `.html`.

Pense à supprimer `lint-test.ts` et la règle `max-depth` une fois le test fait.
