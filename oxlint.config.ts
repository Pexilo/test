import { defineConfig } from "oxlint";
import angular from "angular-eslint";

// Preset "recommended" d'angular-eslint, renommé @angular-eslint/* -> angular/*
const angularRecommended = Object.fromEntries(
  angular.configs.tsRecommended
    .flatMap((c) => Object.entries(c.rules ?? {}))
    .map(([name, level]) => [name.replace("@angular-eslint/", "angular/"), level]),
);

// Presets templates d'angular-eslint (noms conservés : @angular-eslint/template/*)
const angularTemplate = Object.fromEntries(
  [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility]
    .flatMap((c) => Object.entries(c.rules ?? {})),
);

export default defineConfig({
  plugins: ["typescript"],
  jsPlugins: [
    { name: "angular", specifier: "@angular-eslint/eslint-plugin" },
    "oxlint-plugin-angular-template",
  ],

  // Équivalent de "recommended": false côté Biome : seules les règles listées s'appliquent
  categories: {
    correctness: "off",
    suspicious: "off",
    pedantic: "off",
    perf: "off",
    restriction: "off",
    style: "off",
    nursery: "off",
  },

  rules: {
    // --- Biome: complexity ---
    "typescript/ban-types": "error", // noBannedTypes
    "no-extra-boolean-cast": "error", // noExtraBooleanCast
    "no-useless-catch": "error", // noUselessCatch
    "typescript/no-unnecessary-type-constraint": "error", // noUselessTypeConstraint
    "no-regex-spaces": "error", // noAdjacentSpacesInRegex

    // --- Biome: correctness ---
    "no-const-assign": "error", // noConstAssign
    "no-constant-condition": "error", // noConstantCondition
    "no-empty-character-class": "error", // noEmptyCharacterClassInRegex
    "no-empty-pattern": "error", // noEmptyPattern
    "no-obj-calls": "error", // noGlobalObjectCalls
    "no-inner-declarations": "error", // noInnerDeclarations
    "constructor-super": "error", // noInvalidConstructorSuper
    "no-nonoctal-decimal-escape": "error", // noNonoctalDecimalEscape
    "no-loss-of-precision": "error", // noPrecisionLoss
    "no-self-assign": "error", // noSelfAssign
    "no-setter-return": "error", // noSetterReturn
    "no-case-declarations": "error", // noSwitchDeclarations
    "no-undef": "off", // noUndeclaredVariables : déjà vérifié par le compilateur TypeScript
    "no-unreachable": "error", // noUnreachable
    "no-this-before-super": "error", // noUnreachableSuper
    "no-unsafe-finally": "error", // noUnsafeFinally
    "no-unsafe-optional-chaining": "error", // noUnsafeOptionalChaining
    "no-unused-labels": "error", // noUnusedLabels
    "no-unused-vars": "error", // noUnusedVariables
    "use-isnan": "error", // useIsNan
    "for-direction": "error", // useValidForDirection
    "require-yield": "error", // useYield
    "no-new-native-nonconstructor": "error", // noInvalidBuiltinInstantiation
    "valid-typeof": "error", // useValidTypeof

    // --- Biome: style ---
    "typescript/no-namespace": "error", // noNamespace
    "typescript/prefer-as-const": "error", // useAsConstAssertion
    curly: "off", // useBlockStatements: off
    "prefer-const": "error", // useConst

    // --- Biome: suspicious ---
    "no-async-promise-executor": "error", // noAsyncPromiseExecutor
    "no-ex-assign": "error", // noCatchAssign
    "no-class-assign": "error", // noClassAssign
    "no-compare-neg-zero": "error", // noCompareNegZero
    "no-control-regex": "error", // noControlCharactersInRegex
    "no-debugger": "error", // noDebugger
    "no-duplicate-case": "error", // noDuplicateCase
    "no-dupe-class-members": "error", // noDuplicateClassMembers
    "no-dupe-keys": "error", // noDuplicateObjectKeys
    // noDuplicateParameters : pas d'équivalent Oxlint, TypeScript le refuse déjà à la compilation
    "no-empty": "error", // noEmptyBlockStatements (blocs)
    "no-empty-function": "error", // noEmptyBlockStatements (fonctions)
    "no-empty-static-block": "error", // noEmptyBlockStatements (static blocks)
    "typescript/no-explicit-any": "error", // noExplicitAny
    "typescript/no-extra-non-null-assertion": "error", // noExtraNonNullAssertion
    "no-fallthrough": "error", // noFallthroughSwitchClause
    "no-func-assign": "error", // noFunctionAssign
    "no-global-assign": "error", // noGlobalAssign
    "no-import-assign": "error", // noImportAssign
    "no-misleading-character-class": "error", // noMisleadingCharacterClass
    "typescript/no-misused-new": "error", // noMisleadingInstantiator
    "no-prototype-builtins": "error", // noPrototypeBuiltins
    "no-redeclare": "error", // noRedeclare
    "no-shadow-restricted-names": "error", // noShadowRestrictedNames
    "typescript/no-unsafe-declaration-merging": "error", // noUnsafeDeclarationMerging
    "no-unsafe-negation": "error", // noUnsafeNegation
    "getter-return": "error", // useGetterReturn
    "no-with": "error", // noWith
    "no-var": "error", // noVar

    // --- Angular (angular-eslint recommended) ---
    ...angularRecommended,

    // --- Templates Angular (via oxlint-plugin-angular-template) ---
    ...angularTemplate,
    "@angular-eslint/template/button-has-type": "error",
    "@angular-eslint/template/cyclomatic-complexity": ["error", { maxComplexity: 5 }],
    // Optionnel : conventions de sélecteurs (adapter le préfixe à angular.json)
    // "angular/component-selector": ["error", { type: "element", prefix: "app", style: "kebab-case" }],
    // "angular/directive-selector": ["error", { type: "attribute", prefix: "app", style: "camelCase" }],
  },

  ignorePatterns: [
    "src/generated/**",
    "**/*stub.*",
    "typings/*.d.ts",
    "**/*.mock.ts",
    "**/*mock.ts",
    "**/*.spec.ts",
    "**/*.generated.ts",
    "**/*.enum.ts",
    "**/*.const.ts",
    "src/app/tagging.ts",
  ],
});
