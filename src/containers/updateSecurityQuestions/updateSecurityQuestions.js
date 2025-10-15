import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import Storage from '../../utils/storage';
import {
	fetchUpdateSecurityQuestionsData, saveUpdateSecurityQuestionsData
} from '../../actions/updateSecurityQuestions/updateSecurityQuestionsActions';
import Loader from '../../components/loader/loader';
import Header from '../../components/header/header';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import Banner from '../../components/banner/banner';
import SecurityQuestionUpdateForm from '../../components/securityQuestionUpdateForm/securityQuestionUpdateForm';
import Footer from '../../components/footer/footer';

import * as validationsTypes from '../../constants/validationsTypes';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';


class UpdateSecurityQuestions extends Component {
	constructor(props) {
		super(props);
		this.onAccountLockedModalButtonClick = this.onAccountLockedModalButtonClick.bind(this);
		this.handleBlockedNavigation = this.handleBlockedNavigation.bind(this);
		this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
		this.handleChange = this.handleChange.bind(this);
		this.onClickSubmit = this.onClickSubmit.bind(this);
		this.onClickGoBack = this.onClickGoBack.bind(this);
		this.handleBlur = this.handleBlur.bind(this);
		this.state = {
			passwordStrength: '',
			passwordStrengthProgress: 0,
			forgotPasswordFormData: {
				confirmNewPassword: '',
				currentPassword: '',
				newPassword: '',
				showNewPassword: false,
				showConfirmNewPassword: false
			},
			errors: {},
			isInvalid: {},
			passwordStrengthProgressColor: '',
			label: '',
			currentPage: this.props.location.state && this.props.location.state.fromLoginScreen ? 0 : 1,
			validate: false,
			show: false,
			showOldPasswordError: false,
			showInvalidCredentialModal: false,
			showSuccessModal: false,
			showErrorModal: false,
			showWarningModal: false,
			nextLocation: '',
			isBlocking: false,
			isSubmitted: false,
			formErrors: null,
			formDataSet: null,
			formValid: false,
			isFormSubmited: false,
			showSubmitModal: false,
			benifitToggle: true,
			isRedirectLogin: false
		};
	}


	handleChange = (e, subIndex, field) => {
		const { questions } = this.state.formDataSet;
		let formDataSet = {};
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;
		let value = '';
		let maxLength = 0;
		if (field && field.maxLength) {
			maxLength = parseInt(field.maxLength);
		}
		if (maxLength > 0 && e.target.value.length > maxLength) {
			return;
		}

		if (target.name !== 'showPassword' && target.name !== 'showConfirmPassword') {
			if (currTarget.type === 'checkbox') {
				fields[target.name] = currTarget.checked;
				value = currTarget.checked;
			} else if (target.name === 'questionId' || target.name === 'answer') {
				fields.questions = [...questions];
				fields.questions[subIndex][target.name] = target.value;
				value = target.value === 'q0' ? '' : target.value;
			} else {
				fields[target.name] = target.value;
				value = target.value;
			}
			if (target.name === 'password') {
				this.getPasswordStrength(target.name, value);
			}
			formDataSet = {
				...this.state.formDataSet,
				...fields
			};

			this.setState({
				formDataSet: formDataSet
			}, () => {
				if (currTarget.type === 'checkbox') {
					this.validateField(
						target.name, value, fields, subIndex, true
					);
				}
			});
		} else {
			if (currTarget.type === 'checkbox') {
				fields[target.name] = currTarget.checked;
			} else {
				fields[target.name] = target.value;
			}
			this.setState(fields);
		}
	}
	onClickGoBack = (e) => {
		e.preventDefault();
		this.props.history.push('/user/my-account');
	}
	handleBlur = (e, subIndex) => {
		const { questions } = this.state.formDataSet;
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;
		let value = '';
		if (
			target.name !== 'showPassword'
			&& target.name !== 'showConfirmPassword'
		) {
			if (currTarget.type === 'checkbox') {
				fields[target.name] = currTarget.checked;
				value = currTarget.checked;
			} else if (
				target.name === 'questionId'
				|| target.name === 'answer'
			) {
				fields.questions = [...questions];
				fields.questions[subIndex][target.name] = target.value;
				value = target.value === 'q0' ? '' : target.value;
			} else {
				fields[target.name] = target.value;
				value = target.value;
			}
			if (currTarget.type !== 'checkbox') {
				this.validateField(
					target.name, value, fields, subIndex, true
				);
			}
		}
	}
	createSaveJSON = () => {
		const { formDataSet, formValid, formErrors } = this.state;
		const saveJSON = { ...formDataSet };
		const defaultLangObj = Storage.getItem('defaultLangCode');
		let isFormValid = true;
		for (const fieldErrors in formErrors) {
			if (formErrors.hasOwnProperty(fieldErrors)) {
				if (Array.isArray(formErrors[fieldErrors])) {
					for (const fieldError of formErrors[fieldErrors]) {
						for (const field in fieldError) {
							if (fieldError.hasOwnProperty(field)) {
								if (!fieldError[field].isValid) {
									isFormValid = fieldError[field].isValid;
									break;
								}
							}
						}
					}
				} else {
					if (!formErrors[fieldErrors].isValid) {
						isFormValid = formErrors[fieldErrors].isValid;
						break;
					}
				}
			}
		}
		if (isFormValid) {
			saveJSON.consumerAccountId = Storage.getItem('consumerAccountId');
			saveJSON.authToken = Storage.getItem('token');
			this.props.saveUpdateSecurityQuestionsData(defaultLangObj, saveJSON).then(() => {
				this.onShowSubmitModal(true);
			});
		} else {
			this.scrollToErrorField(formErrors);
		}
	}
	onShowSubmitModal = (showSubmitModal) => {
		this.setState({ showSubmitModal: showSubmitModal, showWarningModal: false });
	}
	scrollToErrorField = (formErrors) => {
		setImmediate(() => {
			for (const field in formErrors) {
				if (!formErrors[field].isValid) {
					Element.prototype.documentOffsetTop = function () {
						return this.offsetTop +
							(this.offsetParent ? this.offsetParent
								.documentOffsetTop() : 0);
					};
					const top =
						document.querySelector(`#${field}`)
							.documentOffsetTop() - (window.innerHeight / 2);
					window.scrollTo(0, top);
					if (document.getElementById(field)) {
						document.getElementById(field).focus();
					}
					if (document.getElementById(`${field}-radio-0`)) {
						document.getElementById(`${field}-radio-0`).focus();
					}
					break;
				}
			}
		});
	};

