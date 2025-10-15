
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';

import Questions from '../../components/questions/questions';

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
import Loader from '../../components/loader/loader';
import Footer from '../../components/footer/footer';
import Header from '../../components/header/header';
import Banner from '../../components/banner/banner';
import ErrorMessage from '../../components/errorMessage/errorMessage';

class EligibilityQuestions extends Component {

	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.fetchEligibilityQuestionsData(defaultLangObj);
		} else {
			this.props.fetchEligibilityQuestionsData();
		}
		this.props
			.setEligibilityProgressStatusAction(
				ELIGIBILITY_RESULT_STATUS.inQuestion
			);

		// Prompt on page reload
		window.addEventListener('beforeunload', this.onUnload);
	}

	onChangeFetchQuestionsData = languageOption => {
		this.props.fetchEligibilityQuestionsData(languageOption.value);
	}

	onLastNextButtonClick = () => {
		this.props
			.setEligibilityProgressStatusAction(
				ELIGIBILITY_RESULT_STATUS.inSummary
			);
		this.props.history.push('/summary');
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
		const { eligibilityQuestionsData, loading, error } = this.props;
		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{eligibilityQuestionsData &&
									eligibilityQuestionsData.content.header ?
									<Header
										{...eligibilityQuestionsData
											.content.header}
										onLanguageChange=
											{this
												.onChangeFetchQuestionsData} />
									: ''
								}

								{eligibilityQuestionsData &&
									eligibilityQuestionsData.content.banner ?
									<Banner
										config={eligibilityQuestionsData
											.content.banner.config}
										content={eligibilityQuestionsData
											.content.banner.content}
									/> : ''
								}

								{eligibilityQuestionsData &&
									eligibilityQuestionsData.
										content.eligibilityQuestions ?
									<Questions {...eligibilityQuestionsData
										.content.eligibilityQuestions}
									modal={eligibilityQuestionsData
										.content.modal}
									onLastNextButtonClick=
										{this.onLastNextButtonClick}
									onWarningModalButtonClick=
										{this.warningModalButtonClick} /> : ''
								}

								{eligibilityQuestionsData &&
									eligibilityQuestionsData.content.footer ?
									<Footer
										{...eligibilityQuestionsData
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
	eligibilityQuestionsData: state.eligibilityQuestionsReducer.pageData.data,
	loading: state.eligibilityQuestionsReducer.loading,
	error: state.eligibilityQuestionsReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchEligibilityQuestionsData,
		setEligibilityProgressStatusAction,
		resetAllEligibilityQuestionData
	},
	dispatch
);

EligibilityQuestions.propTypes = {
	fetchEligibilityQuestionsData: PropTypes.func.isRequired,
	setEligibilityProgressStatusAction: PropTypes.func.isRequired,
	resetAllEligibilityQuestionData: PropTypes.func.isRequired,
	error: PropTypes.any,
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
												value: PropTypes
													.string.isRequired,
												title: PropTypes
													.string.isRequired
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
															word:
																PropTypes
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
													isRequired: PropTypes.number
														.isRequired,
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
				className: PropTypes.string,
				onLastNextButtonClick: PropTypes.func,
				onWarningModalButtonClick: PropTypes.func
			})
		})
	})
};

export default connect(
	mapStateToProps,
	mapDispatchToProps
)(EligibilityQuestions);
