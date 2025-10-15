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
import EligibilityResultProgramPanel from
	'../../components/eligibilityResultProgramPanel/eligibilityResultProgramPanel';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';

import {
	fetchEligibilityResultPageData
} from '../../actions/eligibilityResult/eligibilityResultPageActions';
import {
	fetchEligibilityResultData,
	setEligibilityPrograms
} from '../../actions/eligibilityResult/eligibilityResultActions';
import {
	setEligibilityProgressStatusAction
} from '../../actions/eligibilityProgress/eligibilityProgressActions';
import {
	ELIGIBILITY_RESULT_STATUS
} from '../../resources/data/eligibilityResultDataSet';
import {
	resetAllEligibilityQuestionData
} from '../../actions/eligibilityQuestions/eligibilityQuestionsActions';
import { setLoaderText } from '../../actions/loader/loaderActions';
import ErrorMessage from '../../components/errorMessage/errorMessage';

import Storage from '../../utils/storage';

class EligibilityResult extends Component {
	componentDidMount() {
		this.props.fetchEligibilityResultData(this.props.questionsAnsJson);
		if (Storage.getItem('defaultLangCode')) {
			this.props
				.fetchEligibilityResultPageData(
					Storage.getItem('defaultLangCode')
				);
		} else {
			this.props.fetchEligibilityResultPageData();
		}
		// Prompt on page reload
		window.addEventListener('beforeunload', this.onUnload);
	}

	fetchResultPageData = languageOption => {
		this.props.setLoaderText('');
		this.props.fetchEligibilityResultPageData(languageOption.value);
	}

	warningModalButtonClick = nextLocation => {
		this.props
			.setEligibilityProgressStatusAction(
				ELIGIBILITY_RESULT_STATUS.uninitiated
			);
		this.props.resetAllEligibilityQuestionData();
		this.props.history.push(nextLocation);
	}

	onApplyNowButtonClick = () => {
		this.props.resetAllEligibilityQuestionData();
		this.props.history.push('/login');
	}

	handleCheckedChange = (checked, id) => {
		this.props.setEligibilityPrograms(checked, id);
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
		const {
			eligibilityResultPageData,
			loading,
			eligibilityResultData,
			loaderText,
			error
		} = this.props;
		return (
			<ReactAux>
				{loading ? <Loader text={loaderText} /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{eligibilityResultPageData &&
									eligibilityResultPageData.content.header ?
									<Header
										{...eligibilityResultPageData
											.content.header}
										onLanguageChange=
											{this.fetchResultPageData} />
									: ''
								}

								{eligibilityResultPageData &&
									eligibilityResultPageData.content.banner ?
									<Banner
										{...eligibilityResultPageData
											.content.banner} /> : ''
								}

								{eligibilityResultPageData &&
									eligibilityResultPageData
										.content.programPanel ?
									<EligibilityResultProgramPanel
										{...eligibilityResultPageData
											.content.programPanel}
										{...eligibilityResultData}
										modal={eligibilityResultPageData
											.content.modal}
										onCheckedChanged=
											{this.handleCheckedChange}
										onWarningModalButtonClick=
											{this.warningModalButtonClick}
										onApplyNowButtonClick={this
											.onApplyNowButtonClick} />
									: ''
								}

								{eligibilityResultPageData &&
									eligibilityResultPageData.content.footer ?
									<Footer
										{...eligibilityResultPageData
											.content.footer} /> : ''
								}
							</React.Fragment>
						}
					</React.Fragment>
				}
			</ReactAux>
		);
	}
}

const mapStateToProps = state => ({
	eligibilityResultPageData: state.eligibilityResultPageReducer
		.eligibilityResultPageData.eligibilityResultPageData,
	loading: state.eligibilityResultPageReducer.loading,
	error: state.eligibilityResultPageReducer.error,
	eligibilityResultData: state.eligibilityResultReducer
		.eligibilityResultData.eligibilityResultData,
	eligibilityResultError: state.eligibilityResultReducer
		.eligibilityResultData.error,
	questionsAnsJson: state.eligibilityQuestionsReducer.questionsAnsJson,
	loaderText: state.loaderReducer.text
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchEligibilityResultPageData,
		fetchEligibilityResultData,
		setEligibilityPrograms,
		setEligibilityProgressStatusAction,
		resetAllEligibilityQuestionData,
		setLoaderText
	},
	dispatch
);

EligibilityResult.propTypes = {
	fetchEligibilityResultPageData: PropTypes.func.isRequired,
	fetchEligibilityResultData: PropTypes.func.isRequired,
	setEligibilityPrograms: PropTypes.func.isRequired,
	setEligibilityProgressStatusAction: PropTypes.func.isRequired,
	resetAllEligibilityQuestionData: PropTypes.func.isRequired,
	setLoaderText: PropTypes.func.isRequired,
	error: PropTypes.string,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	eligibilityResultPageData: PropTypes.shape({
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
			modal: PropTypes.arrayOf(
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
			programPanel: PropTypes.shape({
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
					headline: PropTypes.shape({
						eligibilityText: PropTypes.string.isRequired,
						noEligibilityText: PropTypes.string.isRequired,
						textAlign: PropTypes.oneOf(['right', 'left', 'center'])
					}).isRequired,
					applyButton: PropTypes.shape({
						buttonText: PropTypes.string.isRequired,
						textAlign: PropTypes.oneOf(['right', 'left', 'center'])
					}).isRequired,
					programs: PropTypes.shape({
						textAlign: PropTypes.oneOf(['right', 'left', 'center']),
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								programId: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								isChecked: PropTypes.bool,
								programContent: PropTypes.string.isRequired,
								tooltipContent: PropTypes.string,
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string,
									title: PropTypes.string
								}),
								tooltipLink: PropTypes.shape({
									text: PropTypes.string.isRequired,
									href: PropTypes.string.isRequired,
									target: PropTypes.string,
									title: PropTypes.string
								})
							})
						).isRequired
					}).isRequired
				}),
				className: PropTypes.string,
				onCheckedChanged: PropTypes.func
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
			})
		})
	}),
	eligibilityResultData: PropTypes.shape({
		eligible: PropTypes.bool.isRequired,
		programs: PropTypes.arrayOf(PropTypes.shape({
			programId: PropTypes.string.isRequired,
			programName: PropTypes.string.isRequired,
			checked: PropTypes.bool.isRequired
		})).isRequired
	}),
	eligibilityResultError: PropTypes.string,
	questionsAnsJson: PropTypes.object,
	onWarningModalButtonClick: PropTypes.func,
	loaderText: PropTypes.string
};

export default connect(mapStateToProps, mapDispatchToProps)(EligibilityResult);
