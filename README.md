Le plus simple : un fichier de test qui viole volontairement une règle par ligne. Je l'ai fait tourner avec ta config, et il doit sortir **15 erreurs**.

**1.** Crée `src/app/lint-check.ts` (ce chemin n'est pas dans les `ignorePatterns`) :

```ts
import { Component, OnInit } from '@angular/core'
import { HttpClient } from '@angular/common/http'

// --- Règles Angular ---
@Component({ selector: 'app-lint-check', template: '', standalone: false })
export class LintCheck implements OnInit {
  constructor(private http: HttpClient) {}
  ngOnInit() {}
}

// --- Règles TS / JS de l'entreprise ---
export function lintCheck(value: any, list: number[]) {
  var old = 1
  let neverReassigned = 2
  const unused = 3
  if (value == NaN) {
  }
  if (typeof value === 'strnig') {
    debugger
  }
  const obj = { a: 1, a: 2 }
  try {
    JSON.parse(value)
  } catch (e) {
    throw e
  }
  const re = /a   b/
  return [old, neverReassigned, obj, re, list]
}
```

**2.** Lance :

```sh
npx oxlint src/app/lint-check.ts
```

**3.** Tu dois obtenir ces 15 erreurs :

| Ligne | Règle | Règle Biome d'origine |
|---|---|---|
| 5 | `angular/prefer-standalone` | (Angular) |
| 7 | `angular/prefer-inject` | (Angular) |
| 8 | `angular/no-empty-lifecycle-method` | (Angular) |
| 8 | `no-empty-function` | noEmptyBlockStatements |
| 12 | `typescript/no-explicit-any` | noExplicitAny |
| 13 | `no-var` | noVar |
| 14 | `prefer-const` | useConst |
| 15 | `no-unused-vars` | noUnusedVariables |
| 16 | `use-isnan` | useIsNan |
| 16 | `no-empty` | noEmptyBlockStatements |
| 18 | `valid-typeof` | useValidTypeof |
| 19 | `no-debugger` | noDebugger |
| 21 | `no-dupe-keys` | noDuplicateObjectKeys |
| 24 | `no-useless-catch` | noUselessCatch |
| 27 | `no-regex-spaces` | noAdjacentSpacesInRegex |

L'IDE souligne `{ a: 1, a: 2 }` et `'strnig'` avant même qu'OXLint tourne : ce sont des erreurs de compilation TypeScript. Ça ne gêne pas le test.

**Comment lire le résultat :**
- **Les 15 erreurs sont là** : la config fonctionne, règles Angular comprises.
- **Seules les règles Angular manquent** : le JS plugin n'est pas chargé. Vérifie que `angular-eslint` et `@angular-eslint/eslint-plugin` sont bien installés.
- **Erreur au chargement de la config** : il reste probablement un `.oxlintrc.json` à côté de `oxlint.config.ts`.

**4.** Ouvre ensuite le fichier dans l'IDE : tu dois voir les mêmes soulignements. Si la CLI trouve les 15 erreurs mais pas l'IDE, le problème vient du plugin Oxc de l'IDE, pas de ta config.

Supprime `lint-check.ts` une fois le test terminé.
