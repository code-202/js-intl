import { CatalogMessages, CatalogStatus } from './catalog.js';
import { AbstractCatalog } from './abstract-catalog.js';
export declare class SimpleCatalog extends AbstractCatalog {
    private _messages;
    constructor(locale: string, messages: CatalogMessages, domains?: string[], id?: string);
    get messages(): CatalogMessages;
    get status(): CatalogStatus;
    prepare(): Promise<void>;
}
//# sourceMappingURL=simple-catalog.d.ts.map