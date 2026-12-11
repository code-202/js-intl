import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { getKernel } from "@code-202/kernel";
import { observer } from "mobx-react";
class FormattedMessage extends React.PureComponent {
    constructor(props) {
        super(props);
        this.locale = getKernel().container.get('intl.locale');
    }
    render() {
        const { values, html, ...descriptor } = this.props;
        const text = this.locale.intl.formatMessage(descriptor, values);
        if (html && typeof text == 'string') {
            return _jsx("div", { dangerouslySetInnerHTML: { __html: text } });
        }
        return text;
    }
}
export default observer(FormattedMessage);
//# sourceMappingURL=formatted-message.js.map