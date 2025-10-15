
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { reduxForm } from 'redux-form';
import { bindActionCreators } from 'redux';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import SummaryForm from '../../components/summaryForm/summaryForm';
import Footer from '../../components/footer/footer';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';

import Storage from '../../utils/storage';
import {
	fetchEligibilityQuestionsData
} from '../../actions/eligibilityQuestions/eligibilityQuestionsActions';
import {
	setEligibilityProgressStatusAction
} from '../../actions/eligibilityProgress/eligibilityProgressActions';
import {
	resetAllEligibilityQuestionData
} from '../../actions/eligibilityQuestions/eligibilityQuestionsActions';
import {
	ELIGIBILITY_RESULT_STATUS
} from '../../resources/data/eligibilityResultDataSet';
import {
	setBannerTextData
} from '../../actions/eligibilityQuestions/eligibilityQuestionsActions';
import CONFIG from '../../config/index';

class Summary extends Component {

	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props
				.fetchEligibilityQuestionsData(
					defaultLangObj,
					CONFIG.defaultState
				)
				.then(() => {
					const bannerJson = {
						headline: this.props.eligibilityQuestionsData
							.content.banner.content.headline.text,
						text: ''
					};
					this.props.setBannerTextData(bannerJson);
				});
		} else {
			this.props
				.fetchEligibilityQuestionsData(
					CONFIG.defaultLang,
					CONFIG.defaultState
				)
				.then(() => {
					const bannerJson = {
						headline: this.props.eligibilityQuestionsData
							.content.banner.content.headline.text,
						text: ''
					};
					this.props.setBannerTextData(bannerJson);
				});
		}

		// Prompt on page reload
		window.addEventListener('beforeunload', this.onUnload);
	}

	fetchEligibilityQuestionsData = languageOption => {
		this.props
			.fetchEligibilityQuestionsData(
				languageOption.value,
				CONFIG.defaultState
			)
			.then(() => {
				const bannerJson = {
					headline: this.props.eligibilityQuestionsData
						.content.banner.content.headline.text,
					text: ''
				};
				this.props.setBannerTextData(bannerJson);
			});
	}

	submitModalButtonClick = () => {
		try { window.appInsights.trackEvent('User completed screening', { 'userid': "GuestUser" }); }
		catch { 
			// console.log('trackevent not working'); 
		}
		this.props
			.setEligibilityProgressStatusAction(
				ELIGIBILITY_RESULT_STATUS.inResult
			);
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
		this.props.history.push('/eligibility-result');
	}

	warningModalButtonClick = nextLocation => {
		this.props.resetAllEligibilityQuestionData();
		this.props.history.push(nextLocation);
	}

	componentWillUnmount() {
		// Prompt on page reload
		window.removeEventListener('beforeunload', this.onUnload);
	}

	onUnload = e => {
		e.preventDefault();
		e.returnValue = 'default';
	}

	render() {
		const { eligibilityQuestionsData, loading } = this.props;
		return (
			<ReactAux>
				{loading ? <Loader /> :
					<React.Fragment>
						{eligibilityQuestionsData &&
							eligibilityQuestionsData.content.header ?
							<Header
								{...eligibilityQuestionsData.content.header}
								onLanguageChange=
									{this.fetchEligibilityQuestionsData} /> : ''
						}

						{eligibilityQuestionsData &&
							eligibilityQuestionsData.content.banner ?
							<Banner
								{...eligibilityQuestionsData
									.content.banner} /> : ''
						}

						{eligibilityQuestionsData &&
							eligibilityQuestionsData.content.summary &&
							eligibilityQuestionsData
								.content.eligibilityQuestions ?
							<SummaryForm
								modal={eligibilityQuestionsData.content.modal}
								summary={eligibilityQuestionsData
									.content.summary}
								pages={eligibilityQuestionsData
									.content.eligibilityQuestions
									.content.pages}
								onSubmitModalButtonClick=
									{this.submitModalButtonClick}
								onWarningModalButtonClick=
									{this.warningModalButtonClick} />
							: ''
						}

						{eligibilityQuestionsData &&
							eligibilityQuestionsData.content.footer ?
							<Footer {...eligibilityQuestionsData
								.content.footer} /> : ''
						}
					</React.Fragment>
				}
			</ReactAux>
		);
	}
}

const mapStateToProps = state => ({
	eligibilityQuestionsData: state.eligibilityQuestionsReducer.pageData.data,
	loading: state.eligibilityQuestionsReducer.loading,
	error: state.eligibilityQuestionsReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchEligibilityQuestionsData,
		setEligibilityProgressStatusAction,
		resetAllEligibilityQuestionData,
		setBannerTextData
	},
	dispatch
);

