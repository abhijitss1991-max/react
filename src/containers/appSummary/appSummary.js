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
import DashboardMainPanel from '../../components/dashboardMainPanel/dashboardMainPanel';
import {
	fetchAppSummaryData,
	fetchAppSummaryAPIData,
	setAppSummaryActionData
} from '../../actions/appSummary/appSummaryActions';
import Storage from '../../utils/storage';
import ApplicationSummary from '../../components/applicationSummary/applicationSummary';

class AppSummary extends Component {
	state = {
		retrieveData: null,
		householdSaveData: null,
		snapProgram: this.props.eligibilityResultData.programs[2].checked ? true : false,
		showVideo: false
	}
	componentDidMount() {
		if (Storage.getItem('trackingId')) {
			const defaultLangObj = Storage.getItem('defaultLangCode');
			if (defaultLangObj) {
				this.props
					.fetchAppSummaryData(defaultLangObj).then(() => {
						this.fetchAPIData(defaultLangObj);
					});
			} else {
				this.props.fetchAppSummaryData().then(() => {
					this.fetchAPIData();
				});
			}
		} else {
			this.props.history.push('/user/dashboard');
		}
	}

	fetchResultPageData = languageOption => {
		this.props.fetchAppSummaryData(languageOption.value).then(() => {
			this.fetchAPIData(languageOption.value);
		});
	}
	fetchAPIData = (languageId) => {
		const authToken = Storage.getItem('token');
		const consumerAccountId = Storage.getItem('consumerAccountId');
		const trackingId = Storage.getItem('trackingId');
		this.props.fetchAppSummaryAPIData(authToken, consumerAccountId, trackingId, languageId).then((res) => {
			this.setState({
				retrieveData: res.data,
				householdSaveData: res.data
			});
		});
	}
	onClicksaveAsDraftButton = (e) => {

	}
	onClickBackButton = (e) => {
		this.props.setAppSummaryActionData({
			currentSection: 'householdMembersGroupQuestionaireInfo',
			memberSize: this.state.retrieveData ? this.state.retrieveData.householdMemberInfo.length : 0
		});
		this.props.history.push('/user/me-my-household');
	}
	onClickNextButton = (e) => {
		this.props.history.push('/user/submit-application');
	}
	onClickRedirection = (e, currentSection, memberIndex) => {
		// this.props.setAppSummaryActionData({
		// 	currentSection: currentSection,
		// 	memberIndex: memberIndex,
		// 	memberSize: this.state.retrieveData ? this.state.retrieveData.householdMemberInfo.length : 0
		// });

		let initRoute = 904

		switch (currentSection) {
			case 'headOfhouseholdInfo':
				initRoute = 904;
				break;

			case 'socialSecurityInfo':
			case 'citizenshipInfo':
			case 'eligibleImmigrationStatusInfo':
				initRoute = 905;
				break;

			case 'expeditedSnapAppInfo':
				initRoute = 906;
				break;

			case 'headOfHouseholdOtherInfo':
				initRoute = 907;
				break;

			case 'agentsAndBrokersInfo':
				initRoute = 908;
				break;

			case 'assistantInfo':
				initRoute = 909;
				break;

			case 'certifiedAppCounsillorInfo':
				initRoute = 910;
				break;

			case 'authorizedRepresentative':
				initRoute = 911;
				break;

			case 'householdMemberInfo':
				initRoute = '912-repeated-0';
				break;

			case 'householdMemberRelationshipInfo':
			case 'householdMemberProgramInfo':
			case 'householdMembersGroupQuestionaireInfo':
				initRoute = 913;
				break;
		}


		this.props.history.push('/user/me-my-household', { initRoute });
	}
	onShowVideo = (e) => {
		e.preventDefault();
		this.setState({
			showVideo: true
		});
	}
	onHideVideo = () => {
		this.setState({
			showVideo: false
		});
	}
	render() {
		const {
			summaryData,
			loading,
			error
		} = this.props;

		const {
			householdSaveData
		} = this.state;
		
		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{summaryData && summaryData.content &&
									summaryData.content.header ?
									<Header
										{...summaryData
											.content.header}
										onLanguageChange=
										{this.fetchResultPageData} />
									: ''
								}

								{summaryData && summaryData.content &&
									summaryData.content.banner ?
									<Banner
										{...summaryData
											.content.banner} /> : ''
								}

								{summaryData &&
									summaryData.content.dashboardMainPanel ?
									(<DashboardMainPanel
										{...summaryData.content.dashboardMainPanel}
										onShowVideo={this.onShowVideo}
										onHideVideo={this.onHideVideo}
										showVideo={this.state.showVideo}
										isFormCompleted={true}
									>
										<React.Fragment>
											{summaryData && summaryData.content &&
												summaryData.content.summaryDetails && householdSaveData ?
												<ApplicationSummary
													{...summaryData.content.summaryDetails}
													onClicksaveAsDraftButton={this.onClicksaveAsDraftButton}
													onClickBackButton={this.onClickBackButton}
													onClickNextButton={this.onClickNextButton}
													onClickRedirection={this.onClickRedirection}
													currentPageIndex={1}
													meMyHouseholdFormData={{ lastSaved: '' }}
													componentState={this.state}
													householdSaveData={householdSaveData}
												/> : ''
											}
										</React.Fragment>
									</DashboardMainPanel>) : ''
								}
								{summaryData && summaryData.content &&
									summaryData.content.footer ?
									<Footer
										{...summaryData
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
	summaryData: state.appSummaryReducer.summaryData.data,
	summaryAPIData: state.appSummaryReducer.summaryAPIData.data,
	summaryAPIErrData: state.appSummaryReducer.summaryAPIErrData,
	eligibilityResultData: state.eligibilityResultReducer.eligibilityResultData.eligibilityResultData,
	loading: state.appSummaryReducer.loading,
	error: state.appSummaryReducer.error,
	applicationTrackingId: state.userDashboardReducer.applicationTrackingId
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchAppSummaryData,
		fetchAppSummaryAPIData,
		setAppSummaryActionData
	},
	dispatch
);

AppSummary.propTypes = {
	applicationTrackingId: PropTypes.string,
	fetchAppSummaryData: PropTypes.func.isRequired,
	fetchAppSummaryAPIData: PropTypes.func.isRequired,
	setAppSummaryActionData: PropTypes.func.isRequired,
	eligibilityResultData: PropTypes.any,
	error: PropTypes.string,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	summaryData: PropTypes.shape({
		stateCode: PropTypes.string,
		langCode: PropTypes.string,
		pageId: PropTypes.string,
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
				}),
				className: PropTypes.string,
				onModalButtonClick: PropTypes.func
			}),
			dashboardMainPanel: PropTypes.shape({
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
					sidebar: PropTypes.shape({
						headline: PropTypes.shape({
							primaryText: PropTypes.string,
							secondaryText: PropTypes.string
						}).isRequired
					}).isRequired,
					// Main panel may be moved to outer level if needed.
					// Modify this structure as per your component.
					mainPanel: PropTypes.shape({
						headline: PropTypes.shape({
							text: PropTypes.string
						}).isRequired
					}).isRequired
				})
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
			summaryDetails: PropTypes.shape({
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
					height: PropTypes.oneOf(['short', 'tall'])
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
					)
				})
			})
		})
	})
};

export default connect(mapStateToProps, mapDispatchToProps)(AppSummary);
