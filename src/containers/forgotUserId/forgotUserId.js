import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from "prop-types";
import { bindActionCreators } from "redux";

import Storage from "../../utils/storage";
import {
	validateUserInfoData,
	fetchForgotUserIdData,
	validateUserIdSecurityQuestionsData
} from "../../actions/forgotUserId/forgotUserIdActions";
import Loader from "../../components/loader/loader";
import Header from "../../components/header/header";
import ErrorMessage from "../../components/errorMessage/errorMessage";
import Banner from "../../components/banner/banner";
import ForgotUserIdForm from "../../components/forgotUserIdForm/forgotUserIdForm";
import Footer from "../../components/footer/footer";

import * as validationsTypes from "../../constants/validationsTypes";
import Survey from "../../components/Survey/Survey";

class ForgotUserId extends Component {
	constructor(props) {
		super(props);
		this.state = {
			forgotUserIdFormData: {
				answer0: "",
				answer1: "",
				answer2: "",
				q0: "",
				q1: "",
				q2: "",
				firstName: "",
				lastName: "",
				emailId: ""
			},
			errors: {},
			isInvalid: {},
			label: "",
			currentPage: 0,
			validate: false,
			show: false,
			userId: "",
			showWrongUserInfo: false,
			showWrongSecurityQuestionsInfo: false,
			resetUserIdSuccess: false,
			isSubmitted: false,
			showSurveyModal: false,
			surveySwitchOff:true
		};
	}

	handleChange = (e, field) => {
		const forgotUserIdFormData = { ...this.state.forgotUserIdFormData };
		const name = e.target.name;
		forgotUserIdFormData[name] = e.target.value;

		/**
		 * Prevent typing if allowed field length is reached.
		 */
		let maxLength = 0;
		if (field && field.maxLength) {
			maxLength = parseInt(field.maxLength);
		}
		if (maxLength > 0 && e.target.value.length > maxLength) {
			return;
		}
		/**
		 * End of maxLength checking
		 */
		this.setState({
			forgotUserIdFormData: forgotUserIdFormData
		});
	};

	handleBlur = (e, pages, questions) => {
		const name = e.target.name;
		this.submitButtonClicked(pages, questions, false, name);
	};

	handleClose = () => {
		const field = {};
		if (this.state.showWrongUserInfo) {
			field.showWrongUserInfo = false;
		} else if (this.state.showWrongSecurityQuestionsInfo) {
			field.showWrongSecurityQuestionsInfo = false;
		} else if (this.state.show) {
			field.show = false;
		}
		this.setState(field);
	};

	modalClose = () => {
		if (this.state.show) {
			this.state.surveySwitchOff ? this.setState({showSurveyModal: true}) : this.props.history.push('/login');
			//this.props.history.push('/login');
		}
		this.handleClose();
	};

	turnoffSurvey = () => {
		this.setState({surveySwitchOff:false})
	}

	onSurveyCloseHandle = (isSubmitted,isSurveyPosted=false) => {
		this.setState(
			{
				showSurveyModal: false
			},
			() => {
				if (isSubmitted) {
					if(isSurveyPosted){
						this.turnoffSurvey();
						this.props.history.push('/login');
					}else{
						this.props.history.push('/login');
					}					
				} else {
					this.turnoffSurvey();
					this.props.history.push('/login');
					return false;
				}
			}
		);
	};

	renderSurveyModal = modalState => {
		return (
			<Survey
				showSurveyModal={modalState}
				screenName="forgotpassword"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
		);
	};

