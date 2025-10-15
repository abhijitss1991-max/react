import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from "prop-types";
import { bindActionCreators } from "redux";
import Storage from "../../utils/storage";
import {
	validateUserIdData,
	fetchForgotPasswordData,
	validateSecurityQuestionsData,
	resetUserPasswordData
} from "../../actions/forgotPassword/forgotPasswordActions";
import Loader from "../../components/loader/loader";
import Header from "../../components/header/header";
import ErrorMessage from "../../components/errorMessage/errorMessage";
import Banner from "../../components/banner/banner";
import ForgotPasswordForm from "../../components/forgotPasswordForm/forgotPasswordForm";
import Footer from "../../components/footer/footer";

import * as validationsTypes from "../../constants/validationsTypes";
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill";
import Survey from "../../components/Survey/Survey";

class ForgotPassword extends Component {
	constructor(props) {
		super(props);
		this.handleBlockedNavigation = this.handleBlockedNavigation.bind(this);
		this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
		this.state = {
			passwordStrength: "",
			passwordStrengthProgress: 0,
			forgotPasswordFormData: {
				answer0: "",
				answer1: "",
				answer2: "",
				confirmPassword: "",
				password: "",
				q0: "",
				q1: "",
				q2: "",
				userId: "",
				showPassword: false,
				showConfirmPassword: false
			},
			errors: {},
			isInvalid: {},
			passwordStrengthProgressColor: "",
			label: "",
			currentPage: 0,
			validate: false,
			show: false,
			showWrongUserId: false,
			showAccountLockedError: false,
			showOldPasswordError: false,
			resetUserPasswordSuccess: false,
			nextLocation: "",
			showWarningError: false,
			isBlocking: false,
			isSubmitted: false,
			showSurveyModal: false,
			navTohref: "",
			surveySwitchOff : true
		};
	}

	handleChange = (e, item) => {
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;

		/**
		 * Prevent typing if allowed field length is reached.
		 */
		let maxLength = 0;
		if (item && item.maxLength) {
			maxLength = parseInt(item.maxLength);
		}
		if (maxLength > 0 && e.target.value.length > maxLength) {
			return;
		}
		/**
		 * End of maxLength checking
		 */

		if (currTarget.type === "checkbox") {
			fields[target.name] = currTarget.checked;
		} else {
			fields[target.name] = target.value;
		}
		const fieldsObj = {
			forgotPasswordFormData: {
				...this.state.forgotPasswordFormData,
				...fields
			}
		};
		this.setState(fieldsObj);
		if (target.name === "password" || target.name === "confirmPassword") {
			this.getPasswordStrength(e, item);
		}
	};

	handleBlur = (e, item, pages, questions) => {
		const target = e.target;
		if (target.name !== "password" && target.name !== "confirmPassword") {
			this.submitButtonClicked(pages, questions, false);
		}

		if (target.name === "password" || target.name === "confirmPassword") {
			this.getPasswordValidation(e, item);
		}
	};

	handleClose = () => {
		this.setState({
			show: false,
			showWrongUserId: false,
			showOldPasswordError: false,
			showWarningError: false,
			showAccountLockedError: false
		});
		createSetTimeoutPolyFill(() => {
			if (
				document.getElementsByTagName("input").length > 0 &&
				document.getElementsByTagName("input")[0]
			) {
				document.getElementsByTagName("input")[0].focus();
			}
		}, 500);
	};

