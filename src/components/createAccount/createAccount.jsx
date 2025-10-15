/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import PropTypes from 'prop-types';

import './createAccount.less';

class CreateAccount extends React.Component {

	render() {
		return (
			<Container
				fluid={true}
				className={`createAccount ${(this.props
					.config.theme || 'theme-background-dark')}
			${(this.props.className || '')}`}
				id={this.props.config.id || ''}>
				<Row>
					<Col
						md={4}
						className="d-none d-md-flex justify-content-xl-end
					justify-content-center align-items-center
					create-account-left">
						{this.props.content.createLink &&
						this.props.content.createLink.text &&
							<Button variant="light" className="ripple"
								onClick={this.props.onClickCreateAccount}>
								{this.props.content.createLink
									.text.toUpperCase()}
							</Button>
						}
					</Col>
					<Col md={8} className="account-benefits">
						<div>
							{this.props.content.benefits &&
							this.props.content.benefits.headline.text &&
							<p className="text-white account-headline">
								{this.props.content.benefits.headline.text}
							</p>
							}
							{this.props.content.benefits &&
							this.props.content.benefits.items &&
							this.props.content.benefits.items.length > 0 &&
							<Row className="text-white">
								{this.props.content.benefits.items
									.map(item => {
										return (item.id && item.text) ? (
											<Col xl={4} key={item.id || ''}>
												{item.iconDetails.url &&
													<img
														src={item
															.iconDetails
															.url || ''}
														alt={item
															.iconDetails
															.altText || ''}
														title={item
															.iconDetails
															.title || ''}
														className="mr-1" />
												}
												<p className="d-inline
												account-benefits-text">
													{item.text || ''}
												</p>
											</Col>) : '';
									})}
							</Row>
							}
						</div>
					</Col>
					<Col md={4} className="d-flex d-md-none
					justify-content-xl-end justify-content-center
					align-items-center py-4 create-account-mobile">
						{this.props.content.createLink &&
						this.props.content.createLink.text &&
							<Button variant="light" className="ripple"
								onClick={this.props.onClickCreateAccount}>
								{this.props.content.createLink
									.text.toUpperCase()}
							</Button>
						}
					</Col>
				</Row>
			</Container>
		);
	}
}

CreateAccount.propTypes = {
	onClickCreateAccount: PropTypes.func.isRequired,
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
		align: PropTypes.oneOf(['right', 'left', 'center'])
	}),
	content: PropTypes.shape({
		createLink: PropTypes.shape({
			text: PropTypes.string.isRequired,
			textAlign: PropTypes.oneOf(['right', 'left', 'center'])
		}).isRequired,
		benefits: PropTypes.shape({
			headline: PropTypes.shape({
				text: PropTypes.string.isRequired
			}),
			textAlign: PropTypes.oneOf(['right', 'left', 'center']),
			items: PropTypes.arrayOf(
				PropTypes.shape({
					id: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					iconDetails: PropTypes.shape({
						url: PropTypes.string.isRequired,
						altText: PropTypes.string,
						title: PropTypes.string
					})
				})
			).isRequired
		}).isRequired
	}),
	className: PropTypes.string
};

CreateAccount.defaultProps = {
	viewport: 'dedicated',
	config: {
		id: '1',
		align: 'center',
		theme: 'theme-background-dark',
		height: 'tall'
	},
	content: {
		createLink: {
			textAlign: 'right',
			text: 'CREATE AN ACCOUNT'
		},
		benefits: {
			textAlign: 'left',
			headline: {
				text: 'With an account you can'
			},
			items: [{
				id: '1',
				text: 'Apply for benefits',
				iconDetails: {
					url: '',
					altText: 'Apply for benefits',
					title: 'Apply for benefits'
				}
			},
			{
				id: '2',
				text: 'Report changes to your case',
				iconDetails: {
					url: '',
					altText: 'Report changes to your case',
					title: 'Report changes to your case'
				}
			},
			{
				id: '3',
				text: 'Link your existing benefits',
				iconDetails: {
					url: '',
					altText: 'Link your existing benefits',
					title: 'Link your existing benefits'
				}
			},
			{
				id: '4',
				text: 'Check your benefits',
				iconDetails: {
					url: '',
					altText: 'Check your benefits',
					title: 'Check your benefits'
				}
			},
			{
				id: '5',
				text: 'View notices',
				iconDetails: {
					url: '',
					altText: 'View notices',
					title: 'View notices'
				}
			},
			{
				id: '6',
				text: 'Check premium information',
				iconDetails: {
					url: '',
					altText: 'Check premium information',
					title: 'Check premium information'
				}
			},
			{
				id: '7',
				text: 'Renew your benefits',
				iconDetails: {
					url: '',
					altText: 'Renew your benefits',
					title: 'Renew your benefits'
				}
			},
			{
				id: '8',
				text: 'Upload documents',
				iconDetails: {
					url: '',
					altText: 'Upload documents',
					title: 'Upload documents'
				}
			}]
		}
	},
	className: 'createAccount'
};

export default CreateAccount;
