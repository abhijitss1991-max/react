
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';

import './headline.less';

class Headline extends Component {
	render() {
		return (
			<p
				className={`text-${this.props.textAlign}
			program-headline
			${(this.props.secondary) ? 'secondary-headline' : ''}`}
				dangerouslySetInnerHTML={{ __html: (this.props.text || '') }} />
		);
	}
}

Headline.propTypes = {
	text: PropTypes.string.isRequired,
	textAlign: PropTypes.string,
	secondary: PropTypes.bool
};

Headline.defaultProps = {
	text: 'Headline',
	textAlign: 'center',
	secondary: false
};

export default Headline;
