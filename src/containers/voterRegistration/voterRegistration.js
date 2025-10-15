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
import { fetchVoterRegistrationData } from '../../actions/voterRegistration/voterRegistrationActions';
import Storage from '../../utils/storage';
import VoterRegister from '../../components/voterRegister/voterRegister';
import { voterRegistrationSaveService } from '../../actions/voterRegistration/voterRegistrationSaveService';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

class VoterRegistration extends Component {
	constructor(props) {
		super(props);
		this.state = {
			showVideo: false,
			showSurveyModal: false,
			nextLocation: '',
			showWarningModal: false,
			errors: {
				isRegisteredVote: '',
				goingToRegister: ''
			},
			isTakeSuvey: '',
			formDataSet: {
				isRegisteredVote: '',
				goingToRegister: ''
			}
		};
	}

	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');

		if (this.props.location.state && this.props.location.state.whatsNextFlag) {
			if (defaultLangObj) {
				this.props.fetchVoterRegistrationData(defaultLangObj).then(() => {
					this.setInitialState();
					createSetTimeoutPolyFill(() => {
						this.scrollToTop();
					}, 1000);
				});
			} else {
				this.props.fetchVoterRegistrationData().then(() => {
					this.setInitialState();
					createSetTimeoutPolyFill(() => {
						this.scrollToTop();
					}, 1000);
				});
			}
		} else {
			this.props.history.push('/user/dashboard');
		}
	}

	fetchResultPageData = (languageOption) => {
		this.props.fetchVoterRegistrationData(languageOption.value).then(() => {
			this.setInitialState();
			createSetTimeoutPolyFill(() => {
				this.scrollToTop();
				const formDataSet = this.state.formDataSet;
				const formErrors = this.state.formErrors;
				const errors = this.state.errors;
				if (formDataSet && (!formDataSet.isRegisteredVote || (formDataSet.isRegisteredVote && formDataSet.isRegisteredVote.toUpperCase() === 'NO' && !formDataSet.goingToRegister))) {
					if (!formDataSet.isRegisteredVote && errors.isRegisteredVote !== '') {
						errors.isRegisteredVote = formErrors.isRegisteredVote.validations[0].errorMessage;
					} else {
						errors.isRegisteredVote = '';
					}
					if (!formDataSet.goingToRegister && errors.goingToRegister !== '') {
						errors.goingToRegister = formErrors.goingToRegister.validations[0].errorMessage;
					} else {
						errors.goingToRegister = '';
					}
				} else {
					errors.isRegisteredVote = '';
					errors.goingToRegister = '';
				}

				this.setState({ errors: errors });
			}, 500);
		});
	};

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	};

	getFormErrorRules = (item) => {
		return {
			isValid: item.isRequired ? false : true,
			isTouched: false,
			activeValidator: {},
			validations: item.validations,
			isRequired: item.isRequired,
			minValue: item.minValue,
			maxValue: item.maxValue,
			minLength: item.minLength,
			maxLength: item.maxLength
		};
	};
	//set initial state dynamically
	setInitialState() {
		const fields = {};
		const formDataSet = {};
		const formErrors = {};

		const { pages } = this.props.voterRegistrationData.content.voterRegistration.content;
		const fieldTypeArr = ['input', 'checkbox', 'select', 'radio'];

		pages[0].sections.forEach((section) => {
			section.subSections.forEach((subSection) => {
				subSection.fields.forEach((field) => {
					field.subFields.forEach((subField) => {
						if (fieldTypeArr.includes(subField.fieldType.toLowerCase())) {
							if (subField.fieldType.toLowerCase() === 'checkbox') {
								formDataSet[subField.name] = !subField.defaultValue ? false : subField.defaultValue;
							} else {
								formDataSet[subField.name] = subField.defaultValue;
							}
							formErrors[subField.name] = this.getFormErrorRules(subField);
						}
					});
				});
			});
		});

		fields.formErrors = formErrors;
		// fields.formDataSet = formDataSet;
		this.setState(fields);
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

	handleChange = (e) => {
		const { formDataSet, errors } = this.state;
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;

		if (formDataSet && target.name in formDataSet) {
			if (currTarget.type === 'checkbox') {
				fields[target.name] = currTarget.checked;
			} else {
				fields[target.name] = target.value;
				errors[target.name] = '';
			}
			if (target.name === 'isRegisteredVote' && formDataSet.isRegisteredVote.toUpperCase() === 'YES') {
				errors['goingToRegister'] = '';
			}
			this.setState({
				...this.state,
				formDataSet: {
					...formDataSet,
					...fields
				},
				errors
			});
		} else {
			this.setState({
				[e.target.name]: e.target.value
			});
		}
	};

	handleClose = () => {
		this.setState({ showSurveyModal: false, showWarningModal: false });
	}

	formatDate = (dateString) => {
		if (dateString === '') {
			return '';
		} else {
			const dateObj = new Date(dateString);
			let month = dateObj.getMonth() + 1;
			month = month < 10 ? `0${month}` : month;

			let date = dateObj.getDate();
			date = date < 10 ? `0${date}` : date;

			const year = dateObj.getFullYear();

			return [year, month, date].join('-');
		}
	};

	onSurveyModalButtonClick = () => {
		const { voterRegistrationData } = this.props;
		const formDataSet = this.state.formDataSet;		
		this.setState({ showSurveyModal: false },
			() => {
				voterRegistrationSaveService(formDataSet.isRegisteredVote, formDataSet.goingToRegister, Storage.getItem('token'), Storage.getItem('consumerAccountId'))
					.then((res) => {
						if (res.statusCode === 200) {
							Storage.setItem('voterRegistrationDate', (this.formatDate(res.timestamp) || ''));
							Storage.setItem('voterRegistrationInd', (res.data.voter_Registered_Ind || ''));
							if (this.state.isTakeSuvey.toLocaleLowerCase() === 'yes') {
								const windowReference = window.open('about:blank', '_blank');
								windowReference.opener = null;
								// window.open(
								// 	voterRegistrationData.content.voterRegistration.content.surveyModalFields[1].href,
								// 	'_blank'
								// );
								windowReference.location = voterRegistrationData.content.voterRegistration.content.surveyModalFields[1].href;
							}

							this.props.history.push('/user/dashboard');
						} else {
							this.setState({
								showWarningModal: true
							});
						}
					})
					.catch(() => {
						this.setState({
							showWarningModal: true
						});
					});
			}
		);
	}

	onClickBackToHomeButton = (e) => {
		const formDataSet = this.state.formDataSet;
		const formErrors = this.state.formErrors;
		const errors = this.state.errors;

		if (formDataSet && (!formDataSet.isRegisteredVote || (formDataSet.isRegisteredVote && formDataSet.isRegisteredVote.toUpperCase() === 'NO' && !formDataSet.goingToRegister))) {
			if (!formDataSet.isRegisteredVote) {
				errors.isRegisteredVote = formErrors.isRegisteredVote.validations[0].errorMessage;
			} else {
				errors.isRegisteredVote = '';
			}
			if (!formDataSet.goingToRegister) {
				errors.goingToRegister = formErrors.goingToRegister.validations[0].errorMessage;
			} else {
				errors.goingToRegister = '';
			}
		} else {
			errors.isRegisteredVote = '';
			errors.goingToRegister = '';
			this.setState({
				showSurveyModal: true
			});
		}

		this.setState({ errors: errors });
	};

	render() {
		const { voterRegistrationData, loading, error } = this.props;

		return (
			<React.Fragment>
				{loading ? (
					<Loader />
				) : (
					<React.Fragment>
						{error ? (
							<ErrorMessage text={error} />
						) : (
							<React.Fragment>
								{voterRegistrationData &&
											voterRegistrationData.content &&
											voterRegistrationData.content.header ? (
										<Header
											{...voterRegistrationData.content.header}
											onLanguageChange={this.fetchResultPageData}
										/>
									) : (
										''
									)}

								{voterRegistrationData &&
											voterRegistrationData.content &&
											voterRegistrationData.content.banner ? (
										<Banner {...voterRegistrationData.content.banner} />
									) : (
										''
									)}

								{voterRegistrationData &&
											voterRegistrationData.content.dashboardMainPanel ?
									<DashboardMainPanel
										{...voterRegistrationData.content.dashboardMainPanel}
										onShowVideo={this.onShowVideo}
										onHideVideo={this.onHideVideo}
										showVideo={this.state.showVideo}
										isFormCompleted={true}
									>
										<React.Fragment>
											{voterRegistrationData &&
														voterRegistrationData.content &&
														voterRegistrationData.content.voterRegistration ? (
													<VoterRegister
														{...voterRegistrationData.content.voterRegistration}
														formDataSet={this.state.formDataSet}
														handleChange={this.handleChange}
														onClickBackToHomeButton={this.onClickBackToHomeButton}
														currentPageIndex={1}
														meMyHouseholdFormData={{ lastSaved: '' }}
														showSurveyModal={this.state.showSurveyModal}
														onHandleClose={this.handleClose}
														onSurveyModalButtonClick={this.onSurveyModalButtonClick}
														showWarningModal={this.state.showWarningModal}
														errors={this.state.errors}
														isTakeSuvey={this.state.isTakeSuvey}
													/>
												) : (
													''
												)}
										</React.Fragment>
									</DashboardMainPanel> : ''
								}

								{voterRegistrationData &&
											voterRegistrationData.content &&
											voterRegistrationData.content.footer ? (
										<Footer {...voterRegistrationData.content.footer} />
									) : (
										''
									)}
							</React.Fragment>
						)}
					</React.Fragment>
				)}
			</React.Fragment>
		);
	}
}
const mapStateToProps = (state) => ({
	voterRegistrationData: state.voterRegistrationReducer.voterRegistrationData.data,
	loading: state.voterRegistrationReducer.loading,
	error: state.voterRegistrationReducer.error
});

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			fetchVoterRegistrationData
		},
		dispatch
	);

