import React, { Component } from 'react';
import PropTypes from 'prop-types';

import './inlineLink.less';
import reactStringReplace from 'react-string-replace';

class InlineLink extends Component {
    renderLink (text, links) {
	    for (let i in links) {
	        text = reactStringReplace(text, links[i].text, () => {
	            return (
	                <React.Fragment
	                    key={`composed-link-${i}-${links[i].id}`}>
	                    <a
                            href={links[i].href || ''}
                            target={links[i].target || '_blank'}
	                        className="inline-link">
	                        {links[i].text}
	                    </a>
	                </React.Fragment>
	            );
	        });
	    }

	    return (
	        <React.Fragment>{text}</React.Fragment>
	    );
    }

    render() {
        const { text, links } = this.props;
	    return (
	        <React.Fragment>{this.renderLink(
	            text, links
	        )}</React.Fragment>
	    );
    }
}

InlineLink.propTypes = {
    text: PropTypes.string.isRequired,
    links: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        href: PropTypes.string.isRequired,
        target: PropTypes.string
    })).isRequired
};

InlineLink.defaultProps = {
    text: '',
    links: [
        {
            id: '',
            text: '',
            target: '',
            href: ''
        }
    ]
};

export default InlineLink;