	componentDidMount() {
		const defaultLangObj = Storage.getItem("defaultLangCode");
		if (defaultLangObj) {
			this.props.fetchForgotUserIdData(defaultLangObj);
		} else {
			this.props.fetchForgotUserIdData();
		}

		this.scrollToTop();
	}

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: "smooth"
		});
	};

	onChangeFetchForgotUserIdData = languageOption => {
		this.props.fetchForgotUserIdData(languageOption.value).then(() => {
			setImmediate(() => {
				const pages = this.props.forgotUserIdData.content.forgotUserId.content.pages;
				const questions = this.props.forgotUserIdData.content.forgotUserId.content.questions;
				if (this.state.currentPage === 0) {
					if (this.state.isSubmitted === false) {
						this.setState({
							isInvalid: {
								...this.state.isInvalid,
								firstName: false,
								lastName: false,
								emailId: false,
								answer0: false,
								answer1: false,
								answer2: false
							}
						});
					} else {
						if (this.state.isInvalid.firstName) {
							this.submitButtonClicked(pages, questions, false, "firstName");
						}
						if (this.state.isInvalid.lastName) {
							this.submitButtonClicked(pages, questions, false, "lastName");
						}
						if (this.state.isInvalid.emailId) {
							this.submitButtonClicked(pages, questions, false, "emailId");
						}
					}
				} else {
					if (this.state.isSubmitted === false) {
						this.setState({
							isInvalid: {
								...this.state.isInvalid,
								firstName: false,
								lastName: false,
								emailId: false,
								answer0: false,
								answer1: false,
								answer2: false
							}
						});
					} else {
						this.submitButtonClicked(pages, questions, false);
					}
					if (
						this.props.validatedUserInfoData.data.questionId &&
						(this.state.currentPage === 1 ||
							this.state.currentPage === 2 ||
							this.state.currentPage === 3)
					) {
						const questionId =
							this.state.currentPage === 1
								? this.props.validatedUserInfoData.data.questionId
								: this.state.currentPage === 2 ||
								  this.state.currentPage === 3
								? this.props.validatedUserIdSecurityQuestionsData.data
										.questionId
								: "";
						this.setLabel(questionId, questions);
					}
				}
			});
		});
	};

	submitButtonClicked = (pages, questions, submit = true, name = "") => {
		// Call api here to get the questionId
		if (
			document.getElementsByTagName("input").length > 0 &&
			document.getElementsByTagName("input")[0] &&
			submit === true
		) {
			document.getElementsByTagName("input")[0].focus();
		}
		let error = false;
		let state = {
			isInvalid: { ...this.state.isInvalid },
			errors: { ...this.state.errors },
			isSubmitted: this.state.isSubmitted
		};
		if (this.state.currentPage === 0) {
			const fieldArr = ["firstName", "lastName"];
			if (submit === true || (submit === false && fieldArr.includes(name))) {
				pages[this.state.currentPage].content.primaryField.map(field => {
					error = false;
					if (
						fieldArr.includes(field.name) &&
						(name === "" || (name !== "" && name === field.name))
					) {
						const errors = { [field.name]: "" };
						field.validations.map(validation => {
							if (this.state.forgotUserIdFormData[field.name] === "") {
								if (validation.type === validationsTypes.EMPTY_FIELD) {
									errors[field.name] = validation.errorMessage;
									error = true;
								}
							} else {
								if (
									validation.type ===
										validationsTypes.CHARACTER_MISMATCH &&
									!new RegExp(validation.validationRule).test(
										this.state.forgotUserIdFormData[
											field.name
										]
									)
								) {
									errors[field.name] = validation.errorMessage;
									error = true;
								}
							}
						});
						state = {
							isInvalid: {
								...state.isInvalid,
								[field.name]: error
							},
							errors: {
								...state.errors,
								...errors
							},
							isSubmitted: error
						};
					}
				});
			}

			if (submit === true || (submit === false && name === "emailId")) {
				if (this.state.forgotUserIdFormData.emailId === "") {
					const errors = {};
					pages[this.state.currentPage].content.primaryField.map(field => {
						if (field.name === "emailId" && field.validations.length !== 0) {
							field.validations.map(validation => {
								if (validation.type === validationsTypes.EMPTY_FIELD) {
									errors[field.name] = validation.errorMessage;
								}
							});
						}
					});
					state = {
						isInvalid: {
							...state.isInvalid,
							emailId: true
						},
						errors: {
							...state.errors,
							emailId: errors.emailId
						},
						isSubmitted: true
					};
					error = true;
				} else {
					const errors = {};
					pages[this.state.currentPage].content.primaryField.map(field => {
						if (field.name === "emailId" && field.validations.length !== 0) {
							field.validations.map(validation => {
								if (
									validation.type ===
										validationsTypes.EMAIL_FIELD &&
									!new RegExp(validation.validationRule).test(
										this.state.forgotUserIdFormData.emailId
									)
								) {
									errors[field.name] = validation.errorMessage;
								}
							});
						}
					});

					if ("emailId" in errors) {
						state = {
							isInvalid: {
								...state.isInvalid,
								emailId: true
							},
							errors: {
								...state.errors,
								emailId: errors.emailId
							},
							isSubmitted: true
						};

						error = true;
					} else {
						state = {
							isInvalid: {
								...state.isInvalid,
								emailId: false
							},
							errors: {
								...state.errors,
								emailId: ""
							}
						};
					}
				}
			}

			this.setState(
				{
					isInvalid: state.isInvalid,
					errors: state.errors,
					isSubmitted: state.isSubmitted
				},
				() => {
					if (!error && submit) {
						this.validateUserInfoData(pages, questions);
					}
				}
			);
		} else if (this.state.currentPage === 1) {
			if (this.state.forgotUserIdFormData.answer0 === "") {
				const errors = {};
				pages[this.state.currentPage].content.primaryField.map(field => {
					if (field.name === "answer0" && field.validations.length !== 0) {
						field.validations.map(validation => {
							if (validation.type === validationsTypes.EMPTY_FIELD) {
								errors[field.name] = validation.errorMessage;
							}
						});
					}
				});
				state = {
					isInvalid: {
						...state.isInvalid,
						answer0: true
					},
					errors: {
						...state.errors,
						answer0: errors.answer0
					},
					isSubmitted: true
				};
				error = true;
			} else {
				state = {
					isInvalid: {
						...state.isInvalid,
						answer0: false
					},
					errors: {
						...state.errors,
						answer0: ""
					}
				};
			}
			this.setState(
				{
					isInvalid: state.isInvalid,
					errors: state.errors,
					isSubmitted: state.isSubmitted
				},
				() => {
					if (!error && submit) {
						this.validateUserIdSecurityQuestionsData(pages, questions);
					}
				}
			);
		} else if (this.state.currentPage === 2) {
			if (this.state.forgotUserIdFormData.answer1 === "") {
				const errors = {};
				pages[this.state.currentPage].content.primaryField.map(field => {
					if (field.name === "answer1" && field.validations.length !== 0) {
						field.validations.map(validation => {
							if (validation.type === validationsTypes.EMPTY_FIELD) {
								errors[field.name] = validation.errorMessage;
							}
						});
					}
				});
				state = {
					isInvalid: {
						...state.isInvalid,
						answer1: true
					},
					errors: {
						...state.errors,
						answer1: errors.answer1
					},
					isSubmitted: true
				};
				error = true;
			} else {
				state = {
					isInvalid: {
						...state.isInvalid,
						answer1: false
					},
					errors: {
						...state.errors,
						answer1: ""
					}
				};
			}
			this.setState(
				{
					isInvalid: state.isInvalid,
					errors: state.errors,
					isSubmitted: state.isSubmitted
				},
				() => {
					if (!error && submit) {
						this.validateUserIdSecurityQuestionsData(pages, questions);
					}
				}
			);
		} else if (this.state.currentPage === 3) {
			if (this.state.forgotUserIdFormData.answer2 === "") {
				const errors = {};
				pages[this.state.currentPage].content.primaryField.map(field => {
					if (field.name === "answer2" && field.validations.length !== 0) {
						field.validations.map(validation => {
							if (validation.type === validationsTypes.EMPTY_FIELD) {
								errors[field.name] = validation.errorMessage;
							}
						});
					}
				});
				state = {
					isInvalid: {
						...state.isInvalid,
						answer2: true
					},
					errors: {
						...state.errors,
						answer2: errors.answer2
					},
					isSubmitted: true
				};
				error = true;
			} else {
				state = {
					isInvalid: {
						...state.isInvalid,
						answer2: false
					},
					errors: {
						...state.errors,
						answer2: ""
					}
				};
			}
			this.setState(
				{
					isInvalid: state.isInvalid,
					errors: state.errors,
					isSubmitted: state.isSubmitted
				},
				() => {
					if (!error && submit) {
						this.validateUserIdSecurityQuestionsData(pages, questions);
					}
				}
			);
		}
	};

	validateUserInfoData = (pages, questions) => {
		const { firstName, lastName, emailId } = this.state.forgotUserIdFormData;
		this.props.validateUserInfoData(firstName, lastName, emailId).then(() => {
			setImmediate(() => {
				if (
					this.props.validatedUserInfoData.success &&
					+this.props.validatedUserInfoData.statusCode === 200 &&
					this.props.validatedUserInfoData.data &&
					this.props.validatedUserInfoData.data.questionId &&
					this.state.currentPage < pages.length - 1
				) {
					this.setState(
						{
							currentPage: this.state.currentPage + 1,
							isSubmitted: false
						},
						() => {
							this.setLabel(
								this.props.validatedUserInfoData.data.questionId,
								questions
							);
							this.scrollToTop();
							if (
								document.getElementsByTagName("input").length > 0 &&
								document.getElementsByTagName("input")[0]
							) {
								document.getElementsByTagName("input")[0].focus();
							}
						}
					);
				} else {
					if (+this.props.validatedUserInfoData.statusCode === 404) {
						this.setState({
							showWrongUserInfo: true
						});
					} else if (+this.props.validatedUserInfoData.statusCode === 4044) {
						this.setState({
							showWrongSecurityQuestionsInfo: true
						});
					}
				}
			});
		});
	};

	validateUserIdSecurityQuestionsData = (pages, questions) => {
		const { firstName, lastName, emailId } = this.state.forgotUserIdFormData;
		const questionId =
			this.state.currentPage === 1
				? this.props.validatedUserInfoData.data.questionId
				: this.state.currentPage === 2 || this.state.currentPage === 3
				? this.props.validatedUserIdSecurityQuestionsData.data.questionId
				: "";
		const answer = this.state.forgotUserIdFormData[`answer${this.state.currentPage - 1}`];

		this.props
			.validateUserIdSecurityQuestionsData(firstName, lastName, emailId, questionId, answer)
			.then(() => {
				setImmediate(() => {
					if (
						this.props.validatedUserIdSecurityQuestionsData.success !== true &&
						this.state.currentPage < pages.length
					) {
						const field = {};
						if (
							+this.props.validatedUserIdSecurityQuestionsData.statusCode ===
							4044
						) {
							field.showWrongSecurityQuestionsInfo = true;
							this.setState(field);
						} else if (
							+this.props.validatedUserIdSecurityQuestionsData.statusCode ===
							404
						) {
							if (+this.state.currentPage === 3) {
								field.showWrongSecurityQuestionsInfo = true;
								this.setState(field);
							} else {
								field.currentPage = this.state.currentPage + 1;
								field.isSubmitted = false;
								this.setState(field, () => {
									this.setLabel(
										this.props
											.validatedUserIdSecurityQuestionsData
											.data.questionId,
										questions
									);
									this.scrollToTop();
								});
							}
						}
					} else {
						this.setState({
							show: true,
							userId: this.props.validatedUserIdSecurityQuestionsData.userId
						});
					}
				});
			});
	};

	setLabel(questionId, questions) {
		// Filter question using questionId
		const currentQuestion = questions.filter(question => {
			return question.title === questionId;
		});
		if (currentQuestion && currentQuestion.length === 1) {
			this.setState({
				questionId: questionId,
				label: currentQuestion[0].value
			});
		}
	}

	render() {
		const { forgotUserIdData, loading, error } = this.props;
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
								{forgotUserIdData && forgotUserIdData.content.header ? (
									<Header
										onLanguageChange={
											this
												.onChangeFetchForgotUserIdData
										}
										{...forgotUserIdData.content.header}
									/>
								) : (
									""
								)}

								{forgotUserIdData && forgotUserIdData.content.banner ? (
									<Banner
										config={
											forgotUserIdData.content.banner
												.config
										}
										content={
											forgotUserIdData.content.banner
												.content
										}
									/>
								) : (
									""
								)}

								{forgotUserIdData &&
								forgotUserIdData.content.forgotUserId ? (
									<ForgotUserIdForm
										{...this.state}
										config={
											forgotUserIdData.content
												.forgotUserId.config
										}
										content={
											forgotUserIdData.content
												.forgotUserId.content
										}
										onSubmitButtonClicked={
											this.submitButtonClicked
										}
										onHandleChanged={this.handleChange}
										onHandleBlur={this.handleBlur}
										modalClose={this.modalClose}
										handleClose={this.handleClose}
									/>
								) : (
									""
								)}

								{forgotUserIdData && forgotUserIdData.content.footer ? (
									<Footer {...forgotUserIdData.content.footer} />
								) : (
									""
								)}
							</React.Fragment>
						)}
					</React.Fragment>
				)}
				{this.state.showSurveyModal ? this.renderSurveyModal(this.state.showSurveyModal) : ""}
			</React.Fragment>
		);
	}
}

