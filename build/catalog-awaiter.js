import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
import { getKernel } from '@code-202/kernel';
import { Manager } from '@code-202/loader';
export class CatalogAwaiter extends React.Component {
    constructor(props) {
        super(props);
        this.locale = getKernel().container.get('intl.locale');
    }
    render() {
        if (Manager.Manager.contentStrategy === 'wait') {
            const domains = typeof this.props.domain === 'string' ? [this.props.domain] : this.props.domain;
            for (const domain of domains) {
                if (!this.locale.hasActiveDomain(domain)) {
                    return this.fallback;
                }
            }
        }
        return (_jsx(_Fragment, { children: this.props.children }));
    }
    get fallback() {
        if (this.props.fallback) {
            return React.createElement(this.props.fallback);
        }
        return null;
    }
}
export default observer(CatalogAwaiter);
//# sourceMappingURL=catalog-awaiter.js.map