VoterRegistration.propTypes = {
	fetchVoterRegistrationData: PropTypes.func.isRequired,
	error: PropTypes.string,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	voterRegistrationData: PropTypes.shape({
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
			voterRegistration: PropTypes.shape({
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
													disclaimerFields: PropTypes.arrayOf(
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
													subFields: PropTypes.arrayOf(
														PropTypes.shape({
															fieldType: PropTypes.string,
															dataType: PropTypes.string,
															fieldLabel: PropTypes.string,
															placeHolder: PropTypes.string,
															validations: PropTypes.arrayOf(
																PropTypes.shape({
																	type: PropTypes.string.isRequired,
																	validationRule: PropTypes.string,
																	errorMessage: PropTypes.string.isRequired
																})
															),
															defaultValue: PropTypes.string,
															textAlign: PropTypes.string,
															hint: PropTypes.string,
															name: PropTypes.string,
															isRequired: PropTypes.number.isRequired,
															prefix: PropTypes.string,
															suffix: PropTypes.string,
															options: PropTypes.arrayOf(
																PropTypes.shape({
																	value: PropTypes.string.isRequired,
																	title: PropTypes.string.isRequired
																})
															),
															minLength: PropTypes.string,
															maxLength: PropTypes.string,
															minValue: PropTypes.string,
															maxValue: PropTypes.string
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
	}),
	onSurveyModalButtonClick: PropTypes.func
};

export default connect(mapStateToProps, mapDispatchToProps)(VoterRegistration);