const mapStateToProps = state => ({
	forgotUserIdData: state.forgotUserIdReducer.forgotUserIdData.forgotUserIdData,
	loading: state.forgotUserIdReducer.loading,
	error: state.forgotUserIdReducer.error,
	validatedUserInfoData: state.forgotUserIdReducer.validatedUserInfoData.validatedUserInfoData,
	validatedUserIdSecurityQuestionsData:
		state.forgotUserIdReducer.validatedUserIdSecurityQuestionsData.validatedUserIdSecurityQuestionsData
});

const mapDispatchToProps = dispatch =>
	bindActionCreators(
		{
			fetchForgotUserIdData,
			validateUserInfoData,
			validateUserIdSecurityQuestionsData
		},
		dispatch
	);

ForgotUserId.propTypes = {
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	fetchForgotUserIdData: PropTypes.func.isRequired,
	validateUserInfoData: PropTypes.func.isRequired,
	validateUserIdSecurityQuestionsData: PropTypes.func.isRequired,
	error: PropTypes.any,
	loading: PropTypes.bool,
	forgotUserIdData: PropTypes.shape({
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
						"theme-background-dark",
						"theme-background-light",
						"theme-background-light-grey",
						"theme-background-grey",
						"theme-background-dark-grey"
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
						"theme-background-dark",
						"theme-background-light",
						"theme-background-light-grey",
						"theme-background-grey",
						"theme-background-dark-grey"
					]),
					height: PropTypes.oneOf(["short", "tall"]),
					align: PropTypes.oneOf(["right", "left"]).isRequired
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
						target: PropTypes.oneOf(["_self", "_blank", ""])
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
							target: PropTypes.oneOf(["_self", "_blank", ""])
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
			footer: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					align: PropTypes.string,
					theme: PropTypes.oneOf([
						"theme-background-dark",
						"theme-background-light",
						"theme-background-light-grey",
						"theme-background-grey",
						"theme-background-dark-grey"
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
			forgotUserId: PropTypes.shape({
				className: PropTypes.string,
				config: PropTypes.shape({
					align: PropTypes.oneOf(["", "right", "left", "center"]),
					columns: PropTypes.string,
					height: PropTypes.oneOf(["short", "tall"]),
					id: PropTypes.string.isRequired,
					theme: PropTypes.oneOf([
						"theme-background-dark",
						"theme-background-light",
						"theme-background-light-grey",
						"theme-background-grey",
						"theme-background-dark-grey"
					]).isRequired
				}),
				content: PropTypes.shape({
					pages: PropTypes.arrayOf(
						PropTypes.shape({
							config: PropTypes.shape({
								align: PropTypes.oneOf(["", "right", "left", "center"]),
								column: PropTypes.string,
								height: PropTypes.string,
								id: PropTypes.string.isRequired,
								theme: PropTypes.oneOf([
									"theme-background-dark",
									"theme-background-light",
									"theme-background-light-grey",
									"theme-background-grey",
									"theme-background-dark-grey"
								]).isRequired
							}),
							content: PropTypes.shape({
								headline: PropTypes.shape({
									iconDetails: PropTypes.shape({
										altText: PropTypes.string.isRequired,
										href: PropTypes.string.isRequired,
										url: PropTypes.string.isRequired,
										value: PropTypes.string
									}),
									text: PropTypes.string
								}),
								primaryField: PropTypes.arrayOf(
									PropTypes.shape({
										dataType: PropTypes.string.isRequired,
										defaultValue: PropTypes.string,
										fieldLabel: PropTypes.string.isRequired,
										fieldType: PropTypes.string.isRequired,
										hint: PropTypes.string,
										isRequired: PropTypes.number.isRequired,
										maxLength: PropTypes.string,
										maxValue: PropTypes.string,
										minLength: PropTypes.string,
										minValue: PropTypes.string,
										name: PropTypes.string,
										options: PropTypes.arrayOf(
											PropTypes.any
										),
										placeHolder: PropTypes.string,
										prefix: PropTypes.string,
										suffix: PropTypes.string,
										textAlign: PropTypes.string,
										validations: PropTypes.arrayOf(
											PropTypes.shape({
												errorMessage:
													PropTypes.string
														.isRequired,
												type:
													PropTypes.string
														.isRequired,
												validationRule:
													PropTypes.string
														.isRequired
											})
										).isRequired
									})
								).isRequired
							})
						})
					),
					backToLoginLink: PropTypes.arrayOf(
						PropTypes.shape({
							href: PropTypes.string.isRequired,
							id: PropTypes.string,
							name: PropTypes.string.isRequired,
							target: PropTypes.string,
							text: PropTypes.string.isRequired
						})
					),
					primaryButton: PropTypes.arrayOf(
						PropTypes.shape({
							href: PropTypes.string.isRequired,
							id: PropTypes.string.isRequired,
							name: PropTypes.string.isRequired,
							target: PropTypes.string,
							text: PropTypes.string.isRequired.isRequired
						})
					),
					modal: PropTypes.arrayOf(
						PropTypes.shape({
							userRecoveredModal: PropTypes.shape({
								id: PropTypes.string,
								title: PropTypes.string,
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string
								}),
								primaryButton: PropTypes.shape({
									id: PropTypes.string,
									href: PropTypes.string.isRequired,
									text: PropTypes.string.isRequired,
									target: PropTypes.string,
									name: PropTypes.string
								}),
								closeLink: PropTypes.shape({
									id: PropTypes.string,
									altText: PropTypes.string,
									title: PropTypes.string,
									image_url: PropTypes.string.isRequired,
									url: PropTypes.string
								}),
								paragraph: PropTypes.string.isRequired
							})
						})
					),
					questions: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string.isRequired,
							value: PropTypes.string.isRequired
						})
					).isRequired
				}).isRequired
			}).isRequired
		})
	}),
	validatedUserInfoData: PropTypes.shape({
		data: PropTypes.shape({
			questionId: PropTypes.string.isRequired,
			questionDesc: PropTypes.string.isRequired
		})
	}),
	validatedUserIdSecurityQuestionsData: PropTypes.shape({
		accountStatus: PropTypes.string.isRequired,
		success: PropTypes.bool.isRequired,
		data: PropTypes.shape({
			questionId: PropTypes.string.isRequired
		}),
		userId: PropTypes.string.isRequired
	})
};

