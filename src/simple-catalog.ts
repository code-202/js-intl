import { Catalog, CatalogMessages, CatalogStatus } from './catalog.js'
import { AbstractCatalog } from './abstract-catalog.js'

export class SimpleCatalog extends AbstractCatalog {
    private _messages: CatalogMessages

    constructor (locale: string, messages: CatalogMessages, domains: string[] = ['default'], id: string = '') {
        super(locale, domains, id)
        this._messages = messages
    }

    get messages () {
        return this._messages
    }

    get status (): CatalogStatus {
        return 'ready'
    }

    prepare (): Promise<void> {
        return Promise.resolve()
    }
}
