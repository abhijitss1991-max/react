
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import { Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import CONFIG from '../../config/index';

import './footer.less';

class Footer extends Component {

	componentDidMount() {
		this.setStickyFooter();
		window.addEventListener('resize', /* istanbul ignore next */() => {
			this.setStickyFooter();
		});
		const chatScript = document.createElement('script');
		chatScript.type = 'text/javascript';
		chatScript.async = true;  
		chatScript.src = '/chatbotmain.js';
		document.body.appendChild(chatScript);
	}

	setStickyFooter = () => {
		if (document.querySelector('.footer-container')) {
			const height = document.querySelector('.footer-container').offsetHeight;
			document.querySelector('body').style.paddingBottom = `${height}px`;
		}
	}

	renderContactLinks() {
		/**
		 * footer icons urls's are not loaded from the blob and those are different urls's are coming.
		 * this is a temporary fix and need this load from blob
		 * starts
		 */
		var images= ["/src/resources/images/notes.png", "/src/resources/images/chat_icon.png", "/src/resources/images/phone_icon.png", "/src/resources/images/email_icon.png"];
		if(this.props.content.contactDetails.items.length > 3){
			for(let i=0; i < this.props.content.contactDetails.items.length; i++){
				this.props.content.contactDetails.items[i].iconDetails.url = images[i];
			} 
		}
		/** end */
		if (this.props.content.contactDetails
			&& this.props.content.contactDetails.items
			&& this.props.content.contactDetails.items.length > 0) {
			return this.props.content.contactDetails.items.map((item, i) => {
				return (item.id && item.text && item.id !== "9100") ? (
					<a
						key={`contact-${i}-${(item.id || '')}`}
						href={item.href || ''} target={item.target || '_blank'}
						className="text-capitalize
						mx-lg-4 mt-4 mt-lg-0 contact-links">
						{(item.iconDetails && item.iconDetails.url) ? <img
							src={item.iconDetails.url || ''}
							alt={item.iconDetails.altText || ''}
							title={item.iconDetails.title || ''}
							className="pr-1 mr-1 contact-icon"/> : ''}
						{item.text || ''}
					</a>
				) : '';
			});
		} else {
			return null;
		}
	}

	renderPolicyLinks() {
		if (this.props.content.policyLinks
			&& this.props.content.policyLinks.items
			&& this.props.content.policyLinks.items.length > 0) {
			return this.props.content.policyLinks.items.map((item, i) => {
				return (item.id && item.text) ? (
					<div
						className="policy-links"
						key={`policy-${i}-${(item.id || '')}`}>
						<a
							href={item.href || ''}
							target={item.target || ''}
							className="
							text-capitalize text-center policy-links">
							{item.text || ''}
						</a>
					</div>
				) : '';
			});
		} else {
			return null;
		}
	}

	render() {
		return (
			<div>
				<div
					className={`${(this.props
						.config.theme || 'theme-background-dark-grey')}
				footer-container ${(this.props.className || '')}`}
					id={this.props.config.id || ''}>
					<div className="footer-content-center">
						<Row className="border-bottom border-white py-4">
							{this.props.content.mainContent &&
								<Col lg={5} className="text-center
								text-lg-left px-0">
									{this.props.content.mainContent.headline &&
									this.props.content.mainContent.headline.text &&
										<p className="footer-headline">
											{this.props
												.content.mainContent.headline.text}
										</p>
									}
									<p className="footer-text">
										{this.props.content.mainContent.text || ''}
									</p>
								</Col>
							}
							<Col lg={1}></Col>
							<Col className="d-flex flex-lg-row
							flex-column justify-content-lg-end
							justify-content-center align-items-center px-0" lg={6}>
								{this.renderContactLinks()}
							</Col>
						</Row>
						<Row className="py-4">
							<Col className="d-flex flex-lg-row
							flex-column justify-content-center
							align-items-center">
								{this.renderPolicyLinks()}
							</Col>
						</Row>
						{this.props.content.copyright &&
							<Row className="pb-4 copyright">
								<Col className="d-flex flex-row
								justify-content-center align-items-center"
								dangerouslySetInnerHTML={{
									__html: (this.props
										.content.copyright.text || '')
								}}/>
							</Row>
						}
					</div>
					{CONFIG.buildVersion ? (<div className="pb-2 pr-2 buildversion">
							<div className="d-flex flex-row
							justify-content-center justify-content-md-end align-items-center">
								<label>Build Version: {CONFIG.buildVersion}</label>
							</div>
						</div>)
						: null
					}
				</div>
				<div id="chat-bot"></div>
			</div>
		);
	}
}

Footer.propTypes = {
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
	}).isRequired,
	content: PropTypes.shape({
		mainContent: PropTypes.shape({
			textAlign: PropTypes.string,
			headline: PropTypes.shape({
				text: PropTypes.string.isRequired
			}).isRequired,
			text: PropTypes.string.isRequired
		}).isRequired,
		contactDetails: PropTypes.shape({
			textAlign: PropTypes.string,
			items: PropTypes.arrayOf(PropTypes.shape({
				id: PropTypes.string.isRequired,
				text: PropTypes.string.isRequired,
				iconDetails: PropTypes.shape({
					url: PropTypes.string.isRequired,
					altText: PropTypes.string,
					title: PropTypes.string
				}),
				target: PropTypes.string,
				href: PropTypes.string.isRequired
			})).isRequired
		}).isRequired,
		policyLinks: PropTypes.shape({
			textAlign: PropTypes.string,
			items: PropTypes.arrayOf(PropTypes.shape({
				id: PropTypes.string.isRequired,
				text: PropTypes.string.isRequired,
				href: PropTypes.string.isRequired,
				target: PropTypes.string
			})).isRequired
		}).isRequired,
		copyright: PropTypes.shape({
			textAlign: PropTypes.string,
			text: PropTypes.string.isRequired
		}).isRequired
	}).isRequired,
	className: PropTypes.string
};
Footer.defaultProps = {
	config: {
		id: '1',
		align: 'center',
		theme: 'theme-background-dark-grey'
	},
	content: {
		mainContent: {
			textAlign: 'left',
			headline: {
				text: 'State Information'
			},
			text: 'The department of Social and Family Services helps children and families succeed as adults and helps the elderly and disabled live with dignity and respect. Our goal is to promote healthier families and safer, more prosperous communities.'
		},
		contactDetails: {
			textAlign: 'right',
			items: [
				{
					"id": "2",
					"text": "Voter's Registration",
					"iconDetails": {
						"url": "/src/resources/images/notes.png"
					},
					"altText": "Voter's Registration",
					"title": "",
					"href": "https://www.google.com/"
				  },
				  {
					"id": "3",
					"text": "Chat with Us",
					"iconDetails": {
					  "url": "/src/resources/images/chat_icon.png"
					},
					"altText": "Chat with Us",
					"title": "",
					"href": "https://kog.chfs.ky.gov/public/contact/"
				  },
				  {
					"id": "4",
					"text": "Call Us",
					"iconDetails": {
					  "url": "/src/resources/images/phone_icon.png"
					},
					"altText": "Call Us",
					"title": "",
					"href": "https://kog.chfs.ky.gov/public/contact/"
				  },
				  {
					"id": "5",
					"text": "Email Us",
					"iconDetails": {
					  "url": "/src/resources/images/email_icon.png"
					},
					"altText": "Email Us",
					"title": "",
					"href": "https://kog.chfs.ky.gov/public/contact/"
				  }
			]
		},
		policyLinks: {
			textAlign: 'centre',
			items: [
				{
					"id": "6",
					"text": "Privacy Policy",
					"href": "http://www.nebraska.gov/policies/",
					"target": "_blank"
				},
				{
					"id": "7",
					"text": "Accessibility Policy",
					"href": "http://www.nebraska.gov/policies/",
					"target": "_blank"
				},
				{
					"id": "8",
					"text": "Non-discrimination Policy",
					"href": "http://dhhs.ne.gov/Pages/Non-Discrimination-Notice.aspx",
					"target": "_blank"
				}
			]
		},
		copyright: {
			textAlign: 'centre',
			text: '&copy; 2012-2019. All Rights Reserved.'
		}
	},
	className: 'footer'
};


export default Footer;