ForgotUserIdForm.defaultProps = {
	config: {
		theme: "theme-background-light-grey",
		id: "",
		align: "center",
		height: "tall",
		columns: 2
	},
	content: {
		pages: [
			{
				config: {
					theme: "theme-background-light-grey",
					id: "",
					align: "center",
					height: "tall",
					column: 2
				},
				content: {
					headline: {
						text: "Forgot User ID",
						iconDetails: {
							url: "",
							altText: "",
							value: "",
							href: ""
						}
					},
					primaryField: [
						{
							fieldType: "LABEL",
							dataType: "",
							fieldLabel: "All fields with * are mandatory ",
							validations: [],
							placeHolder: "",
							textAlign: "right",
							defaultValue: "",
							hint: "",
							name: "instructionLabel",
							isRequired: 0,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: ""
						},
						{
							fieldType: "INPUT",
							dataType: "text",
							fieldLabel: "First Name",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								}
							],
							placeHolder: "",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "firstName",
							isRequired: 1,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: ""
						},
						{
							fieldType: "INPUT",
							dataType: "text",
							fieldLabel: "Last Name",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								}
							],
							placeHolder: "",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "lastName",
							isRequired: 1,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: ""
						},
						{
							fieldType: "INPUT",
							dataType: "email",
							fieldLabel: "Email",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								}
							],
							placeHolder: "",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "email",
							isRequired: 1,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: ""
						}
					],
					primaryButton: {
						id: "857",
						href: "#",
						text: "SUBMIT",
						target: "",
						name: "submitButton"
					},
					backToLoginLink: {
						id: "858",
						href: "#",
						text: "Back to login",
						target: "",
						name: "backToLogin"
					}
				}
			},
			{
				config: {
					theme: "theme-background-light-grey",
					id: "",
					align: "center",
					height: "tall",
					columns: 2
				},
				content: {
					headline: {
						text: "Forgot User ID",
						iconDetails: {
							url: "",
							altText: "",
							title: "",
							href: ""
						}
					},
					primaryField: [
						{
							fieldType: "INPUT",
							dataType: "text",
							fieldLabel: "Type any answer",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								}
							],
							placeHolder: "Type any answer",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "answer0",
							isRequired: 1,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: ""
						}
					],
					primaryButton: {
						id: "857",
						href: "#",
						text: "SUBMIT",
						target: "",
						name: "submitButton"
					},
					backToLoginLink: {
						id: "858",
						href: "#",
						text: "Back to login",
						target: "",
						name: "backToLogin"
					}
				}
			},
			{
				config: {
					theme: "theme-background-light",
					id: "",
					align: "center",
					height: "tall",
					columns: 2
				},
				content: {
					headline: {
						text: "Forgot User ID",
						iconDetails: {
							url: "",
							altText: "",
							title: "",
							href: ""
						}
					},
					primaryField: [
						{
							fieldType: "INPUT",
							dataType: "text",
							fieldLabel: "Type any answer",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								}
							],
							placeHolder: "Type any answer",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "answer1",
							isRequired: 1,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: ""
						}
					],
					primaryButton: {
						id: "857",
						href: "#",
						text: "SUBMIT",
						target: "",
						name: "submitButton"
					},
					backToLoginLink: {
						id: "858",
						href: "#",
						text: "Back to login",
						target: "",
						name: "backToLogin"
					}
				}
			},
			{
				config: {
					theme: "theme-background-light-grey",
					id: "",
					align: "center",
					height: "tall",
					columns: 2
				},
				content: {
					headline: {
						text: "Forgot User ID",
						iconDetails: {
							url: "",
							altText: "",
							title: "",
							href: ""
						}
					},
					primaryField: [
						{
							fieldType: "INPUT",
							dataType: "text",
							fieldLabel: "Type any answer",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								}
							],
							placeHolder: "Type any answer",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "answer2",
							isRequired: 1,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: ""
						}
					],
					primaryButton: {
						id: "857",
						href: "#",
						text: "SUBMIT",
						target: "",
						name: "submitButton"
					},
					backToLoginLink: {
						id: "858",
						href: "#",
						text: "Back to login",
						target: "",
						name: "backToLogin"
					}
				}
			}
		],
		modal: [
			{
				userRecoveredModal: {
					id: "1702",
					title: "",
					iconDetails: {
						url: "/src/resources/images/success_icon.png",
						altText: "success"
					},
					primaryButton: {
						id: "1704",
						href: "#",
						text: "OK",
						target: "_self",
						name: "okButton"
					},
					closeLink: {
						id: "1705",
						altText: "close",
						title: "close",
						image_url: "/src/resources/images/modal_close.png",
						url: "#closelink"
					},
					paragraph: "Your User ID was recovered successfully."
				}
			}
		],
		questions: [
			{
				id: "q1",
				value: "Who is your favorite actor?"
			},
			{
				id: "123457",
				value: "What is the name of your high school?"
			},
			{
				id: "q3",
				value: "What is your favorite movie?"
			},
			{
				id: "q4",
				value: "What street did you grow up on?"
			},
			{
				id: "123456",
				value: "What is your favorite social media website?"
			},
			{
				id: "q6",
				value: 'What is your mother"s maiden name?'
			},
			{
				id: "q7",
				value: "What was your favorite place to visit as a child?"
			},
			{
				id: "q8",
				value: "In what city were you born?"
			},
			{
				id: "q9",
				value: "What is the name of your favorite pet?"
			}
		]
	},
	className: "forgotUserIdForm"
};

export default connect(
	mapStateToProps,
	mapDispatchToProps
)(ForgotUserId);
