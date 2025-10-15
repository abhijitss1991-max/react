/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import Loader from '../../components/loader/loader';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import {
	fetchMyAccountData,
	fetchMyAccountAPIData
} from '../../actions/dashboardMyAccount/dashboardMyAccountActions';
import Storage from '../../utils/storage';
import DashboardMyAccountForm from '../../components/dashboardMyAccountForm/dashboardMyAccountForm';

class DashboardMyAccount extends Component {
	constructor(props) {
		super(props);
		this.onClickRedirection = this.onClickRedirection.bind(this);
	}
	state = {
		retrieveData: null
	}
	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props
				.fetchMyAccountData(defaultLangObj).then(() => {
					this.fetchAPIData(defaultLangObj);
				});
		} else {
			this.props.fetchMyAccountData().then(() => {
				this.fetchAPIData();
			});
		}
	}

	fetchResultPageData = languageOption => {
		this.props.fetchMyAccountData(languageOption.value).then(() => {
			this.fetchAPIData(languageOption.value);
		});
	}
	fetchAPIData = (languageId) => {
		const authToken = Storage.getItem('token');
		const consumerAccountId = Storage.getItem('consumerAccountId');
		//console.log('authToken=', authToken, '=consumerAccountId=', consumerAccountId)
		this.props.fetchMyAccountAPIData(authToken, consumerAccountId, languageId).then((res) => {
			//console.log(res)
			this.setState({
				retrieveData: res.data
			});
		});
	}
	onClickRedirection = () => {
		// this.props.history.push()
	}
	render() {
		//console.log(this.props)
		//console.log(this.state)
		const {
			myAccountData,
			loading,
			error
		} = this.props;
		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{myAccountData && myAccountData.content &&
									myAccountData.content.header ?
									<Header
										{...myAccountData
											.content.header}
										onLanguageChange=
											{this.fetchResultPageData} />
									: ''
								}

								{myAccountData && myAccountData.content &&
									myAccountData.content.banner ?
									<Banner
										{...myAccountData
											.content.banner} /> : ''
								}

								{myAccountData && myAccountData.content &&
									myAccountData.content.main ?
									<DashboardMyAccountForm
										{...myAccountData.content.main}
										onClickRedirection={this.onClickRedirection}
										componentState={this.state}
									/> : ''
								}
								{myAccountData && myAccountData.content &&
									myAccountData.content.footer ?
									<Footer
										{...myAccountData
											.content.footer} /> : ''
								}
							</React.Fragment>
						}
					</React.Fragment>
				}
			</React.Fragment>
		);
	}
}
const mapStateToProps = state => ({
	myAccountData: state.myAccountReducer.myAccountData.data,
	myAccountAPIData: state.myAccountReducer.myAccountAPIData.data,
	myAccountAPIErrData: state.myAccountReducer.myAccountAPIErrData,
	loading: state.myAccountReducer.loading,
	error: state.myAccountReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchMyAccountData,
		fetchMyAccountAPIData
	},
	dispatch
);

