Config loads fine. Sending the updated file.

Oui pour vérifier le contenu des templates HTML, mais d'une façon détournée : OXLint n'ouvre jamais les `.html` lui-même. Le plugin communautaire `oxlint-plugin-angular-template` contourne ça. Je l'ai testé avec Angular/angular-eslint 22.8.0 et ta config, et ça fonctionne : les erreurs des `.html` remontent bien.

**Comment ça marche.** Pour chaque `@Component`, le plugin lit le `template` inline ou le fichier `templateUrl`. Il le passe aux règles `@angular-eslint/template/*`, puis affiche l'erreur **dans le `.ts`**, sur la ligne `templateUrl`, avec la position dans le HTML entre parenthèses. Dans l'IDE, le soulignement apparaît donc dans le composant, pas dans le `.html`.

## Installation

```sh
npm i -D oxlint-plugin-angular-template @angular-eslint/eslint-plugin-template @angular-eslint/template-parser
```

Le nouveau `oxlint.config.ts` ajoute le plugin et active les presets officiels `templateRecommended` et `templateAccessibility`, plus deux règles :
- `button-has-type` ;
- `cyclomatic-complexity` (max 5) : c'est elle qui détecte les `@if` / `@for` imbriqués. `conditional-complexity`, elle, mesure la complexité d'une seule condition (`a && b || c`), pas l'imbrication.

## Test

`src/app/tpl/tpl-check.html` :

```html
<div *ngIf="show">
  <button (click)="go()">Go</button>
  <input ([ngModel])="name" />
  <img src="a.png" />
</div>
@if (a) {
  @if (b) {
    @for (x of list; track x) {
      <span>{{ x }}</span>
    }
  }
}
```

`src/app/tpl/tpl-check.ts` :

```ts
import { Component } from '@angular/core'

@Component({ selector: 'app-tpl-check', templateUrl: './tpl-check.html' })
export class TplCheck {
  show = true
  a = true
  b = true
  name = ''
  list = [1, 2]
  go() {
    return 1
  }
}
```

```sh
npx oxlint src/app/tpl/
```

Résultat attendu :

```
tpl-check.ts:3:54: error @angular-eslint/template(alt-text) ... (./tpl-check.html:4:3)
tpl-check.ts:3:54: error @angular-eslint/template(banana-in-box) ... (./tpl-check.html:3:10)
tpl-check.ts:3:54: error @angular-eslint/template(button-has-type) ... (./tpl-check.html:2:3)
tpl-check.ts:3:54: error @angular-eslint/template(prefer-control-flow) ... (./tpl-check.html:1:7)
```

Pour voir l'imbrication remonter, mets temporairement `maxComplexity: 2` : tu auras `cyclomatic-complexity` sur les lignes 7 et 8 du HTML.

## Limites à connaître

- **Pas d'autofix** pour les fichiers `templateUrl`, seulement pour les templates inline.
- **Pas d'erreur dans le `.html` lui-même** : il faut regarder dans le `.ts` du composant.
- **Plus lent que le reste** : le plugin fait tourner ESLint et le parser Angular en coulisses, donc il ralentit le lint des composants.
- **Projet très jeune** (v0.1.2, maintenu par une seule personne). Pour un projet d'entreprise, je le testerais sur une branche avant de l'imposer à toute l'équipe.
