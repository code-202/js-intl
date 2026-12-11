import { AbstractCatalog } from './abstract-catalog.js';
export class SimpleCatalog extends AbstractCatalog {
    constructor(locale, messages, domains = ['default'], id = '') {
        super(locale, domains, id);
        this._messages = messages;
    }
    get messages() {
        return this._messages;
    }
    get status() {
        return 'ready';
    }
    prepare() {
        return Promise.resolve();
    }
}
//# sourceMappingURL=simple-catalog.js.map