
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './inlineTooltip.less';
import Tooltip from '../tootltip/tooltip';
import reactStringReplace from 'react-string-replace';

class InlineTooltip extends Component {
	renderTooltipMod({
		text,
		tooltips,
		trigger,
		placement,
		popoverClassName,
		tooltipClassName
	}) {
		for (const i in tooltips) {
			text = reactStringReplace(text, tooltips[i].word, () => {
				return (
					<Tooltip
						key={`composed-tooltip-${i}`}
						word={tooltips[i].word}
						description={tooltips[i].description}
						trigger={trigger}
						placement={placement}
						popoverClassName={popoverClassName}
						tooltipClassName={tooltipClassName} />
				);
			});
		}

		return (
			<React.Fragment>{text}</React.Fragment>
		);
	}

	render() {
		const {
			text,
			tooltips,
			trigger,
			placement,
			popoverClassName,
			tooltipClassName
		} = this.props;
		return (
			<React.Fragment>
				{this.renderTooltipMod({
					text,
					tooltips,
					trigger,
					placement,
					popoverClassName,
					tooltipClassName
				})}
			</React.Fragment>
		);
	}
}

InlineTooltip.propTypes = {
	trigger: PropTypes.string,
	placement: PropTypes.string,
	text: PropTypes.string.isRequired,
	tooltips: PropTypes.arrayOf(PropTypes.shape({
		word: PropTypes.string.isRequired,
		description: PropTypes.string.isRequired
	})).isRequired,
	popoverClassName: PropTypes.string,
	tooltipClassName: PropTypes.string,
	className: PropTypes.string
};

InlineTooltip.defaultProps = {
	trigger: 'hover',
	placement: 'bottom',
	text: 'What is your household income?',
	tooltips: [],
	popoverClassName: '',
	tooltipClassName: '',
	className: ''
};

export default InlineTooltip;
