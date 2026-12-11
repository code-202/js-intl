import { BadDenormalizationError } from './catalog.js';
export class AbstractCatalog {
    constructor(locale, domains = ['default'], id = '') {
        this._id = id || locale + '.' + domains.join('.');
        this._locale = locale;
        this._domains = domains;
    }
    get id() {
        return this._id;
    }
    get locale() {
        return this._locale;
    }
    get domains() {
        return this._domains;
    }
    hasDomain(domain) {
        return this.domains.indexOf(domain) >= 0;
    }
    normalize() {
        return {
            id: this.id,
        };
    }
    denormalize(data) {
        if (data.id != this.id) {
            throw new BadDenormalizationError('try to denormalize catalog id ' + data.id + ' in catalog ' + this.id);
        }
    }
}
//# sourceMappingURL=abstract-catalog.js.map