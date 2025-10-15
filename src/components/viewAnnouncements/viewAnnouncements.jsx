import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
	Row,
	Col,
	Card,
	Button
} from 'react-bootstrap';

import ListItem from '../listItem/listItem';

import './viewAnnouncements.less';

class ViewAnnouncement extends Component {
	constructor(props) {
		super(props);
	}

	render() {
		const {
			config,
			content
		} = this.props;

		return (
			<div
				className={`view-announcement-container
				${config.theme || 'theme-background-light-grey'}`}
				id={this.props.config.id || 'ViewAnnouncement'}>
				<Row>
					<Col md={{ span: 8, offset: 2 }}>
						<p className="text-center headline"
							dangerouslySetInnerHTML={
								{ __html: (content.headline.text || '') }
							} />
						<Card>
							<Card.Body>
								<ul>
									{this.props.content.announcements
										.map((item, i) => {
											return <ListItem
												key={
													`list-item-${i}-${item.id}`
												}
												{...item} />;
										})
									}
								</ul>

								{this.props.content.primaryButton ?
									<div className="d-flex justify-content-center mb-5">
										<Button variant="dark" ref={(el) => this.modalButton = el} target={`${this.props.content.primaryButton.target}`} id={this.props.content.primaryButton.id} href={this.props.content.primaryButton.href} onClick={/* istanbul ignore next */() => this.props.onButtonClick()}>
											{this.props.content.primaryButton.text.toUpperCase()}
										</Button>
									</div> : ''}
							</Card.Body>
						</Card>
					</Col>
				</Row>

			</div>
		);
	}
}

ViewAnnouncement.propTypes = {
	config: PropTypes.shape({
		id: PropTypes.string,
		align: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		])
	}),
	content: PropTypes.shape({
		headline: PropTypes.shape({
			text: PropTypes.string.isRequired
		}),
		announcements: PropTypes.arrayOf(PropTypes.shape({
			id: PropTypes.string.isRequired,
			headline: PropTypes.shape({
				title: PropTypes.string.isRequired,
				text: PropTypes.string.isRequired,
			}).isRequired
		})),
		primaryButton: PropTypes.shape({
			href: PropTypes.string.isRequired,
			text: PropTypes.string.isRequired,
			id: PropTypes.string,
			target: PropTypes.oneOf(['_self', '_blank', ''])
		})
	})
};

ViewAnnouncement.defaultProps = {
	config: {
		id: 'ViewAnnouncement',
		align: 'center',
		theme: 'theme-background-light-grey'
	},
	content: {
		headline: {
			text: '<strong>Welcome to State Announcements</strong>'
		},
		announcements: [
			{
				id: '1',
				headline: {
					title: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.'
				}
			},
			{
				id: '2',
				headline: {
					title: 'A galley of type and scrambled it to make a type specimen book',
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.'
				}
			},
			{
				id: '3',
				headline: {
					title: 'The leap into electronic typesetting',
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.'
				}
			},
			{
				id: '4',
				headline: {
					title: 'When an unknown printer took a galley of type',
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.'
				}
			},
		],
		primaryButton: {
			id: '1',
			href: '#',
			text: 'BACK TO DASHBOARD',
			target: '_blank'
		}
	}
};

export default ViewAnnouncement;
