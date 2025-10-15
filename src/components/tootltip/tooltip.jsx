
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import htmlToReact from 'html-to-react';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import PropTypes from 'prop-types';

import './tooltip.less';

class Tooltip extends Component {
	constructor() {
		super();
		this.htmlToReactParser = new htmlToReact.Parser();
	}
	render() {
		return (
			<OverlayTrigger
				trigger={this.props.trigger || 'hover'}
				placement={this.props.placement || 'bottom'}
				overlay={
					<Popover
						id=""
						className={`p-3 tooltip-popver
					${this.props.popoverClassName || ''}`}>
						{this.props.description || ''}
					</Popover>
				}
			>
				<a
					href=""
					className={`tooltip-link
					${this.props.tooltipClassName || ''}`}
					onClick={/* istanbul ignore next */(e) => e.preventDefault()}>
					{this.htmlToReactParser.parse(this.props.word || '')}
				</a>
			</OverlayTrigger>
		);
	}
}

Tooltip.propTypes = {
	trigger: PropTypes.string,
	placement: PropTypes.string,
	word: PropTypes.string.isRequired,
	description: PropTypes.string.isRequired,
	popoverClassName: PropTypes.string,
	tooltipClassName: PropTypes.string
};

Tooltip.defaultProps = {
	trigger: 'hover',
	placement: 'bottom',
	word: 'Household',
	description: 'Lorem Ipsum is simply dummy text.',
	popoverClassName: '',
	tooltipClassName: ''
};

export default Tooltip;
