
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import htmlToReact from 'html-to-react';
import { Container, Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';

import './announcement.less';

class Announcement extends React.Component {
	constructor(props) {
		super(props);
		this.renderCarouselItem = this.renderCarouselItem.bind(this);
		this.htmlToReactParser = new htmlToReact.Parser();
	}

	renderCarouselItem(key, item) {
		return (
			item.text ?
				<span className='announcement-content' key={key}>
					{item.iconDetails.url ? <img
						className={item.iconDetails.className}
						src={item.iconDetails.url}
						alt={item.iconDetails.alt}
						title={item.iconDetails.title}
					/> : ''}
					{this.htmlToReactParser.parse(item.text)}
				</span> : ''
		);
	}

	render() {
		return (
			this.props.content.announcements ?
				<Container
					id={`${this.props.config.id}`}

					className={`announcement ${(this.props
						.config.theme || 'theme-background-dark')} ${this.props
						.className}`}>
					<Row>
						<Col lg={12} md={12} sm={12} className="marquee">
							<span className="announcement-container">
								{Object.entries(this.props
									.content.announcements)
									.map(([key, value]) => {
										return (
											this.renderCarouselItem(key, value)
										);
									})}
							</span>
						</Col>
					</Row>
				</Container> : ''
		);
	}
}

Announcement.propTypes = {
	config: PropTypes.shape({
		id: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		]),
		height: PropTypes.oneOf(['short', 'tall']),
		align: PropTypes.oneOf(['right', 'center', 'left']).isRequired
	}),
	content: PropTypes.shape({
		announcements: PropTypes.arrayOf(
			PropTypes.shape({
				text: PropTypes.string.isRequired,
				iconDetails: PropTypes.shape({
					className: PropTypes.string,
					url: PropTypes.string,
					alt: PropTypes.string,
					title: PropTypes.string
				})
			})
		).isRequired
	}),
	className: PropTypes.string
};

Announcement.defaultProps = {
	config: {
		id: '',
		align: 'center',
		theme: 'theme-background-dark',
		height: 'short'
	},
	content: {
		announcements: [{
			text: 'Announcements and timely information will show up here.',
			iconDetails: {
				className: 'icon',
				url: '',
				alt: 'announcement',
				title: 'announcements'
			}
		}, {
			text: 'Announcements and timely information will show up here.',
			iconDetails: {
				className: 'icon',
				url: '',
				alt: 'announcement',
				title: 'announcements'
			}
		}, {
			text: 'Announcements and timely information will show up here.',
			iconDetails: {
				className: 'icon',
				url: '',
				alt: 'announcement',
				title: 'announcements'
			}
		}]
	},
	className: 'announcement'
};

export default Announcement;