Summary.propTypes = {
	fetchEligibilityQuestionsData: PropTypes.func.isRequired,
	setEligibilityProgressStatusAction: PropTypes.func.isRequired,
	resetAllEligibilityQuestionData: PropTypes.func.isRequired,
	setBannerTextData: PropTypes.func.isRequired,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	eligibilityQuestionsData: PropTypes.shape({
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
								target: PropTypes.string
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
						text: PropTypes.string
					}),
					paragraph: PropTypes.shape({
						text: PropTypes.string.isRequired
					}),
					primaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(['_self', '_blank', ''])
					}),
					hatchText: PropTypes.shape({
						text: PropTypes.string
					}),
					modal: PropTypes.shape({
						id: PropTypes.string,
						title: PropTypes.string.isRequired,
						paragraph: PropTypes.string.isRequired,
						primaryButton: PropTypes.shape({
							href: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
							id: PropTypes.string,
							target: PropTypes.oneOf(['_self', '_blank', ''])
						}),
						closeLink: PropTypes.shape({
							url: PropTypes.string.isRequired,
							altText: PropTypes.string,
							title: PropTypes.string
						})
					})
				}),
				className: PropTypes.string,
				onModalButtonClick: PropTypes.func
			}),
			modal: PropTypes.arrayOf(
				PropTypes.shape({
					submitModal: PropTypes.shape({
						id: PropTypes.string,
						title: PropTypes.string.isRequired,
						paragraph: PropTypes.string.isRequired,
						primaryButton: PropTypes.shape({
							href: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
							id: PropTypes.string,
							target: PropTypes.oneOf(['_self', '_blank', ''])
						}),
						closeLink: PropTypes.shape({
							image_url: PropTypes.string,
							altText: PropTypes.string,
							title: PropTypes.string
						})
					})
				}),
				PropTypes.shape({
					warningModal: PropTypes.shape({
						id: PropTypes.string,
						title: PropTypes.string.isRequired,
						paragraph: PropTypes.string.isRequired,
						primaryButton: PropTypes.shape({
							href: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
							id: PropTypes.string,
							target: PropTypes.oneOf(['_self', '_blank', ''])
						}),
						secondaryButton: PropTypes.shape({
							href: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
							id: PropTypes.string,
							target: PropTypes.oneOf(['_self', '_blank', ''])
						}),
						closeLink: PropTypes.shape({
							image_url: PropTypes.string,
							altText: PropTypes.string,
							title: PropTypes.string
						})
					})
				})
			),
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
			eligibilityQuestions: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]),
					icon: PropTypes.shape({
						url: PropTypes.string,
						alt: PropTypes.string,
						title: PropTypes.string
					}),
					height: PropTypes.oneOf(['short', 'tall']),
					align: PropTypes.oneOf(['right', 'left', 'center'])
				}),
				content: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired
					}).isRequired,
					primaryButton: PropTypes.shape({
						id: PropTypes.string.isRequired,
						name: PropTypes.string.isRequired,
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						target: PropTypes.string.isRequired
					}).isRequired,
					secondaryButton: PropTypes.shape({
						id: PropTypes.string.isRequired,
						name: PropTypes.string.isRequired,
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						target: PropTypes.string.isRequired
					}).isRequired,
					pages: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string.isRequired,
							questions: PropTypes.arrayOf(
								PropTypes.shape({
									id: PropTypes.string.isRequired,
									question: PropTypes.string.isRequired,
									refId: PropTypes.string,
									descriptiveText: PropTypes.arrayOf(
										PropTypes.shape({
											word: PropTypes.string,
											description: PropTypes.string
										})
									),
									answer: PropTypes.shape({
										subQuestionsStructure: PropTypes.shape({
											rows: PropTypes.number,
											cols: PropTypes.number
										}),
										questionType: PropTypes.string,
										fieldType: PropTypes.string,
										dataType: PropTypes.string,
										defaultValue: PropTypes.string,
										name: PropTypes.string,
										isRequired: PropTypes.number.isRequired,
										validationRule: PropTypes.string,
										errorMessage: PropTypes.string,
										options: PropTypes.arrayOf(
											PropTypes.shape({
												value: PropTypes.string
													.isRequired,
												title: PropTypes.string
													.isRequired
											})
										),
										subQuestions: PropTypes.arrayOf(
											PropTypes.shape({
												id: PropTypes.string,
												question: PropTypes.string,
												refId: PropTypes.string,
												dependency: PropTypes.arrayOf(
													PropTypes.shape({
														state: PropTypes.string,
														trigger_values:
															PropTypes.string
													})
												),
												descriptiveText: PropTypes
													.arrayOf(
														PropTypes.shape({
															word: PropTypes
																.string,
															description:
																PropTypes.string
														})
													),
												answer: PropTypes.shape({
													fieldType: PropTypes.string,
													dataType: PropTypes.string,
													defaultValue: PropTypes
														.string,
													name: PropTypes.string,
													isRequired: PropTypes
														.number.isRequired,
													validationRule: PropTypes
														.string,
													errorMessage: PropTypes
														.string,
													options: PropTypes.arrayOf(
														PropTypes.shape({
															value: PropTypes
																.string
																.isRequired,
															title: PropTypes
																.string
																.isRequired
														})
													)
												})
											})
										)
									})
								})
							)
						})
					).isRequired
				}),
				className: PropTypes.string
			}),
			summary: PropTypes.shape({
				content: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired,
						textAlign: PropTypes.oneOf(['right', 'left', 'center'])
					}),
					primaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(['_self', '_blank', ''])
					}).isRequired
				})
			}).isRequired
		})
	})
};

export default reduxForm({
	form: 'summary_form',
	destroyOnUnmount: false,
	forceUnregisterOnUnmount: true
})(connect(mapStateToProps, mapDispatchToProps)(Summary));