DashboardMyAccount.propTypes = {
	fetchMyAccountData: PropTypes.func.isRequired,
	fetchMyAccountAPIData: PropTypes.func.isRequired,
	error: PropTypes.string,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	myAccountData: PropTypes.shape({
		stateCode: PropTypes.string,
		langCode: PropTypes.string,
		pageId: PropTypes.number,
		pageName: PropTypes.string,
		config: PropTypes.shape({
			id: PropTypes.string,
			align: PropTypes.string,
			backgroundImage: PropTypes.shape({
				url: PropTypes.string,
				size: PropTypes.string,
				alt: PropTypes.string,
				position: PropTypes.string
			})
		}),
		content: PropTypes.shape({
			header: PropTypes.shape({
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
					logoDetails: PropTypes.shape({
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								url: PropTypes.string.isRequired,
								altText: PropTypes.string,
								title: PropTypes.string,
								textAlign: PropTypes.string,
								href: PropTypes.string.isRequired,
								target: PropTypes.string
							})
						).isRequired
					}).isRequired,
					navigationDetails: PropTypes.shape({
						textAlign: PropTypes.string,
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								href: PropTypes.string.isRequired,
								target: PropTypes.string,
								highlight: PropTypes.bool
							})
						).isRequired
					}).isRequired,
					languageDetails: PropTypes.shape({
						textAlign: PropTypes.string,
						defaultLang: PropTypes.shape({
							value: PropTypes.string.isRequired,
							title: PropTypes.string.isRequired
						}).isRequired,
						options: PropTypes.arrayOf(
							PropTypes.shape({
								value: PropTypes.string.isRequired,
								title: PropTypes.string.isRequired
							})
						).isRequired
					}).isRequired
				}).isRequired,
				onLanguageChange: PropTypes.func,
				className: PropTypes.string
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
					height: PropTypes.oneOf(['short', 'tall', 'medium']),
					align: PropTypes.oneOf(['right', 'left']).isRequired
				}),
				content: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired
					}).isRequired,
					paragraph: PropTypes.shape({
						text: PropTypes.string.isRequired
					})
				}),
				className: PropTypes.string,
				onModalButtonClick: PropTypes.func
			}),
			footer: PropTypes.shape({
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
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string,
									title: PropTypes.string
								}),
								target: PropTypes.string,
								href: PropTypes.string.isRequired
							})
						).isRequired
					}).isRequired,
					policyLinks: PropTypes.shape({
						textAlign: PropTypes.string,
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								href: PropTypes.string.isRequired,
								target: PropTypes.string
							})
						).isRequired
					}).isRequired,
					copyright: PropTypes.shape({
						textAlign: PropTypes.string,
						text: PropTypes.string.isRequired
					}).isRequired
				}).isRequired,
				className: PropTypes.string
			}),
			main: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					align: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]),
					height: PropTypes.oneOf(['short', 'tall', 'medium'])
				}),
				content: PropTypes.shape({
					id: PropTypes.string,
					headline: PropTypes.shape({
						text: PropTypes.string,
						iconDetails: PropTypes.shape({
							url: PropTypes.string,
							altText: PropTypes.string
						})
					}).isRequired,
					pages: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string,
							headline: PropTypes.shape({
								config: PropTypes.shape({
									id: PropTypes.string,
									align: PropTypes.string,
									theme: PropTypes.oneOf([
										'theme-background-dark',
										'theme-background-light',
										'theme-background-light-grey',
										'theme-background-grey',
										'theme-background-dark-grey'
									]),
									height: PropTypes.oneOf(['short', 'tall', 'medium'])
								}),
								content: PropTypes.shape({
									text: PropTypes.string,
									fields: PropTypes.arrayOf(
										PropTypes.shape({
											fieldType: PropTypes.string,
											fieldName: PropTypes.string,
											fieldLabel: PropTypes.string,
											fieldValue: PropTypes.string,
											align: PropTypes.string,
											link: PropTypes.shape({
												id: PropTypes.string,
												href: PropTypes.string,
												name: PropTypes.string,
												text: PropTypes.string,
												target: PropTypes.string
											})
										})
									)
								})
							}),
							sections: PropTypes.arrayOf(
								PropTypes.shape({
									id: PropTypes.string,
									name: PropTypes.string,
									headline: PropTypes.shape({
										text: PropTypes.string,
										iconDetails: PropTypes.shape({
											url: PropTypes.string,
											altText: PropTypes.string
										})
									}),
									subSections: PropTypes.arrayOf(
										PropTypes.shape({
											id: PropTypes.string,
											name: PropTypes.string,
											headline: PropTypes.shape({
												text: PropTypes.string,
												link: PropTypes.shape({
													id: PropTypes.string,
													name: PropTypes.string,
													href: PropTypes.string,
													text: PropTypes.string.isRequired,
													target: PropTypes.string,
													iconDetails: PropTypes.shape({
														url: PropTypes.string,
														altText: PropTypes.string
													})
												})
											}),
											fields: PropTypes.arrayOf(
												PropTypes.shape({
													fieldType: PropTypes.string,
													fieldName: PropTypes.string,
													fieldLabel: PropTypes.string,
													fieldValue: PropTypes.string,
													subFields: PropTypes.arrayOf(
														PropTypes.shape({
															id: PropTypes.string,
															name: PropTypes.string,
															fields: PropTypes.arrayOf(
																PropTypes.shape({
																	fieldType: PropTypes.string,
																	fieldName: PropTypes.string,
																	fieldLabel: PropTypes.string,
																	fieldValue: PropTypes.string,
																	textAlign: PropTypes.string
																})
															)
														})
													),
													table: PropTypes.shape({
														headers: PropTypes.arrayOf(
															PropTypes.shape({
																fieldType: PropTypes.string,
																fieldName: PropTypes.string,
																fieldLabel: PropTypes.string,
																fieldValue: PropTypes.string
															})
														),
														tbody: PropTypes.arrayOf(
															PropTypes.shape({
																id: PropTypes.string,
																fields: PropTypes.arrayOf(
																	PropTypes.shape({
																		fieldType: PropTypes.string,
																		fieldName: PropTypes.string,
																		fieldLabel: PropTypes.string,
																		fieldValue: PropTypes.string
																	})
																)
															})
														)
													})
												})
											)
										})
									)
								})
							)
						})
					),
					securityQuestions: PropTypes.arrayOf(
						PropTypes.shape({
							title: PropTypes.string,
							value: PropTypes.string
						})
					)
				})
			})
		})
	})
};

export default connect(mapStateToProps, mapDispatchToProps)(DashboardMyAccount);