	validateField(fieldName, value, fields, subIndex, isTouched) {
		const fieldValidationErrors = {
			...this.state.formErrors
		};
		let fieldValidationError = null;
		const fieldKey = Object.keys(fields)[0];
		if (typeof fields[fieldKey] === 'object') {
			fieldValidationError =
				fieldValidationErrors[fieldKey][subIndex][fieldName];
		} else {
			fieldValidationError = fieldValidationErrors[fieldName];
		}
		if (isTouched !== undefined) {
			fieldValidationError.isTouched = isTouched;
		}
		let validationObj = {};
		validationObj =
			this.getFieldIsValid(
				value,
				fieldValidationError
			);
		if (typeof fields[fieldKey] === 'object') {
			fieldValidationErrors[fieldKey][subIndex][fieldName] = {
				...validationObj.fieldValidationError
			};
		} else {
			fieldValidationErrors[fieldName] = {
				...validationObj.fieldValidationError
			};
		}
		this.customValidation(
			fieldName, value, validationObj, fieldKey, subIndex
		);
	}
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
	}
	getFieldIsValid = (value, fieldValidationError) => {
		let validationObj = {
			fieldValidationError: fieldValidationError,
			errcount: 0
		};
		if (+fieldValidationError.isRequired === 1) {
			validationObj =
				this.checkValidationByValidationTypes(value, fieldValidationError);
		} else {
			if (value) {
				validationObj =
					this.checkValidationByValidationTypes(value, fieldValidationError);
			}
		}
		return validationObj;
	}
	checkValidationByValidationTypes = (value, fieldValidationError) => {
		const validationTypes = ['empty', 'email', 'password',
			'integer', 'characterMismatch'];
		let errcount = 0;
		let activeValidator = null;
		validationTypes.forEach(validationType => {
			activeValidator = fieldValidationError.validations
				.filter(validation =>
					validation.type === validationType);
			if (activeValidator.length) {
				if (validationType === 'empty') {
					if (!value) {
						errcount++;
						fieldValidationError
							.activeValidator = activeValidator[0];
					}
				}
				if (!errcount) {
					if (validationType === 'integer') {
						if (!new RegExp(activeValidator[0].validationRule)
							.test(value)) {
							errcount++;
							fieldValidationError
								.activeValidator = activeValidator[0];
						} else if (fieldValidationError.minValue &&
							+value <=
							fieldValidationError.minValue) {
							errcount++;
							fieldValidationError
								.activeValidator = activeValidator[0];
						}
					} else {
						if (!new RegExp(activeValidator[0].validationRule)
							.test(value)) {
							errcount++;
							fieldValidationError
								.activeValidator = activeValidator[0];
						}
					}
				}
			}
		});
		return {
			fieldValidationError: fieldValidationError,
			errcount: errcount
		};
	}

	customValidation = (
		fieldName, value, validationObj, fieldKey, subIndex
	) => {
		const { formErrors, formDataSet } = this.state;
		const fieldValidationErrors = {
			...formErrors
		};
		let errcount = validationObj.errcount;
		switch (fieldName) {
			case 'contactViaMobile':
				if (!errcount && value) {
					if (!formDataSet.mobileNumber) {
						errcount++;
						const activeValidator =
							fieldValidationErrors.mobileNumber
								.validations
								.filter(validation =>
									validation.type === 'contactViaMobile');
						if (activeValidator.length) {
							fieldValidationErrors.mobileNumber.activeValidator =
								activeValidator[0];
							fieldValidationErrors.mobileNumber.isTouched = true;
						}
					}
				}
				if (!errcount) {
					fieldValidationErrors.mobileNumber.isValid = true;
					fieldValidationErrors[fieldName].activeValidator = {};
				} else {
					fieldValidationErrors.mobileNumber.isValid = false;
				}
				break;
			case 'questionId':
			case 'answer':
				if (!errcount) {
					fieldValidationErrors[fieldKey][subIndex][fieldName]
						.isValid = true;
					fieldValidationErrors[fieldKey][subIndex][fieldName]
						.activeValidator = {};
				} else {
					fieldValidationErrors[fieldKey][subIndex][fieldName]
						.isValid = false;
				}
				break;
			case 'emailId':
				if (!errcount) {
					fieldValidationErrors[fieldName].isValid = true;
					fieldValidationErrors[fieldName].activeValidator = {};
				} else {
					fieldValidationErrors[fieldName].isValid = false;
				}
				break;
			case 'password':
				if (!errcount) {
					fieldValidationErrors[fieldName].isValid = true;
					fieldValidationErrors[fieldName].activeValidator = {};
				} else {
					fieldValidationErrors[fieldName].isValid = false;
				}
				break;
			case 'confirmPassword':
				if (
					!errcount
					&& formDataSet.password
					&& value
					&& formDataSet.password !== value
				) {
					errcount++;
					const activeValidator =
						fieldValidationErrors[fieldName]
							.validations
							.filter(validation =>
								validation.type === 'passwordMatch');
					if (activeValidator.length) {
						fieldValidationErrors[fieldName].activeValidator =
							activeValidator[0];
					}
				}

				if (!errcount) {
					fieldValidationErrors[fieldName].isValid = true;
					fieldValidationErrors[fieldName].activeValidator = {};
				} else {
					fieldValidationErrors[fieldName].isValid = false;
				}
				break;
			default:
				if (!errcount) {
					fieldValidationErrors[fieldName].isValid = true;
					fieldValidationErrors[fieldName].activeValidator = {};
				} else {
					fieldValidationErrors[fieldName].isValid = false;
				}
				break;
		}
		this.setState({
			formErrors: fieldValidationErrors
		}, this.validateForm);
	}

	validateForm() {
		let formValid = true;
		const { formErrors, formDataSet } = this.state;
		const formErrorKeys = Object.keys(formErrors);
		for (let i = 0; i < formErrorKeys.length; i++) {
			const fieldName = formErrorKeys[i];
			if (typeof formDataSet[fieldName] === 'object') {
				for (let j = 0; j < formErrors[fieldName].length; j++) {
					const fieldObj = formErrors[fieldName][j];
					const fieldKeys = Object.keys(fieldObj);
					for (let k = 0; k < fieldKeys.length; k++) {
						if (!fieldObj[fieldKeys[k]].isValid) {
							formValid = fieldObj[fieldKeys[k]].isValid;
							return false;
						}
					}
					if (!formValid) break;
				}
				if (!formValid) break;
			} else {
				if (!formErrors[fieldName].isValid) {
					formValid = formErrors[fieldName].isValid;
					break;
				}
			}
		}
		this.setState({
			formValid: formValid
		});
	}

	onClickSubmit = (e) => {
		e.preventDefault();
		const { formDataSet, formErrors } = this.state;
		this.setState({ isFormSubmited: true });
		const fieldValidationErrors = {
			...formErrors
		};
		Object.keys(fieldValidationErrors).forEach((fieldName, index) => {
			if (typeof formDataSet[fieldName] === 'object') {
				formDataSet[fieldName].forEach((fieldObj, fieldIndex) => {
					Object.keys(fieldObj).forEach(fldName => {
						this.validateField(
							fldName,
							fieldObj[fldName] === 'q0' ?
								'' : fieldObj[fldName],
							{ [fieldName]: formDataSet[fieldName] },
							fieldIndex
						);
					});
				});
			} else {
				this.validateField(
					fieldName,
					formDataSet[fieldName],
					{ [fieldName]: formDataSet[fieldName] },
					index
				);
			}
		});
		this.createSaveJSON();
	}
	setPrevActiveValidator = (curFormErrors, item) => {
		const { formErrors } = this.state;
		if (formErrors) {
			curFormErrors[item.name].isValid = formErrors[item.name].isValid;
			curFormErrors[item.name].isTouched = formErrors[item.name].isTouched;
			if (formErrors[item.name].activeValidator !== {} && formErrors[item.name].activeValidator.type) {
				const activeValidator = curFormErrors[item.name].validations.filter((elem) => elem.type === formErrors[item.name].activeValidator.type);
				if (activeValidator.length) {
					curFormErrors[item.name].activeValidator = activeValidator[0];
				}
			}
		}
		return curFormErrors;
	}
	setInitialState() {
		const fields = {};
		const formData = {};
		let formErrors = {};
		const { content } = this.props.updateSecurityQuestionsPageData.content.securityQuestion;
		const { formDataSet } = this.state;

		const {
			currentPassword,
			primaryFields,
			securityQuestions
		} = content;
		const fieldTypeArr = ['input', 'checkbox', 'select', 'progessbar'];
		primaryFields.forEach((item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				formErrors[item.name] = this.getFormErrorRules(item);
				formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
			}
		});
		currentPassword.forEach((item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				formErrors[item.name] = this.getFormErrorRules(item);
				formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
			}
		});

		formData.questions = [];
		formErrors.questions = [];
		const stateFormErrors = this.state.formErrors;
		securityQuestions.fields.forEach((item, index) => {
			const question = {};
			const errQuestion = {};
			item.subFields.forEach((subField) => {
				if (fieldTypeArr.includes(subField.fieldType.toLowerCase())) {
					question[subField.name] = formDataSet && formDataSet.questions.length ? formDataSet.questions[index][subField.name] : subField.defaultValue;
					errQuestion[subField.name] = this
						.getFormErrorRules(subField);
					if (stateFormErrors) {
						const stateFormError = stateFormErrors.questions[index];
						errQuestion[subField.name].isValid = stateFormError[subField.name].isValid;
						errQuestion[subField.name].isTouched = stateFormError[subField.name].isTouched;
						if (stateFormError[subField.name].activeValidator !== {} && stateFormError[subField.name].activeValidator.type) {
							const activeValidator = errQuestion[subField.name].validations.filter((elem) => elem.type === stateFormError[subField.name].activeValidator.type);
							if (activeValidator.length) {
								errQuestion[subField.name].activeValidator = activeValidator[0];
							}
						}
					}
				}
			});
			formData.questions.push(question);
			formErrors.questions.push(errQuestion);
		});

		fields.formErrors = formErrors;
		fields.formDataSet = formData;
		this.setState(fields);
	}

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
						if (item.name === 'newPassword') {
							this.setState({
								errors: errors,
								isInvalid: isInvalid,
								passwordStrengthProgress: 0,
								passwordStrengthProgressColor: '',
								passwordStrength: ''
							});
						} else {
							this.setState({
								errors: errors,
								isInvalid: isInvalid
							});
						}
					} else {
						isInvalid[e.target.name] = false;
						errors[e.target.name] = '';
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					}
					break;
				case validationsTypes.PASSWORD_MISMATCH:
					if ((item.name === 'confirmNewPassword' &&
						document.getElementById('newPassword').value !== e.target.
							value)
						|| ((item.name === 'newPassword' &&
							document.getElementById('confirmNewPassword')
								.value !== e.target.value))) {
						isInvalid[e.target.name] = true;
						errors[e.target.name] = validation.errorMessage;
						breakLoop = true;
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					} else {
						isInvalid[e.target.name] = false;
						errors[e.target.name] = '';
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					}
					break;
				case validationsTypes.CHARACTER_MISMATCH:
					if (!new RegExp(validation.validationRule)
						.test(e.target.value)) {
						isInvalid[e.target.name] = true;
						errors[e.target.name] = validation.errorMessage;
						breakLoop = true;
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					} else {
						isInvalid[e.target.name] = false;
						errors[e.target.name] = '';
						this.setState({
							errors: errors,
							isInvalid: isInvalid
						});
					}
					break;
				default:
					return;
			}
			if (breakLoop)
				break;
		}
	}

	handleClose = () => {
		this.setState({
			show: false,
			showOldPasswordError: false,
			showInvalidCredentialModal: false,
			showSuccessModal: false,
			showErrorModal: false,
			showWarningModal: false
		});
	}

	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.fetchUpdateSecurityQuestionsData(defaultLangObj).then(() => {
				this.setInitialState();
				createSetTimeoutPolyFill(() => {
					this.scrollToTop();
				}, 1000);
			});
		} else {
			this.props.fetchUpdateSecurityQuestionsData().then(() => {
				this.setInitialState();
				createSetTimeoutPolyFill(() => {
					this.scrollToTop();
				}, 1000);
			});
		}
	}

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	}

	onChangeFetchUpdateSecurityQuestionsData = languageOption => {
		this.props.fetchUpdateSecurityQuestionsData(languageOption.value)
			.then(() => {
				this.setInitialState();
				createSetTimeoutPolyFill(() => {
					this.scrollToTop();
				}, 1000);
				/* setImmediate(() => {
					const pages = this.props.updateSecurityQuestionsPageData.content.securityQuestion.content.pages;
					const questions = this.props.updateSecurityQuestionsPageData.content.securityQuestion.content.questions;
					if (this.state.isSubmitted === false) {
						if (this.state.currentPage === 0) {
							if (this.state.isInvalid.newPassword) {
								if (this.state.forgotPasswordFormData.newPassword === '') {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'newPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.EMPTY_FIELD) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											newPassword: (this.state.forgotPasswordFormData
												.newPassword === '')
										},
										errors: {
											...this.state.errors,
											newPassword: error.newPassword
										}
									});
								} else {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'newPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.CHARACTER_MISMATCH && !(new RegExp(validation.validationRule)
													.test(this.state.forgotPasswordFormData
														.newPassword))) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											newPassword: true
										},
										errors: {
											...this.state.errors,
											newPassword: error.newPassword
										}
									});
								}
							}

							if (this.state.isInvalid.confirmNewPassword) {
								if (this.state.forgotPasswordFormData.confirmNewPassword === '') {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'confirmNewPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.EMPTY_FIELD) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											confirmNewPassword: (this.state.forgotPasswordFormData
												.confirmNewPassword === '')
										},
										errors: {
											...this.state.errors,
											confirmNewPassword: error.confirmNewPassword
										}
									});
								} else if ((this.state.forgotPasswordFormData.confirmNewPassword !== '' && this.state.forgotPasswordFormData.newPassword !==
									this.state.forgotPasswordFormData.confirmNewPassword)) {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'confirmNewPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes
													.PASSWORD_MISMATCH) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											confirmNewPassword: true
										},
										errors: {
											...this.state.errors,
											confirmNewPassword: error.confirmNewPassword
										}
									});
								}
							}
						}
						else if (this.state.currentPage === 1) {
							if (this.state.isInvalid.currentPassword) {
								if (this.state.forgotPasswordFormData.currentPassword === '') {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'currentPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.EMPTY_FIELD) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											currentPassword: (this.state.forgotPasswordFormData
												.currentPassword === '')
										},
										errors: {
											...this.state.errors,
											currentPassword: error.currentPassword
										}
									});
								} else {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'currentPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.CHARACTER_MISMATCH && !(new RegExp(validation.validationRule)
													.test(this.state.forgotPasswordFormData
														.currentPassword))) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											currentPassword: true
										},
										errors: {
											...this.state.errors,
											currentPassword: error.currentPassword
										}
									});
								}
							}

							if (this.state.isInvalid.newPassword) {
								if (this.state.forgotPasswordFormData.newPassword === '') {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'newPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.EMPTY_FIELD) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											newPassword: (this.state.forgotPasswordFormData
												.newPassword === '')
										},
										errors: {
											...this.state.errors,
											newPassword: error.newPassword
										}
									});
								} else {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'newPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.CHARACTER_MISMATCH && !(new RegExp(validation.validationRule)
													.test(this.state.forgotPasswordFormData
														.newPassword))) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											newPassword: true
										},
										errors: {
											...this.state.errors,
											newPassword: error.newPassword
										}
									});
								}
							}

							if (this.state.isInvalid.confirmNewPassword) {
								if (this.state.forgotPasswordFormData.confirmNewPassword === '') {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'confirmNewPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes.EMPTY_FIELD) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											confirmNewPassword: (this.state.forgotPasswordFormData
												.confirmNewPassword === '')
										},
										errors: {
											...this.state.errors,
											confirmNewPassword: error.confirmNewPassword
										}
									});
								} else if ((this.state.forgotPasswordFormData.confirmNewPassword !== '' && this.state.forgotPasswordFormData.newPassword !==
									this.state.forgotPasswordFormData.confirmNewPassword)) {
									const error = {};
									pages[this.state.currentPage].content.primaryField.map((field) => {
										if (field.name === 'confirmNewPassword' &&
											field.validations.length !== 0) {
											field.validations.map((validation) => {
												if (validation.type === validationsTypes
													.PASSWORD_MISMATCH) {
													error[field.name] = validation.errorMessage;
												}
											});
										}
									});

									this.setState({
										isInvalid: {
											...this.state.isInvalid,
											confirmNewPassword: true
										},
										errors: {
											...this.state.errors,
											confirmNewPassword: error.confirmNewPassword
										}
									});
								}
							}
						}
					}
					else {
						this.submitButtonClicked(pages, questions, false);
					}
				}); */
			});
	}

	submitButtonClicked = (pages, submit = true) => {
		if ((this.state.currentPage === 0 &&
			this.state.forgotPasswordFormData.newPassword === '') ||
			(this.state.currentPage === 0 &&
				this.state.forgotPasswordFormData.confirmNewPassword === '')) {
			const error = {};
			pages[this.state.currentPage].content.primaryField.map((field) => {
				if ((field.name === 'newPassword' ||
					field.name === 'confirmNewPassword') &&
					field.validations.length !== 0) {
					field.validations.map((validation) => {
						if (validation.type === validationsTypes.EMPTY_FIELD) {
							error[field.name] = validation.errorMessage;
						}
					});
				}
			});

			this.setState({
				isInvalid: {
					...this.state.isInvalid,
					newPassword: (this.state.forgotPasswordFormData
						.newPassword === ''),
					confirmNewPassword: (this.state.forgotPasswordFormData
						.confirmNewPassword === '')
				},
				errors: {
					...this.state.errors,
					newPassword: error.newPassword,
					confirmNewPassword: error.confirmNewPassword
				},
				isSubmitted: true
			});
		}
		else if ((this.state.currentPage === 0 &&
			this.state.forgotPasswordFormData.newPassword !==
			this.state.forgotPasswordFormData.confirmNewPassword)) {
			const error = {};
			pages[this.state.currentPage].content.primaryField.map((field) => {
				if (field.name === 'confirmNewPassword' &&
					field.validations.length !== 0) {
					field.validations.map((validation) => {
						if (validation.type === validationsTypes
							.PASSWORD_MISMATCH) {
							error[field.name] = validation.errorMessage;
						}
					});
				}
			});

			this.setState({
				isInvalid: {
					...this.state.isInvalid,
					confirmNewPassword: true
				},
				errors: {
					...this.state.errors,
					confirmNewPassword: error.confirmNewPassword
				},
				isSubmitted: true
			});
		}
		else if (this.state.currentPage === 0 && this.state.forgotPasswordFormData.newPassword !== '' &&
			this.state.forgotPasswordFormData.confirmNewPassword !== '') {

			if (submit) {
				this.saveUpdateSecurityQuestionsData(pages);
			}
		}
		else if ((this.state.currentPage === 1 &&
			this.state.forgotPasswordFormData.currentPassword === '') || (this.state.currentPage === 1 &&
				this.state.forgotPasswordFormData.newPassword === '') ||
			(this.state.currentPage === 1 &&
				this.state.forgotPasswordFormData.confirmNewPassword === '')) {
			const error = {};
			pages[this.state.currentPage].content.primaryField.map((field) => {
				if ((field.name === 'newPassword' ||
					field.name === 'confirmNewPassword' ||
					field.name === 'currentPassword') &&
					field.validations.length !== 0) {
					field.validations.map((validation) => {
						if (validation.type === validationsTypes.EMPTY_FIELD) {
							error[field.name] = validation.errorMessage;
						}
					});
				}
			});

			this.setState({
				isInvalid: {
					...this.state.isInvalid,
					newPassword: (this.state.forgotPasswordFormData
						.newPassword === ''),
					confirmNewPassword: (this.state.forgotPasswordFormData
						.confirmNewPassword === ''),
					currentPassword: (this.state.forgotPasswordFormData
						.currentPassword === '')
				},
				errors: {
					...this.state.errors,
					newPassword: error.newPassword,
					confirmNewPassword: error.confirmNewPassword,
					currentPassword: error.currentPassword
				},
				isSubmitted: true
			});
		}
		else if ((this.state.currentPage === 1 &&
			this.state.forgotPasswordFormData.newPassword !==
			this.state.forgotPasswordFormData.confirmNewPassword)) {
			const error = {};
			pages[this.state.currentPage].content.primaryField.map((field) => {
				if (field.name === 'confirmNewPassword' &&
					field.validations.length !== 0) {
					field.validations.map((validation) => {
						if (validation.type === validationsTypes
							.PASSWORD_MISMATCH) {
							error[field.name] = validation.errorMessage;
						}
					});
				}
			});

			this.setState({
				isInvalid: {
					...this.state.isInvalid,
					confirmNewPassword: true
				},
				errors: {
					...this.state.errors,
					confirmNewPassword: error.confirmNewPassword
				},
				isSubmitted: true
			});
		}
		else if (this.state.currentPage === 1 && this.state.forgotPasswordFormData.currentPassword !== '' && this.state.forgotPasswordFormData.newPassword !== '' &&
			this.state.forgotPasswordFormData.confirmNewPassword !== '') {

			if (submit) {
				this.saveUpdateSecurityQuestionsData();
			}
		}
	}

	postUpdateSecurityQuestionsData = () => {
		const authToken = (this.props.validData && this.props.validData.authToken) ? this.props.validData.authToken : (Storage.getItem('token')) ? Storage.getItem('token') : '';

		const userId = (this.props.validData && this.props.validData.userId) ? this.props.validData.userId : (this.props.invalidData && this.props.invalidData.userId) ? this.props.invalidData.userId : (Storage.getItem('userId')) ? Storage.getItem('userId') : '';

		const password = this.state.forgotPasswordFormData.newPassword;
		const oldPassword = this.state.forgotPasswordFormData.currentPassword === '' ? this.props.validData && this.props.validData.password ? this.props.validData.password : this.props.invalidData && this.props.invalidData.password ? this.props.invalidData.password : this.state.forgotPasswordFormData.currentPassword : this.state.forgotPasswordFormData.currentPassword;

		this.props.saveUpdateSecurityQuestionsData(authToken, oldPassword, password, userId)
			.then(res => {
				if (res.success && res.statusCode === 200) {
					this.setState({ showSuccessModal: true });
				}
				else if (!res.success && res.statusCode === 419) {
					this.setState({ showOldPasswordError: true }, () => {
						this.scrollToTop();
					});
				}
				else if (!res.success && res.statusCode === 460) {
					this.setState({ showInvalidCredentialModal: true }, () => {
						this.scrollToTop();
					});
				}
				else if (!res.success && res.statusCode === 420) {
					this.setState({ showAccountLockedModal: true }, () => {
						this.scrollToTop();
					});
				}
			});
	}

	getPasswordStrength = (e, item) => {
		if (item.name === 'newPassword') {
			let progress = 0;
			let strength = '';
			const fields = {};
			const characterMismatch = item.validations.filter(validation => {
				return validation.type === validationsTypes.CHARACTER_MISMATCH;
			});
			if (e.target.value && characterMismatch.length === 1) {
				if (new RegExp(characterMismatch[0].validationRule)
					.test(e.target.value)) {
					progress = 100;
					strength = 'Strong';
				} else {
					progress = 100;
					strength = 'Weak';
				}
			}
			fields.passwordStrengthProgress = progress;
			fields.passwordStrength = strength;
			this.setState(fields);
		}
	}

	onWarningModalButtonClick = () => {
		this.setState({ isBlocking: true },
			() =>
				this.props.history.push(this.state.nextLocation));
	}

	onAccountLockedModalButtonClick = () => {
		this.props.history.push({
			pathname: '/logout', state: {
				fromChangePasswordScreen: this.props.location.state && this.props.location.state.fromLoginScreen
			}
		});
	}

	onSubmitModalButtonClick = () => {
		this.props.history.push('/user/my-account');
	}

	handleBlockedNavigation = (nextLocation) => {
		if (!this.state.isBlocking) {
			this.handleShowWarningModal(nextLocation);
			return false;
		}
		return true;
	}

	handleShowWarningModal = (nextLocation) => {
		this.setState({
			showWarningModal: true,
			nextLocation: nextLocation.pathname
		});
	}

	render() {
		const { updateSecurityQuestionsPageData, loading, error } = this.props;
		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{updateSecurityQuestionsPageData &&
									updateSecurityQuestionsPageData.content.header ?
									<Header
										onLanguageChange={this.onChangeFetchUpdateSecurityQuestionsData}
										{...updateSecurityQuestionsPageData
											.content.header}
									/>
									: ''
								}

								{updateSecurityQuestionsPageData &&
									updateSecurityQuestionsPageData.content.banner ?
									<Banner
										config={updateSecurityQuestionsPageData.content.banner.config}
										content={updateSecurityQuestionsPageData.content.banner.content}
									/> : ''
								}

								{updateSecurityQuestionsPageData &&
									updateSecurityQuestionsPageData.content.securityQuestion ?
									<SecurityQuestionUpdateForm
										{...this.state}
										updateSecurityQuestions={this.props.securityQuestion}
										config={updateSecurityQuestionsPageData
											.content.securityQuestion.config}
										content={updateSecurityQuestionsPageData
											.content.securityQuestion.content}
										onShowSubmitModal={this.onShowSubmitModal}
										onClickSubmit={this.onClickSubmit}
										onClickGoBack={this.onClickGoBack}
										onToggleButton={this.onToggleButton}
										invalidData={this.props.invalidData}
										updateSecurityQuestionsData={this.props.updateSecurityQuestionsData}
										componentState={this.state}
										onSubmitButtonClicked={this.submitButtonClicked}
										handleChange={this.handleChange}
										handleBlur={this.handleBlur}
										handleBlockedNavigation={this.handleBlockedNavigation}
										invalidCredentialModal={this.props.updateSecurityQuestionsPageData.content.securityQuestion.content.modal[0].invalidCredential}

										accountLockedModal={this.props.updateSecurityQuestionsPageData.content.securityQuestion.content.modal[1].accountLockedModal}

										onAccountLockedModalButtonClick={this.onAccountLockedModalButtonClick}

										onSubmitModalButtonClick={this.onSubmitModalButtonClick}
										show={this.state.show}

										showInvalidCredentialModal={this.state.showInvalidCredentialModal}

										showAccountLockedModal={this.state.showAccountLockedModal}

										showOldPasswordError={this.state.showOldPasswordError}

										showSuccessModal={this.state.showSuccessModal}

										showErrorModal={this.state.showErrorModal}

										showWarningModal={this.state.showWarningModal}

										isBlocking={this.state.isBlocking}

										handleClose={this.handleClose}


									/> : ''
								}

								{updateSecurityQuestionsPageData &&
									updateSecurityQuestionsPageData.content.footer ?
									<Footer
										{...updateSecurityQuestionsPageData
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
	updateSecurityQuestionsPageData: state.updateSecurityQuestionsReducer.updateSecurityQuestionsPageData.data,
	loading: state.updateSecurityQuestionsReducer.loading,
	error: state.updateSecurityQuestionsReducer.error,
	updateSecurityQuestionsData: state.updateSecurityQuestionsReducer.updateSecurityQuestionsData.data ? state.updateSecurityQuestionsReducer.updateSecurityQuestionsData.data : null,
	invalidData: state.updateSecurityQuestionsReducer.invalidData.data ? state.updateSecurityQuestionsReducer.invalidData.data : null
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchUpdateSecurityQuestionsData,
		saveUpdateSecurityQuestionsData
	},
	dispatch
);

UpdateSecurityQuestions.propTypes = {
	fetchUpdateSecurityQuestionsData: PropTypes.func.isRequired,
	validateUserIdData: PropTypes.func,
	error: PropTypes.any,
	loading: PropTypes.bool,
	updateSecurityQuestionsPageData: PropTypes.shape({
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
			})
			,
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
			})
			,
			updateSecurityQuestions: PropTypes.shape({
				className: PropTypes.string,
				config: PropTypes.shape({
					align: PropTypes.oneOf(['', 'right', 'left', 'center']),
					columns: PropTypes.string,
					height: PropTypes.oneOf(['short', 'tall']),
					id: PropTypes.string.isRequired,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]).isRequired
				}),
				content: PropTypes.shape({
					pages: PropTypes.arrayOf(PropTypes.shape({
						config: PropTypes.shape({
							align: PropTypes.oneOf(['', 'right', 'left', 'center']),
							column: PropTypes.number,
							height: PropTypes.string,
							id: PropTypes.string.isRequired,
							theme: PropTypes.oneOf([
								'theme-background-dark',
								'theme-background-light',
								'theme-background-light-grey',
								'theme-background-grey',
								'theme-background-dark-grey'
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
							primaryField: PropTypes.arrayOf(PropTypes.shape({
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
								options: PropTypes.arrayOf(PropTypes.any),
								placeHolder: PropTypes.string,
								prefix: PropTypes.string,
								suffix: PropTypes.string,
								textAlign: PropTypes.string,
								validations: PropTypes.arrayOf(PropTypes.shape({
									errorMessage: PropTypes.string.isRequired,
									type: PropTypes.string.isRequired,
									validationRule: PropTypes.string.isRequired
								})).isRequired,
								guidelineInfo: PropTypes.shape({
									config: PropTypes.shape({
										theme: PropTypes.string,
										id: PropTypes.string,
										align: PropTypes.string
									}),
									content: PropTypes.shape({
										id: PropTypes.string,
										title: PropTypes.string.isRequired,
										iconDetails: PropTypes.shape({
											url: PropTypes.string,
											altText: PropTypes.string
										}).isRequired,
										guidelines: PropTypes.arrayOf(
											PropTypes.string.isRequired
										)
									})
								})
							})).isRequired

						})
					})),
					modal: PropTypes.arrayOf(PropTypes.shape({
						invalidCredential: PropTypes.object,
						successModal: PropTypes.object,
						accountLockedModal: PropTypes.object,
						wrongUserIdModal: PropTypes.object,
						oldPasswordModal: PropTypes.object,
						warningModal: PropTypes.object
					})),
					questions: PropTypes.arrayOf(PropTypes.shape({
						id: PropTypes.string.isRequired,
						value: PropTypes.string.isRequired
					}))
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
							text: PropTypes.string
						}),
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
	location: PropTypes.any,
	loginData: PropTypes.any,
	invalidData: PropTypes.any,
	updateSecurityQuestionsData: PropTypes.any,
	updateSecurityQuestions: PropTypes.any,
	history: PropTypes.any
};

UpdateSecurityQuestions.defaultProps = {
	config: {
		theme: 'theme-background-light-grey',
		id: '',
		align: '',
		height: 'tall',
		columns: 2
	},
	content: {
		pages: [
			{
				config: {
					theme: 'theme-background-light-grey',
					id: '',
					height: 'tall'
				},
				content: {
					headline: {
						text: 'Forgot Password',
						iconDetails: {
							url: '',
							altText: '',
							value: '',
							href: ''
						}
					},
					primaryField: [
						{
							fieldType: 'INPUT',
							dataType: 'text',
							fieldLabel: 'User Id',
							validations: [
								{
									type: 'EMPTY_FIELD',
									validationRule: '',
									errorMessage: 'Field can not be left blank'
								}
							],
							placeHolder: '',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: 'userId',
							isRequired: 1,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						}
					],
					primaryButton: {
						id: '857',
						href: '#',
						text: 'SUBMIT',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '858',
						href: '',
						text: 'Back to login',
						target: '',
						name: 'backToLogin'
					}
				}
			},
			{
				config: {
					theme: 'theme-background-light-grey',
					id: '',
					align: 'center',
					height: 'tall',
					columns: 2
				},
				content: {
					headline: {
						text: 'Forgot Password',
						iconDetails: {
							url: '',
							altText: '',
							title: '',
							href: ''
						}
					},
					primaryField: [
						{
							fieldType: 'INPUT',
							dataType: 'text',
							fieldLabel: 'Type any answer',
							validations: [
								{
									type: 'EMPTY_FIELD',
									validationRule: '',
									errorMessage: 'Field can not be left blank'
								}
							],
							placeHolder: 'Type any answer',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: 'q0',
							isRequired: 1,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						}
					],
					primaryButton: {
						id: '857',
						href: '#',
						text: 'SUBMIT',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '858',
						href: '#',
						text: 'Back to login',
						target: '',
						name: 'backToLogin'
					}
				}
			},
			{
				config: {
					theme: 'theme-background-light',
					id: '',
					height: 'tall'
				},
				content: {
					headline: {
						text: 'Forgot Password',
						iconDetails: {
							url: '',
							altText: '',
							title: '',
							href: ''
						}
					},
					primaryField: [
						{
							fieldType: 'INPUT',
							dataType: 'text',
							fieldLabel: 'Type any answer',
							validations: [
								{
									type: 'EMPTY_FIELD',
									validationRule: '',
									errorMessage: 'Field can not be left blank'
								}
							],
							placeHolder: 'Type any answer',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: 'q1',
							isRequired: 1,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						}
					],
					primaryButton: {
						id: '857',
						href: '#',
						text: 'SUBMIT',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '858',
						href: '#',
						text: 'Back to login',
						target: '',
						name: 'backToLogin'
					}
				}
			},
			{
				config: {
					theme: 'theme-background-light-grey',
					id: '',
					height: 'tall'
				},
				content: {
					headline: {
						text: 'Forgot Password',
						iconDetails: {
							url: '',
							altText: '',
							title: '',
							href: ''
						}
					},
					primaryField: [
						{
							fieldType: 'INPUT',
							dataType: 'text',
							fieldLabel: 'Type any answer',
							validations: [
								{
									type: 'EMPTY_FIELD',
									validationRule: '',
									errorMessage: 'Field can not be left blank'
								}
							],
							placeHolder: 'Type any answer',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: 'q2',
							isRequired: 1,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						}
					],
					primaryButton: {
						id: '857',
						href: '#',
						text: 'SUBMIT',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '858',
						href: '#',
						text: 'Back to login',
						target: '',
						name: 'backToLogin'
					}
				}
			},
			{
				config: {
					theme: 'theme-background-light-grey',
					id: '',
					height: 'tall'
				},
				content: {
					headline: {
						text: 'Forgot Password',
						iconDetails: {
							url: '',
							altText: '',
							title: '',
							href: ''
						}
					},
					primaryField: [
						{
							fieldType: 'INPUT',
							dataType: 'password',
							fieldLabel: 'Password',
							validations: [
								{
									type: 'EMPTY_FIELD',
									validationRule: '',
									errorMessage: 'Field can not be left blank'
								},
								{
									type: 'CHARACTER_MISMATCH',
									validationRule: '',
									errorMessage: 'Follow Password guidelines when selecting your password'
								}
							],
							placeHolder: 'Password',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: 'password',
							isRequired: 1,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValu: ''
						},
						{
							fieldType: 'CHECKBOX',
							dataType: '',
							fieldLabel: 'Show Password',
							validations: [],
							placeHolder: '',
							textAlign: 'right',
							defaultValue: '',
							hint: '',
							name: 'showNewPassword',
							isRequired: 0,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						},
						{
							fieldType: 'PROGRESSBAR',
							dataType: '',
							fieldLabel: 'Password Strength',
							validations: [],
							placeHolder: '',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: 'passwordStrength',
							isRequired: 0,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: '',
							guidelineInfo: {
								config: {
									theme: 'guidelineInfo',
									id: '',
									align: 'left'
								},
								content: {
									title: 'Password Guidelines:',
									iconDetails: {
										url: '/src/resources/images/info_icon.png',
										altText: 'Apply for benefits'
									},
									guidelines: [
										'Must be 10 to 32 characters',
										'Password is case-sensitive',
										'Must include at least one upper case, one lower case, one number, and one special character.',
										'Allowable Special characters are: question mark (?), pound sign (#), at sign (@), underscore (_), equal sign (=), dollar sign ($), colon (:), hyphen (-), or period (.)'
									]
								}
							}
						},
						{
							fieldType: 'INPUT',
							dataType: 'password',
							fieldLabel: 'Confirm  Password',
							validations: [
								{
									type: 'EMPTY_FIELD',
									validationRule: '',
									errorMessage: 'Field can not be left blank'
								},
								{
									type: 'PASSWORD_MISMATCH',
									validationRule: '',
									errorMessage: 'Your passwords must match'
								}
							],
							placeHolder: 'Confirm  Password',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: 'confirmNewPassword',
							isRequired: 1,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						},
						{
							fieldType: 'CHECKBOX',
							dataType: '',
							fieldLabel: 'Show Password',
							validations: [],
							placeHolder: '',
							textAlign: 'right',
							defaultValue: '',
							hint: '',
							name: 'showConfirmNewPassword',
							isRequired: 0,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						}
					],
					primaryButton: {
						id: '857',
						href: '#',
						text: 'SUBMIT',
						target: '',
						name: 'submitButton'
					}
				}
			},
			{
				config: {
					theme: 'theme-background-light-grey',
					id: '',
					align: 'center',
					height: 'tall',
					columns: 2
				},
				content: {
					headline: {
						text: '',
						iconDetails: {
							url: '',
							altText: '',
							title: '',
							href: ''
						}
					},
					primaryField: [
						{
							fieldType: 'IMAGE',
							url: '/src/resources/images/success_icon.png',
							altText: '',
							title: '',
							href: '',
							dataType: '',
							fieldLabel: '',
							validations: [],
							placeHolder: '',
							textAlign: 'right',
							defaultValue: '',
							hint: '',
							name: 'successImage',
							isRequired: 0,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						},
						{

							fieldType: 'LABEL',
							dataType: '',
							fieldLabel: 'Password changed successfully.',
							validations: [],
							placeHolder: '',
							textAlign: 'right',
							defaultValue: '',
							hint: '',
							name: 'successMessage',
							isRequired: 0,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''

						}

					],
					primaryButton: {
						id: '857',
						href: '#',
						text: 'LOGIN',
						target: '',
						name: 'loginButton'
					}
				}
			},
			{
				config: {
					theme: 'theme-background-light',
					id: '',
					align: 'center',
					height: 'tall',
					columns: 2
				},
				content: {
					headline: {
						text: 'Forgot Password',
						iconDetails: {
							url: '',
							altText: '',
							title: '',
							href: ''
						}
					},
					primaryField: [
						{
							fieldType: 'LABEL',
							dataType: 'text',
							fieldLabel: '..............',
							validations: [
								{
									type: 'EMPTY_FIELD',
									validationRule: '',
									errorMessage: 'Field can not be left blank'
								}
							],
							placeHolder: '',
							textAlign: 'left',
							defaultValue: '',
							hint: '',
							name: '',
							isRequired: 1,
							prefix: '',
							suffix: '',
							options: [],
							minLength: '',
							maxLength: '',
							minValue: '',
							maxValue: ''
						}
					],
					primaryButton: {
						id: '857',
						href: '#',
						text: 'SUBMIT',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '858',
						href: '#',
						text: 'Back to login',
						target: '',
						name: 'backToLogin'
					}
				}
			}
		],
		modal: [
			{
				accountLockedModal: {
					id: '1702',
					title: '',
					iconDetails: {
						url: '/src/resources/images/success_icon.png',
						altText: 'success'
					},
					primaryButton: {
						id: '1704',
						href: '#',
						text: 'OK',
						target: '_self',
						name: 'okButton'
					},
					closeLink: {
						id: '1705',
						altText: 'close',
						title: 'close',
						image_url: '/src/resources/images/modal_close.png',
						url: '#closelink'
					},
					paragraph: 'Text-PH-MSG031'
				}
			}
		],
		questions: [
			{
				id: 'q1',
				value: 'Who is your favorite actor?'
			},
			{
				id: 'q2',
				value: 'What is the name of your high school?'
			},
			{
				id: 'q3',
				value: 'What is your favorite movie?'
			},
			{
				id: 'q4',
				value: 'What street did you grow up on?'
			},
			{
				id: 'q5',
				value: 'What is your favorite social media website?'
			},
			{
				id: 'q6',
				value: 'What is your mother\'s maiden name?'
			},
			{
				id: 'q7',
				value: 'What was your favorite place to visit as a child?'
			},
			{
				id: 'q8',
				value: 'In what city were you born?'
			},
			{
				id: 'q9',
				value: 'What is the name of your favorite pet?'
			}
		]
	},
	className: 'updateSecurityQuestionsForm'
};

export default connect(mapStateToProps, mapDispatchToProps)(UpdateSecurityQuestions);
