# Changelog

## 5.0.2

### Fixed

- Le dossier `src/` est désormais publié dans le paquet (ajouté à `files`). Les source maps de `build/` référencent `../src/*` : sans ces fichiers, les outils de débogage et les bundlers (webpack `source-map-loader`) affichaient `Failed to parse source map`.
- Les source maps JavaScript (`build/*.js.map`) embarquent leur contenu (`sourcesContent`) grâce à `inlineSources: true` dans `tsconfig.json`. Le débogage fonctionne sans les sources sur disque.

Aucun changement d'API.

## 5.0.0

### Changed (breaking)

- Le paquet est distribué uniquement en **ESM** (`"type": "module"`). La sortie CommonJS (`build/*.js` en `require`/`exports.*`) n'existe plus : `require('@code-202/intl')` ne fonctionne plus, il faut utiliser `import`.
- Les imports relatifs internes utilisent l'extension `.js` (requis par la résolution `NodeNext`).
- `exports` expose désormais `types`, `import` et `default`, tous pointant vers `build/`.
- `typings` est remplacé par `types` (`build/index.d.ts`) ; `module` pointe aussi vers `build/index.js`.
- `files` limite le paquet publié à `build/`, `README.md`, `CHANGELOG.md` et `LICENSE`.
- `mobx` passe de `dependencies` à **`peerDependencies`** (`^7`). `mobx` reste en `devDependencies` pour le développement et les tests. L'application consommatrice doit installer `mobx` elle-même, à la même version que celle utilisée par `mobx-react`/`mobx-react-lite`.
- `@code-202/loader` passe en `^4.0.1`, version distribuée en ESM. Les imports internes de `@code-202/loader` sont donc ESM.
- Le fichier `build/mobx-intl-provider.*` (artefact obsolète, dont la source avait été supprimée) n'est plus publié. Il n'était pas exporté par `index`.

### Why

Les versions CommonJS faisaient `require('mobx')`. Webpack résolvait alors `mobx/dist/index.js` (CJS) à côté de `mobx/dist/mobx.mjs` (ESM) utilisé par React et mobx-react-lite : deux copies de mobx, chacune avec son propre état de tracking, d'où l'erreur `Cannot set properties of undefined (setting 'NaN')` dans `reportObserved`.

### Migration

- Remplacer tout `require('@code-202/intl')` par `import ... from '@code-202/intl'`.
- Installer `mobx@^7` dans l'application consommatrice (sans changer la version de `mobx-react` / `mobx-react-lite`).

## 4.0.2

- Version précédente (CommonJS, `mobx` en dépendance).
