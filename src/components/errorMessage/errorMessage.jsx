
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';

import './errorMessage.less';

class ErrorMessage extends Component {
	render() {
		return (
			<div className="error-container
			d-flex flex-column align-items-center justify-content-center">
				<p className="mb-0">
					{this.props.text || ''}
				</p>
			</div >
		);
	}
}

ErrorMessage.propTypes = {
	text: PropTypes.string
};

ErrorMessage.defaultProps = {
	text: ''
};

export default ErrorMessage;
