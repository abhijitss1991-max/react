/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import htmlToReact from 'html-to-react';
import PropTypes from 'prop-types';

import './guideLines.less';
import { Card } from 'react-bootstrap';

class GuideLines extends React.Component {
	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();
	}

	render() {
		const { customClassName, iconDetails, title, guidelines } = this.props;
		if (title || iconDetails.url || guidelines.length) {
			return (
				<Card
					className={
						customClassName ?
							customClassName
							: 'guidelineInfo'
					}
				>
					<Card.Body>
						<Card.Title
							className="mb-0 d-flex"
						>
							{
								iconDetails.url ? (
									<figure>
										<img
											src={iconDetails.url}
											alt={iconDetails.altText}
											className={title ? 'max-width' : ''}
										/>
									</figure>
								) : ''
							}
							{
								title ? (
									<span>
										{this.htmlToReactParser.parse(title)}
									</span>
								) : ''
							}
						</Card.Title>
						{guidelines.length ? (<ul className="list-item-hld text-left">
							{guidelines.map((guideline, index) => (
								<li
									key={index}
									className="list-item"
								>
									{guideline}
								</li>
							))}
						</ul>) : ''}
					</Card.Body>
				</Card>
			);
		} else {
			return null;
		}
	}
}

GuideLines.propTypes = {
	id: PropTypes.string,
	title: PropTypes.string,
	customClassName: PropTypes.string,
	iconDetails: PropTypes.shape({
		url: PropTypes.string,
		altText: PropTypes.string
	}),
	guidelines: PropTypes.arrayOf(
		PropTypes.string
	)
};
export default GuideLines;
