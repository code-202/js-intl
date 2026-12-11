import { CatalogStatus, CatalogMessages, CatalogNormalized } from './catalog.js';
import { AbstractCatalog } from './abstract-catalog.js';
export declare class RemoteCatalog extends AbstractCatalog {
    status: CatalogStatus;
    messages: CatalogMessages;
    private _url;
    constructor(locale: string, url: string | (() => string), domains?: string[], id?: string);
    prepare(): Promise<void>;
    normalize(): RemoteCatalogNormalized;
    denormalize(data: RemoteCatalogNormalized): void;
}
export interface RemoteCatalogNormalized extends CatalogNormalized {
    messages?: CatalogMessages;
}
//# sourceMappingURL=remote-catalog.d.ts.map