import { makeObservable, observable, action, computed, reaction, autorun } from 'mobx';
import { BadLocaleCatalogError, UnknownLocaleError } from './catalog.js';
import { MultipleCatalog } from './multiple-catalog.js';
import { createIntl, createIntlCache } from '@formatjs/intl';
export class LocaleStore {
    constructor(locales) {
        this._status = 'waiting';
        this._locale = '';
        this._messages = {};
        this._disposer = null;
        this.catalogs = [];
        makeObservable(this, {
            _status: observable,
            _locale: observable,
            _messages: observable,
            domains: computed,
            activeDomains: computed,
            locale: computed,
            status: computed,
            messages: computed,
            add: action,
        });
        for (const locale of locales) {
            if (this.getCatalog(locale) === null) {
                this.catalogs.push(new MultipleCatalog(locale));
            }
        }
        this._intlCache = createIntlCache();
        this._intl = this.buildIntl();
        autorun(() => {
            this._intl = this.buildIntl();
        });
    }
    get locale() {
        return this._locale;
    }
    get status() {
        return this._status;
    }
    get messages() {
        return this._messages;
    }
    get intl() {
        return this._intl;
    }
    add(catalog, soft = false) {
        return new Promise((resolve, reject) => {
            const mc = this.getCatalog(catalog.locale);
            if (mc) {
                mc.add(catalog, soft).then(() => {
                    resolve();
                }).catch((err) => {
                    reject(err);
                });
            }
            else {
                throw new BadLocaleCatalogError('bad locale, ' + catalog.locale + ' is not managed by this store');
            }
        });
    }
    changeLocale(locale) {
        return new Promise((resolve, reject) => {
            if (this._disposer) {
                this._disposer();
            }
            const catalog = this.getCatalog(locale);
            if (!catalog) {
                throw new UnknownLocaleError('bad locale, ' + locale + ' is not managed by this store');
            }
            action(() => this._status = 'updating')();
            catalog.prepare().then(() => {
                action(() => {
                    this._locale = catalog.locale;
                    this._messages = catalog.messages;
                    this._status = 'ready';
                })();
                resolve();
            }).catch((err) => {
                action(() => this._status = 'error')();
                reject(err);
            });
            this._disposer = reaction(() => catalog.messages, (messages) => {
                action(() => this._messages = messages)();
            });
        });
    }
    getCatalog(locale) {
        for (const catalog of this.catalogs) {
            if (catalog.locale === locale) {
                return catalog;
            }
        }
        return null;
    }
    getCatalogsByDomain(domain) {
        const mc = this.getCatalog(this.locale);
        if (mc) {
            return mc.getCatalogsByDomain(domain);
        }
        return [];
    }
    get domains() {
        const mc = this.getCatalog(this.locale);
        if (mc) {
            return mc.domains;
        }
        return [];
    }
    hasDomain(domain) {
        return this.domains.indexOf(domain) >= 0;
    }
    get activeDomains() {
        const activeDomains = [];
        for (const domain of this.domains) {
            const catalogs = this.getCatalogsByDomain(domain);
            let ready = true;
            for (const c of catalogs) {
                if (c.status !== 'ready') {
                    ready = false;
                }
            }
            if (ready) {
                activeDomains.push(domain);
            }
        }
        return activeDomains;
    }
    hasActiveDomain(domain) {
        return this.activeDomains.indexOf(domain) >= 0;
    }
    buildIntl() {
        return createIntl({
            locale: this._locale || 'en',
            messages: this._messages,
        }, this._intlCache);
    }
    normalize() {
        const data = {
            status: this.status,
            locale: this.locale,
            messages: this.messages,
            catalogs: {},
        };
        for (const c of this.catalogs) {
            data.catalogs[c.locale] = c.normalize();
        }
        return data;
    }
    denormalize(data) {
        action(() => {
            this._status = data.status;
            this._locale = data.locale;
            this._messages = data.messages;
        })();
        for (const locale in data.catalogs) {
            for (const c of this.catalogs) {
                if (locale == c.locale) {
                    c.denormalize(data.catalogs[locale]);
                }
            }
        }
    }
}
//# sourceMappingURL=locale-store.js.map