	componentDidMount() {
		const defaultLangObj = Storage.getItem("defaultLangCode");
		if (defaultLangObj) {
			this.props.fetchForgotPasswordData(defaultLangObj);
		} else {
			this.props.fetchForgotPasswordData();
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

	onChangeFetchForgotPasswordData = languageOption => {
		this.props.fetchForgotPasswordData(languageOption.value).then(() => {
			setImmediate(() => {
				const pages = this.props.forgotPasswordData.content.forgotPassword.content.pages;
				const questions = this.props.forgotPasswordData.content.forgotPassword.content
					.questions;
				if (this.state.isSubmitted === false) {
					if (this.state.currentPage < 4) {
						this.setState({
							isInvalid: {
								...this.state.isInvalid,
								userId: false,
								answer0: false,
								answer1: false,
								answer2: false
							}
						});
					} else if (this.state.currentPage === 4) {
						if (this.state.isInvalid.password) {
							if (this.state.forgotPasswordFormData.password === "") {
								const error = {};
								pages[this.state.currentPage].content.primaryField.map(
									field => {
										if (
											field.name === "password" &&
											field.validations.length !== 0
										) {
											field.validations.map(
												validation => {
													if (
														validation.type ===
														validationsTypes.EMPTY_FIELD
													) {
														error[
															field.name
														] =
															validation.errorMessage;
													}
												}
											);
										}
									}
								);

								this.setState({
									isInvalid: {
										...this.state.isInvalid,
										password:
											this.state
												.forgotPasswordFormData
												.password === ""
									},
									errors: {
										...this.state.errors,
										password: error.password
									}
								});
							} else {
								const error = {};
								pages[this.state.currentPage].content.primaryField.map(
									field => {
										if (
											field.name === "password" &&
											field.validations.length !== 0
										) {
											field.validations.map(
												validation => {
													if (
														validation.type ===
															validationsTypes.CHARACTER_MISMATCH &&
														!new RegExp(
															validation.validationRule
														).test(
															this
																.state
																.forgotPasswordFormData
																.password
														)
													) {
														error[
															field.name
														] =
															validation.errorMessage;
													}
												}
											);
										}
									}
								);

								this.setState({
									isInvalid: {
										...this.state.isInvalid,
										password: true
									},
									errors: {
										...this.state.errors,
										password: error.password
									}
								});
							}
						}

						if (this.state.isInvalid.confirmPassword) {
							if (this.state.forgotPasswordFormData.confirmPassword === "") {
								const error = {};
								pages[this.state.currentPage].content.primaryField.map(
									field => {
										if (
											field.name ===
												"confirmPassword" &&
											field.validations.length !== 0
										) {
											field.validations.map(
												validation => {
													if (
														validation.type ===
														validationsTypes.EMPTY_FIELD
													) {
														error[
															field.name
														] =
															validation.errorMessage;
													}
												}
											);
										}
									}
								);

								this.setState({
									isInvalid: {
										...this.state.isInvalid,
										confirmPassword:
											this.state
												.forgotPasswordFormData
												.confirmPassword === ""
									},
									errors: {
										...this.state.errors,
										confirmPassword: error.confirmPassword
									}
								});
							} else if (
								this.state.forgotPasswordFormData.confirmPassword !==
									"" &&
								this.state.forgotPasswordFormData.password !==
									this.state.forgotPasswordFormData
										.confirmPassword
							) {
								const error = {};
								pages[this.state.currentPage].content.primaryField.map(
									field => {
										if (
											field.name ===
												"confirmPassword" &&
											field.validations.length !== 0
										) {
											field.validations.map(
												validation => {
													if (
														validation.type ===
														validationsTypes.PASSWORD_MISMATCH
													) {
														error[
															field.name
														] =
															validation.errorMessage;
													}
												}
											);
										}
									}
								);

								this.setState({
									isInvalid: {
										...this.state.isInvalid,
										confirmPassword: true
									},
									errors: {
										...this.state.errors,
										confirmPassword: error.confirmPassword
									}
								});
							}
						}
					}
				} else {
					this.submitButtonClicked(pages, questions, false);
				}
				if (
					this.props.validatedUserIdData.questionId &&
					(this.state.currentPage === 1 ||
						this.state.currentPage === 2 ||
						this.state.currentPage === 3)
				) {
					const questionId =
						this.state.currentPage === 1
							? this.props.validatedUserIdData.questionId
							: this.state.currentPage === 2 || this.state.currentPage === 3
							? this.props.validatedSecurityQuestionsData.data.questionId
							: "";
					this.setLabel(questionId, questions);
				}
			});
		});
	};

	submitButtonClicked = (pages, questions, submit = true) => {
		// Call api here to get the questionId
		let forgotPasswordUserID = this.state.forgotPasswordFormData.userId;
		let newForgotPasswordUserID = forgotPasswordUserID.replace(/\s+/g, " ").trim();

		if (
			this.state.currentPage === 0 &&
			newForgotPasswordUserID !== "" &&
			newForgotPasswordUserID.length !== 0
		) {
			if (submit) {
				this.validateUserIdData(pages, questions);
			} else {
				this.setState({
					isInvalid: {
						...this.state.isInvalid,
						userId: false
					},
					errors: {
						...this.state.errors,
						userId: ""
					}
				});
			}
		} else if (
			this.state.currentPage === 0 &&
			(newForgotPasswordUserID === "" || newForgotPasswordUserID.length === 0)
		) {
			const error = {};
			pages[this.state.currentPage].content.primaryField.map(field => {
				if (field.name === "userId" && field.validations.length !== 0) {
					field.validations.map(validation => {
						if (validation.type === validationsTypes.EMPTY_FIELD) {
							error[field.name] = validation.errorMessage;
						}
					});
				}
			});

			this.setState({
				isInvalid: {
					...this.state.isInvalid,
					userId: true
				},
				errors: {
					...this.state.errors,
					userId: error.userId
				},
				isSubmitted: true
			});
		} else if (
			(this.state.currentPage === 4 && this.state.forgotPasswordFormData.password === "") ||
			(this.state.currentPage === 4 && this.state.forgotPasswordFormData.confirmPassword === "")
		) {
			const error = {};
			pages[this.state.currentPage].content.primaryField.map(field => {
				if (
					(field.name === "password" || field.name === "confirmPassword") &&
					field.validations.length !== 0
				) {
					field.validations.map(validation => {
						if (validation.type === validationsTypes.EMPTY_FIELD) {
							error[field.name] = validation.errorMessage;
						}
					});
				}
			});

			this.setState({
				isInvalid: {
					...this.state.isInvalid,
					password: this.state.forgotPasswordFormData.password === "",
					confirmPassword: this.state.forgotPasswordFormData.confirmPassword === ""
				},
				errors: {
					...this.state.errors,
					password: error.password,
					confirmPassword: error.confirmPassword
				},
				isSubmitted: true
			});
		} else if (
			this.state.currentPage === 4 &&
			this.state.forgotPasswordFormData.password !== this.state.forgotPasswordFormData.confirmPassword
		) {
			const error = {};
			pages[this.state.currentPage].content.primaryField.map(field => {
				if (field.name === "confirmPassword" && field.validations.length !== 0) {
					field.validations.map(validation => {
						if (validation.type === validationsTypes.PASSWORD_MISMATCH) {
							error[field.name] = validation.errorMessage;
						}
					});
				}
			});

			this.setState({
				isInvalid: {
					...this.state.isInvalid,
					confirmPassword: true
				},
				errors: {
					...this.state.errors,
					confirmPassword: error.confirmPassword
				},
				isSubmitted: true
			});
		} else if (
			this.state.currentPage === 4 &&
			this.state.forgotPasswordFormData.password !== "" &&
			this.state.forgotPasswordFormData.confirmPassword !== ""
		) {
			if (submit) {
				this.resetUserPasswordData(pages);
			}
		} else if (
			(this.state.currentPage === 1 && this.state.forgotPasswordFormData.answer0 !== "") ||
			(this.state.currentPage === 2 && this.state.forgotPasswordFormData.answer1 !== "") ||
			(this.state.currentPage === 3 && this.state.forgotPasswordFormData.answer2 !== "")
		) {
			if (submit) {
				this.validateSecurityQuestionsData(pages, questions);
			} else {
				this.setState({
					isInvalid: {
						...this.state.isInvalid,
						answer0: false,
						answer1: false,
						answer2: false
					},
					errors: {
						...this.state.errors,
						answer0: "",
						answer1: "",
						answer2: ""
					}
				});
			}
		} else {
			if (this.state.currentPage === 1 && this.state.forgotPasswordFormData.answer0 === "") {
				const error = {};
				pages[this.state.currentPage].content.primaryField.map(field => {
					if (field.name === "answer0" && field.validations.length !== 0) {
						field.validations.map(validation => {
							if (validation.type === validationsTypes.EMPTY_FIELD) {
								error[field.name] = validation.errorMessage;
							}
						});
					}
				});

				this.setState({
					isInvalid: {
						...this.state.isInvalid,
						answer0: true
					},
					errors: {
						...this.state.errors,
						answer0: error.answer0
					},
					isSubmitted: true
				});
			} else if (this.state.currentPage === 2 && this.state.forgotPasswordFormData.answer1 === "") {
				const error = {};
				pages[this.state.currentPage].content.primaryField.map(field => {
					if (field.name === "answer1" && field.validations.length !== 0) {
						field.validations.map(validation => {
							if (validation.type === validationsTypes.EMPTY_FIELD) {
								error[field.name] = validation.errorMessage;
							}
						});
					}
				});
				this.setState({
					isInvalid: {
						...this.state.isInvalid,
						answer1: true
					},
					errors: {
						...this.state.errors,
						answer1: error.answer1
					},
					isSubmitted: true
				});
			} else {
				const error = {};
				pages[this.state.currentPage].content.primaryField.map(field => {
					if (field.name === "answer2" && field.validations.length !== 0) {
						field.validations.map(validation => {
							if (validation.type === validationsTypes.EMPTY_FIELD) {
								error[field.name] = validation.errorMessage;
							}
						});
					}
				});

				this.setState({
					isInvalid: {
						...this.state.isInvalid,
						answer2: true
					},
					errors: {
						...this.state.errors,
						answer2: error.answer2
					},
					isSubmitted: true
				});
			}
		}
	};

	validateUserIdData = (pages, questions) => {
		this.props.validateUserIdData(this.state.forgotPasswordFormData.userId).then(() => {
			setImmediate(() => {
				if (
					this.props.validatedUserIdData.success &&
					this.props.validatedUserIdData.questionId &&
					this.state.currentPage < pages.length - 1
				) {
					if (
						document.getElementsByTagName("input").length > 0 &&
						document.getElementsByTagName("input")[0]
					) {
						document.getElementsByTagName("input")[0].focus();
					}
					this.setState(
						{
							currentPage: this.state.currentPage + 1,
							isSubmitted: false
						},
						() => {
							this.setLabel(
								this.props.validatedUserIdData.questionId,
								questions
							);
							this.scrollToTop();
						}
					);
				} else {
					if (+this.props.validatedUserIdData.statusCode === 404) {
						this.setState({
							showWrongUserId: true
						});
					} else if (+this.props.validatedUserIdData.statusCode === 4044) {
						this.setState({
							show: true,
							showAccountLockedError: true
						});
					}
				}
			});
		});
	};

	validateSecurityQuestionsData = (pages, questions) => {
		const userId = this.state.forgotPasswordFormData.userId;
		const questionId =
			this.state.currentPage === 1
				? this.props.validatedUserIdData.questionId
				: this.state.currentPage === 2 || this.state.currentPage === 3
				? this.props.validatedSecurityQuestionsData.data.questionId
				: "";
		const answer = this.state.forgotPasswordFormData[`answer${this.state.currentPage - 1}`];

		this.props.validateSecurityQuestionsData(userId, questionId, answer).then(() => {
			setImmediate(() => {
				if (
					document.getElementsByTagName("input").length > 0 &&
					document.getElementsByTagName("input")[0]
				) {
					document.getElementsByTagName("input")[0].focus();
				}
				if (
					this.props.validatedSecurityQuestionsData.success &&
					this.state.currentPage < pages.length - 1
				) {
					this.setState({
						currentPage: 4,
						isSubmitted: false,
						label: ""
					});
					this.scrollToTop();
				} else {
					if (+this.props.validatedSecurityQuestionsData.statusCode === 4044) {
						this.setState({
							show: true,
							showAccountLockedError: true
						});
					} else {
						if (this.state.currentPage < 3) {
							this.setState(
								{
									currentPage: this.state.currentPage + 1,
									isSubmitted: false
								},
								() => {
									this.setLabel(
										this.props
											.validatedSecurityQuestionsData
											.data.questionId,
										questions
									);
									this.scrollToTop();
								}
							);
						}
					}
				}
			});
		});
	};

	resetUserPasswordData = pages => {
		const authToken = this.props.validatedSecurityQuestionsData.authToken;
		const password = this.state.forgotPasswordFormData.password;

		this.props.resetUserPasswordData(authToken, password).then(() => {
			setImmediate(() => {
				if (
					document.getElementsByTagName("input").length > 0 &&
					document.getElementsByTagName("input")[0]
				) {
					document.getElementsByTagName("input")[0].focus();
				}
				if (this.props.resetUserPassword.success && this.state.currentPage < pages.length - 1) {
					this.setState(
						{
							currentPage: this.state.currentPage + 1,
							resetUserPasswordSuccess: true
						},
						() => {
							this.scrollToTop();
						}
					);
				} else {
					if (
						+this.props.resetUserPassword.statusCode === 409 &&
						this.state.currentPage < pages.length - 1
					) {
						this.setState(
							{
								showOldPasswordError: true
							},
							() => {
								this.scrollToTop();
							}
						);
					}
				}
			});
		});
	};

	getPasswordStrength = (e, item) => {
		if (item.name === "password") {
			let progress = 0;
			let strength = "";
			const fields = {};
			const characterMismatch = item.validations.filter(validation => {
				return validation.type === validationsTypes.CHARACTER_MISMATCH;
			});
			if (e.target.value && characterMismatch.length === 1) {
				if (new RegExp(characterMismatch[0].validationRule).test(e.target.value)) {
					progress = 100;
					strength = "Strong";
				} else {
					progress = 100;
					strength = "Weak";
				}
			}
			fields.passwordStrengthProgress = progress;
			fields.passwordStrength = strength;
			this.setState(fields);
		}
	};

	getPasswordValidation = (e, item) => {
		let breakLoop = false;

		for (const validation of item.validations) {
			const isInvalid = { ...this.state.isInvalid };
			const errors = { ...this.state.errors };
			switch (validation.type) {
				case validationsTypes.EMPTY_FIELD:
					if (!e.target.value) {
						isInvalid[e.target.name] = true;
						errors[e.target.name] = validation.errorMessage;
						breakLoop = true;
						if (item.name === "password") {
							this.setState({
								errors: errors,
								isInvalid: isInvalid,
								passwordStrengthProgress: 0,
								passwordStrengthProgressColor: "",
								passwordStrength: ""
							});
						} else {
							this.setState({
								errors: errors,
								isInvalid: isInvalid
							});
						}
					} else {
						isInvalid[e.target.name] = false;
						errors[e.target.name] = "";
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					}
					break;
				case validationsTypes.PASSWORD_MISMATCH:
					if (
						(item.name === "confirmPassword" &&
							document.getElementById("password").value !== e.target.value) ||
						(item.name === "password" &&
							document.getElementById("confirmPassword").value !==
								e.target.value)
					) {
						isInvalid[e.target.name] = true;
						errors[e.target.name] = validation.errorMessage;
						breakLoop = true;
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					} else {
						isInvalid[e.target.name] = false;
						errors[e.target.name] = "";
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					}
					break;
				case validationsTypes.CHARACTER_MISMATCH:
					if (!new RegExp(validation.validationRule).test(e.target.value)) {
						isInvalid[e.target.name] = true;
						errors[e.target.name] = validation.errorMessage;
						breakLoop = true;
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					} else {
						isInvalid[e.target.name] = false;
						errors[e.target.name] = "";
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					}
					break;
				default:
					return;
			}
			if (breakLoop) break;
		}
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

	onWarningModalButtonClick = () => {
		this.setState({ isBlocking: true }, () => this.props.history.push(this.state.nextLocation));
		createSetTimeoutPolyFill(() => {
			if (
				document.getElementsByTagName("input").length > 0 &&
				document.getElementsByTagName("input")[0]
			) {
				document.getElementsByTagName("input")[0].focus();
			}
		}, 500);
	};

	onAccountLockedModalButtonClick = () => {
		this.props.history.push("/logout");
	};

	handleBlockedNavigation = nextLocation => {
		if (!this.state.isBlocking) {
			this.handleShowWarningModal(nextLocation);
			return false;
		}
		return true;
	};

	handleShowWarningModal = nextLocation => {
		this.setState({
			showWarningError: true,
			nextLocation: nextLocation.pathname
		});
		createSetTimeoutPolyFill(() => {
			if (
				document.getElementsByTagName("input").length > 0 &&
				document.getElementsByTagName("input")[0]
			) {
				document.getElementsByTagName("input")[0].focus();
			}
		}, 500);
	};

	showSurvey = href => {
		this.state.surveySwitchOff ? this.setState({
			showSurveyModal: true,
			navTohref: href
		}) : this.props.history.push(this.state.navTohref);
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
				if (this.state.navTohref !== "" && isSubmitted) {
					if(isSurveyPosted){
						this.turnoffSurvey();
						this.props.history.push(this.state.navTohref);
					}else{
						this.props.history.push(this.state.navTohref);
					}
				} else {
					this.turnoffSurvey();
					this.props.history.push(this.state.navTohref);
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

	render() {
		const { forgotPasswordData, loading, error } = this.props;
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
								{forgotPasswordData &&
								forgotPasswordData.content.header ? (
									<Header
										onLanguageChange={
											this
												.onChangeFetchForgotPasswordData
										}
										{...forgotPasswordData.content.header}
									/>
								) : (
									""
								)}

								{forgotPasswordData &&
								forgotPasswordData.content.banner ? (
									<Banner
										config={
											forgotPasswordData.content
												.banner.config
										}
										content={
											forgotPasswordData.content
												.banner.content
										}
									/>
								) : (
									""
								)}

								{forgotPasswordData &&
								forgotPasswordData.content.forgotPassword ? (
									<ForgotPasswordForm
										{...this.state}
										config={
											forgotPasswordData.content
												.forgotPassword.config
										}
										content={
											forgotPasswordData.content
												.forgotPassword.content
										}
										onSubmitButtonClicked={
											this.submitButtonClicked
										}
										onHandleChanged={this.handleChange}
										onHandleBlur={this.handleBlur}
										handleBlockedNavigation={
											this.handleBlockedNavigation
										}
										accountLockedModal={
											this.props.forgotPasswordData
												.content.forgotPassword
												.content.modal[0]
												.accountLockedModal
										}
										wrongUserIdModal={
											this.props.forgotPasswordData
												.content.forgotPassword
												.content.modal[1]
												.wrongUserIdModal
										}
										oldPasswordModal={
											this.props.forgotPasswordData
												.content.forgotPassword
												.content.modal[2]
												.oldPasswordModal
										}
										warningModal={
											this.props.forgotPasswordData
												.content.forgotPassword
												.content.modal[3]
												.warningModal
										}
										onWarningModalButtonClick={
											this.onWarningModalButtonClick
										}
										show={this.state.show}
										showAccountLockedError={
											this.state
												.showAccountLockedError
										}
										showWrongUserId={
											this.state.showWrongUserId
										}
										showOldPasswordError={
											this.state.showOldPasswordError
										}
										showWarningError={
											this.state.showWarningError
										}
										showSurvey={this.showSurvey}
										isBlocking={this.state.isBlocking}
										handleClose={this.handleClose}
										onAccountLockedModalButtonClick={
											this
												.onAccountLockedModalButtonClick
										}
										fromForgotPassword={
											this.state.currentPage === 5
												? true
												: false
										}
									/>
								) : (
									""
								)}

								{forgotPasswordData &&
								forgotPasswordData.content.footer ? (
									<Footer
										{...forgotPasswordData.content.footer}
									/>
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
	forgotPasswordData: state.forgotPasswordReducer.forgotPasswordData.forgotPasswordData,
	loading: state.forgotPasswordReducer.loading,
	error: state.forgotPasswordReducer.error,
	validatedUserIdData: state.forgotPasswordReducer.validatedUserIdData.validatedUserIdData,
	validatedSecurityQuestionsData:
		state.forgotPasswordReducer.validatedSecurityQuestionsData.validatedSecurityQuestionsData,
	resetUserPassword: state.forgotPasswordReducer.resetUserPasswordData.resetUserPasswordData
});

const mapDispatchToProps = dispatch =>
	bindActionCreators(
		{
			fetchForgotPasswordData,
			validateUserIdData,
			validateSecurityQuestionsData,
			resetUserPasswordData
		},
		dispatch
	);

ForgotPassword.propTypes = {
	fetchForgotPasswordData: PropTypes.func.isRequired,
	validateUserIdData: PropTypes.func.isRequired,
	error: PropTypes.any,
	loading: PropTypes.bool,
	forgotPasswordData: PropTypes.shape({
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
			forgotPassword: PropTypes.shape({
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
								column: PropTypes.number,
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
								backToLoginLink: PropTypes.shape({
									href: PropTypes.string.isRequired,
									id: PropTypes.string,
									name: PropTypes.string.isRequired,
									target: PropTypes.string,
									text: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									iconDetails: PropTypes.shape({
										altText: PropTypes.string.isRequired,
										href: PropTypes.string.isRequired,
										url: PropTypes.string.isRequired,
										value: PropTypes.string
									}),
									text: PropTypes.string
								}),
								primaryButton: PropTypes.shape({
									href: PropTypes.string.isRequired,
									id: PropTypes.string.isRequired,
									name: PropTypes.string.isRequired,
									target: PropTypes.string,
									text: PropTypes.string.isRequired.isRequired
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
										).isRequired,
										guidelineInfo: PropTypes.shape({
											config: PropTypes.shape({
												theme: PropTypes.string,
												id: PropTypes.string,
												align: PropTypes.string
											}),
											content: PropTypes.shape({
												id: PropTypes.string,
												title:
													PropTypes.string
														.isRequired,
												iconDetails: PropTypes.shape(
													{
														url:
															PropTypes.string,
														altText:
															PropTypes.string
													}
												).isRequired,
												guidelines: PropTypes.arrayOf(
													PropTypes.string
														.isRequired
												)
											})
										})
									})
								).isRequired
							})
						})
					),
					modal: PropTypes.arrayOf(
						PropTypes.shape({
							accountLockedModal: PropTypes.object,
							wrongUserIdModal: PropTypes.object
						})
					),
					questions: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string.isRequired,
							value: PropTypes.string.isRequired
						})
					).isRequired
				})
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
			})
		}).isRequired
	}),
	validatedUserIdData: PropTypes.shape({
		questionId: PropTypes.string.isRequired,
		success: PropTypes.bool.isRequired,
		statusCode: PropTypes.string
	}),
	validatedSecurityQuestionsData: PropTypes.shape({
		success: PropTypes.bool,
		accountStatus: PropTypes.string,
		data: PropTypes.shape({
			questionId: PropTypes.string.isRequired
		}),
		authToken: PropTypes.string.isRequired
	}),
	validateSecurityQuestionsData: PropTypes.func,
	resetUserPasswordData: PropTypes.func,
	resetUserPassword: PropTypes.shape({
		success: PropTypes.bool.isRequired,
		statusCode: PropTypes.bool.isRequired
	})
};

