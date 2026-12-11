# react-mobx-intl
Adaptation of react-intl with dynamic translations resources

## Installation

```
yarn add @code-202/intl mobx@^7
```

The package is ESM only (since 5.0.0) and declares `mobx` as a peer dependency (`^7`).
The application must install `mobx` itself, so that only one copy of mobx ends up in the bundle.
Use `import` syntax: `require('@code-202/intl')` is not supported.

See [CHANGELOG.md](./CHANGELOG.md) for the migration from 4.x.

## Store injection
Launcher and Dialog components use the @code-202/kernel to get the store service with code 'intl-locale'
Add it in your container like this
```
    const localeStore: LocaleStore = new LocaleStore(['fr'])

    localeStore.addCatalog(new RemoteCatalog('fr', kernel.manifest.get('translations/app.fr.json', true), ['app']))

    kernel.container.onInit(() => {
        localeStore.changeLocale('fr').catch((err) => console.error(err))
    })

    kernel.container.add('intl.locale', localeStore)

```
