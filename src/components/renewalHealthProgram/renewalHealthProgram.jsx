import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
	Row,
	Col,
	Card,
	Button
} from 'react-bootstrap';

import Banner from '../banner/banner';
import ListItem from '../listItem/listItem';

import './renewalHealthProgram.less';

class RenewalHealthProgram extends Component {
	constructor(props) {
		super(props);
		this.modalButton = null;
	}

	render() {	
		const {config, content} = this.props && this.props.fields && this.props.fields.length>0 && this.props.fields[0].introductionPage === true ? this.getLangValue : this.props
		return (
			<div
				className={`renewal-introduction-container
				${config.theme || 'theme-background-light-grey'}`}
				id={config.id || 'enRenewalProgram'}>
				<Row>
					<Col md={{span: 8, offset: 2}}>
						<p className="text-center headline"
							dangerouslySetInnerHTML={
								{__html: (content.headline.text || '')}
							}/>
						<Card>
							<Banner
								{...content.banner}
								noBorder={true}/>
							<Card.Body>
								<ul>
									{content.instructions
										.map((item, i) => {
											return <ListItem
												key={
													`list-item-${i}-${item.id}`
												}
												{...item}/>;
										})
									}
								</ul>

								{content.primaryButton ?
									<div className="d-flex justify-content-center mb-5">
										<Button variant="dark"
										ref={(el) => this.modalButton = el}
										target={`${content.primaryButton.target}`}
										id={content.primaryButton.id}
										href={content.primaryButton.href}
											onClick={() => this.props.onButtonClick()}>
											{content.primaryButton.text.toUpperCase()}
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

RenewalHealthProgram.propTypes = {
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
		banner: PropTypes.shape({
			config: PropTypes.shape({
				id: PropTypes.string,
				bannerImage: PropTypes.shape({
					url: PropTypes.string.isRequired,
					alt: PropTypes.string.isRequired,
					title: PropTypes.string.isRequired
				}).isRequired,
				theme: PropTypes.oneOf([
					'theme-background-dark',
					'theme-background-light',
					'theme-background-light-grey',
					'theme-background-grey',
					'theme-background-dark-grey'
				]),
				height: PropTypes.oneOf(['short', 'tall']),
				align: PropTypes.oneOf(['right', 'left']).isRequired
			}),
			content: PropTypes.shape({
				headline: PropTypes.shape({
					text: PropTypes.string.isRequired
				}).isRequired,
				paragraph: PropTypes.shape({
					text: PropTypes.string.isRequired
				})
			})
		}),
		instructions: PropTypes.arrayOf(PropTypes.shape({
			id: PropTypes.string.isRequired,
			headline: PropTypes.shape({
				text: PropTypes.string.isRequired,
				links: PropTypes.shape({
					id: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					href: PropTypes.string.isRequired,
					target: PropTypes.string
				}),
				iconDetails: PropTypes.shape({
					url: PropTypes.string.isRequired,
					altText: PropTypes.string.isRequired,
					title: PropTypes.string.isRequired
				})
			}).isRequired,
			video: PropTypes.shape({
				title: PropTypes.string,
				paragraph: PropTypes.string,
				closeLink: PropTypes.shape({
					image_url: PropTypes.string,
					altText: PropTypes.string,
					title: PropTypes.string
				}),
				url: PropTypes.string,
				autoPlay: PropTypes.bool,
				muted: PropTypes.bool,
				thumbnail: PropTypes.shape({
					url: PropTypes.string,
					altText: PropTypes.string
				})
			}),
			programs: PropTypes.arrayOf(PropTypes.shape({
				id: PropTypes.string.isRequired,
				programId: PropTypes.string,
				text: PropTypes.string.isRequired,
				programContent: PropTypes.string.isRequired,
				tooltipLink: PropTypes.shape({
					text: PropTypes.string.isRequired,
					href: PropTypes.string.isRequired,
					target: PropTypes.string,
					title: PropTypes.string
				})
			})),
			progress: PropTypes.arrayOf(PropTypes.shape({
				id: PropTypes.string,
				title: PropTypes.string,
				description: PropTypes.string,
				complete: PropTypes.bool
			}))
		})),
		primaryButton: PropTypes.shape({
			href: PropTypes.string.isRequired,
			text: PropTypes.string.isRequired,
			id: PropTypes.string,
			target: PropTypes.oneOf(['_self', '_blank', ''])
		})
	}),
	onButtonClick: PropTypes.func
};

export default RenewalHealthProgram;