ForgotPasswordForm.defaultProps = {
	config: {
		theme: "theme-background-light-grey",
		id: "",
		align: "",
		height: "tall",
		columns: 2
	},
	content: {
		pages: [
			{
				config: {
					theme: "theme-background-light-grey",
					id: "",
					height: "tall"
				},
				content: {
					headline: {
						text: "Forgot Password",
						iconDetails: {
							url: "",
							altText: "",
							value: "",
							href: ""
						}
					},
					primaryField: [
						{
							fieldType: "INPUT",
							dataType: "text",
							fieldLabel: "User Id",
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
							name: "userId",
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
						href: "",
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
						text: "Forgot Password",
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
							name: "q0",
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
					height: "tall"
				},
				content: {
					headline: {
						text: "Forgot Password",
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
							name: "q1",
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
					height: "tall"
				},
				content: {
					headline: {
						text: "Forgot Password",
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
							name: "q2",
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
					height: "tall"
				},
				content: {
					headline: {
						text: "Forgot Password",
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
							dataType: "password",
							fieldLabel: "Password",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								},
								{
									type: "CHARACTER_MISMATCH",
									validationRule: "",
									errorMessage:
										"Follow Password guidelines when selecting your password"
								}
							],
							placeHolder: "Password",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "password",
							isRequired: 1,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValu: ""
						},
						{
							fieldType: "CHECKBOX",
							dataType: "",
							fieldLabel: "Show Password",
							validations: [],
							placeHolder: "",
							textAlign: "right",
							defaultValue: "",
							hint: "",
							name: "showPassword",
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
							fieldType: "PROGRESSBAR",
							dataType: "",
							fieldLabel: "Password Strength",
							validations: [],
							placeHolder: "",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "passwordStrength",
							isRequired: 0,
							prefix: "",
							suffix: "",
							options: [],
							minLength: "",
							maxLength: "",
							minValue: "",
							maxValue: "",
							guidelineInfo: {
								config: {
									theme: "guidelineInfo",
									id: "",
									align: "left"
								},
								content: {
									title: "Password Guidelines:",
									iconDetails: {
										url:
											"/src/resources/images/info_icon.png",
										altText: "Apply for benefits"
									},
									guidelines: [
										"Must be 10 to 32 characters",
										"Password is case-sensitive",
										"Must include at least one upper case, one lower case, one number, and one special character.",
										"Allowable Special characters are: question mark (?), pound sign (#), at sign (@), underscore (_), equal sign (=), dollar sign ($), colon (:), hyphen (-), or period (.)"
									]
								}
							}
						},
						{
							fieldType: "INPUT",
							dataType: "password",
							fieldLabel: "Confirm  Password",
							validations: [
								{
									type: "EMPTY_FIELD",
									validationRule: "",
									errorMessage: "Field can not be left blank"
								},
								{
									type: "PASSWORD_MISMATCH",
									validationRule: "",
									errorMessage: "Your passwords must match"
								}
							],
							placeHolder: "Confirm  Password",
							textAlign: "left",
							defaultValue: "",
							hint: "",
							name: "confirmPassword",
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
							fieldType: "CHECKBOX",
							dataType: "",
							fieldLabel: "Show Password",
							validations: [],
							placeHolder: "",
							textAlign: "right",
							defaultValue: "",
							hint: "",
							name: "showConfirmPassword",
							isRequired: 0,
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
						text: "",
						iconDetails: {
							url: "",
							altText: "",
							title: "",
							href: ""
						}
					},
					primaryField: [
						{
							fieldType: "IMAGE",
							url: "/src/resources/images/success_icon.png",
							altText: "",
							title: "",
							href: "",
							dataType: "",
							fieldLabel: "",
							validations: [],
							placeHolder: "",
							textAlign: "right",
							defaultValue: "",
							hint: "",
							name: "successImage",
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
							fieldType: "LABEL",
							dataType: "",
							fieldLabel: "Password changed successfully.",
							validations: [],
							placeHolder: "",
							textAlign: "right",
							defaultValue: "",
							hint: "",
							name: "successMessage",
							isRequired: 0,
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
						text: "LOGIN",
						target: "",
						name: "loginButton"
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
						text: "Forgot Password",
						iconDetails: {
							url: "",
							altText: "",
							title: "",
							href: ""
						}
					},
					primaryField: [
						{
							fieldType: "LABEL",
							dataType: "text",
							fieldLabel: "..............",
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
							name: "",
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
				accountLockedModal: {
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
					paragraph: "Text-PH-MSG031"
				}
			}
		],
		questions: [
			{
				id: "q1",
				value: "Who is your favorite actor?"
			},
			{
				id: "q2",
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
				id: "q5",
				value: "What is your favorite social media website?"
			},
			{
				id: "q6",
				value: "What is your mother's maiden name?"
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
	className: "forgotPasswordForm"
};

export default connect(
	mapStateToProps,
	mapDispatchToProps
)(ForgotPassword);
