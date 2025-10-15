/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import Storage from '../../utils/storage';
import { fetchSignUpData } from '../../actions/signUp/signUpActions';
import Loader from '../../components/loader/loader';
import Header from '../../components/header/header';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import Banner from '../../components/banner/banner';
import Footer from '../../components/footer/footer';
import SignUpForm from '../../components/signUpForm/signUpForm';
import { saveSignUpData } from '../../actions/signUp/signUpActions';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';


class SignUp extends Component {
	constructor(props) {
		super(props);
		this.onShowSubmitModal = this.onShowSubmitModal.bind(this);
		this.handleChange = this.handleChange.bind(this);
		this.onClickSubmit = this.onClickSubmit.bind(this);
		this.onToggleButton = this.onToggleButton.bind(this);
		this.handleBlockedNavigation = this.handleBlockedNavigation.bind(this);
		this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
		this.handleBlur = this.handleBlur.bind(this);

		this.state = {
			showSubmitModal: false,
			passwordStrength: '',
			passwordStrengthProgress: 0,
			benifitToggle: true,
			formErrors: null,
			formDataSet: null,
			formValid: false,
			isFormSubmited: false,
			mobileNumberError: false,
			nextLocation: '',
			showWarningModal: false,
			isBlocking: true,
			isRedirectLogin: false
		};
	}
	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');
		try { window.appInsights.trackEvent('Create Account Page', { 'eventName': 'New Page' });
		window.appInsights.trackEvent('User started Create Account', { 'userid': "GuestUser" }); }
		catch { 
			// console.log('trackevent not working'); 
		}
		if (defaultLangObj) {
			this.props.fetchSignUpData(defaultLangObj).then(() => {
				this.setInitialState();
				createSetTimeoutPolyFill(() => {
					this.scrollToTop();
				}, 1000);
			});
		} else {
			this.props.fetchSignUpData().then(() => {
				this.setInitialState();
				createSetTimeoutPolyFill(() => {
					this.scrollToTop();
				}, 1000);
			});
		}
	}

	onChangeFetchSignUpData = languageOption => {
		this.props.fetchSignUpData(languageOption.value).then(() => {
			this.setInitialState();
			createSetTimeoutPolyFill(() => {
				this.scrollToTop();
			}, 1000);
		});
	}

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	};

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
	//set initial state dynamically
	setInitialState() {
		const fields = {};
		const formData = {};
		let formErrors = {};
		const { content } = this.props.signUpData.content.createAccount;
		const { formDataSet } = this.state;

		const {
			primaryFields,
			contactMethod,
			userLoginDetails,
			securityQuestions,
			termAndConditions
		} = content;
		const fieldTypeArr = ['input', 'checkbox', 'select', 'progessbar'];
		primaryFields.forEach((item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				formErrors[item.name] = this.getFormErrorRules(item);
				formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
			}
		});
		contactMethod.fields.forEach((item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				formErrors[item.name] = this.getFormErrorRules(item);
				formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
			}
		});
		userLoginDetails.forEach((item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				if (
					item.name !== 'showPassword'
					&& item.name !== 'showConfirmPassword'
					&& item.name !== 'passwordStrength'
				) {
					formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
					formErrors[item.name] = this.getFormErrorRules(item);
					formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
				} else {
					formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				}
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
		termAndConditions.fields.forEach((item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				formErrors[item.name] = this.getFormErrorRules(item);
				formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
			}
		});
		fields.formErrors = formErrors;
		fields.formDataSet = formData;
		fields.benifitToggle = true;
		this.setState(fields);
	}

	onSubmitModalButtonClick = (type) => {
		try { window.appInsights.trackEvent('User completed Create Account', { 'userid': "GuestUser" }); }
		catch { 
			// console.log('trackevent not working'); 
		}
		if (type === 'warningModal') {
			this.setState({ isBlocking: true },
				() =>
					this.props.history.push(this.state.nextLocation));
		} else {
			this.setState({ isRedirectLogin: true });
			createSetTimeoutPolyFill(() => {
				this.props.history.push('/login');
			}, 10);
		}
	}
	onShowSubmitModal = (showSubmitModal) => {
		this.setState({ showSubmitModal: showSubmitModal, showWarningModal: false, benifitToggle: true });
	}

	handleChange = (e, subIndex, field) => {
		const { questions } = this.state.formDataSet;
		let formDataSet = {};
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;
		let value = '';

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
					if (target.name === 'contactViaMobile') {
						this.validateField(
							'mobileNumber', this.state.formDataSet.mobileNumber, fields, 0, true
						);
					} else {
						this.validateField(
							target.name, value, fields, subIndex, true
						);
					}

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
		this.setState({isBlocking:false});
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

	getPasswordStrength = (fieldName, value) => {
		const { formErrors } = this.state;
		const fields = {};
		let progress = 0;
		let strength = '';
		if (value) {
			const strongValidator = formErrors[fieldName].validations
				.filter(validation => validation.type === 'strengthStrong');
			if (
				strongValidator.length
			) {
				if (new RegExp(strongValidator[0].validationRule).test(value)) {
					strength = 'Strong';
					progress = 100;
				} else {
					strength = 'Weak';
					progress = 100;
				}
			}
		}
		fields.passwordStrengthProgress = progress;
		fields.passwordStrength = strength;
		this.setState(fields);
	}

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
				fieldValidationError,
				fieldName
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

	getFieldIsValid = (value, fieldValidationError, fieldName) => {
		let validationObj = {
			fieldValidationError: fieldValidationError,
			errcount: 0
		};
		if (+fieldValidationError.isRequired === 1) {
			validationObj =
				this.checkValidationByValidationTypes(value, fieldValidationError, fieldName);
		} else {
			if (value) {
				validationObj =
					this.checkValidationByValidationTypes(value, fieldValidationError, fieldName);
			}
		}
		return validationObj;
	}

	checkValidationByValidationTypes = (value, fieldValidationError, fieldName) => {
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
					if (fieldName === 'userId' && value.length !== 0) {
						const userId = value;
						const newUserId = userId.replace(/\s+/g, ' ').trim();
						if (newUserId.length === 0) {
							errcount++;
							fieldValidationError
								.activeValidator = activeValidator[0];
						}
					} else {
						if (!value) {
							errcount++;
							fieldValidationError
								.activeValidator = activeValidator[0];
						}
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
		case 'mobileNumber':
			if (!errcount) {
				if (!formDataSet.mobileNumber && formDataSet.contactViaMobile) {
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
				} else if (formDataSet.mobileNumber) {
					const activeValidator =
							fieldValidationErrors.mobileNumber
								.validations
								.filter(validation =>
									validation.type === 'integer');
					if (activeValidator.length) {
						fieldValidationErrors.mobileNumber.activeValidator =
								activeValidator[0];
						fieldValidationErrors.mobileNumber.isTouched = true;
					}
				}
			}
			if (!errcount) {
				this.setState({
					mobileNumberError: false
				});
				fieldValidationErrors.mobileNumber.isValid = true;
				fieldValidationErrors[fieldName].activeValidator = {};
			} else {
				this.setState({
					mobileNumberError: true
				});
				fieldValidationErrors.mobileNumber.isValid = false;
			}
			break;
		case 'contactViaMobile':
			if (!errcount) {
				if (!formDataSet.mobileNumber && formDataSet.contactViaMobile) {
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
				} else if (formDataSet.mobileNumber) {
					errcount++;
					const activeValidator =
							fieldValidationErrors.mobileNumber
								.validations
								.filter(validation =>
									validation.type === 'integer');
					if (activeValidator.length && this.state.mobileNumberError === true) {
						fieldValidationErrors.mobileNumber.activeValidator = activeValidator[0];
						fieldValidationErrors.mobileNumber.isTouched = true;
					} else {
						errcount = 0;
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
		//fieldName, value, fields, subIndex, isTouched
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

	createSaveJSON = () => {
		const { formDataSet, formValid, formErrors } = this.state;
		const saveJSON = { ...formDataSet };
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (formValid) {
			saveJSON.contactMode = {
				emailId: (saveJSON.contactViaEmail ? true : false).toString(),
				mobileNumber: (saveJSON.contactViaMobile ? true : false).toString(),
				phoneNumber: (saveJSON.contactViaMobile ? true : false).toString()
			};
			delete saveJSON.confirmPassword;
			delete saveJSON.isAgreeTermsAndConditions;
			delete saveJSON.contactViaEmail;
			delete saveJSON.contactViaMobile;
			this.props.saveSignUpData(defaultLangObj, saveJSON).then(() => {
				this.onShowSubmitModal(true);
			});
		} else {
			this.scrollToErrorField(formErrors);
		}
	}
	onToggleButton = () => {
		this.setState({ benifitToggle: !this.state.benifitToggle });
	}

	handleBlockedNavigation = (nextLocation) => {
		if (!this.state.isBlocking && nextLocation.pathname !== '/create-account' && !this.state.isRedirectLogin) {
			this.handleShowWarningModal(nextLocation);
			return false;
		}
		return true;
	}

	handleShowWarningModal = (nextLocation) => {
		this.setState({
			showWarningModal: true,
			showSubmitModal: true,
			nextLocation: nextLocation.pathname,
			isRedirectLogin: false
		});
	}

	render() {
		const { signUpData, loading, error } = this.props;
		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{signUpData &&
									signUpData.content.header ?
									<Header
										{...signUpData
											.content.header}
										onLanguageChange=
											{this
												.onChangeFetchSignUpData} />
									: ''
								}

								{signUpData &&
									signUpData.content.banner ?
									<Banner
										config={signUpData
											.content.banner.config}
										content={signUpData
											.content.banner.content}
									/> : ''
								}
								{signUpData &&
									signUpData.content.createAccount ?
									<SignUpForm
										{...signUpData.content.createAccount}
										onSubmitModalButtonClick={
											this.onSubmitModalButtonClick
										}
										onShowSubmitModal={
											this.onShowSubmitModal
										}
										handleBlockedNavigation={
											this.handleBlockedNavigation
										}
										componentState={this.state}
										handleChange={this.handleChange}
										handleBlur={this.handleBlur}
										onClickSubmit={this.onClickSubmit}
										onToggleButton={this.onToggleButton}
										invalidData={this.props.invalidData}
									/>
									: ''
								}

								{signUpData &&
									signUpData.content.footer ?
									<Footer
										{...signUpData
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
	signUpData: state.signUpReducer.signUpData.data,
	invalidData: state.signUpReducer.invalidData,
	loading: state.signUpReducer.loading,
	error: state.signUpReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchSignUpData,
		saveSignUpData
	},
	dispatch
);

SignUp.propTypes = {
	invalidData: PropTypes.any,
	fetchSignUpData: PropTypes.func.isRequired,
	saveSignUpData: PropTypes.func.isRequired,
	error: PropTypes.any,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	loading: PropTypes.bool,
	signUpData: PropTypes.shape({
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
			createAccount: PropTypes.shape({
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
						text: PropTypes.string.isRequired,
						iconDetails: PropTypes.shape({
							url: PropTypes.string,
							altText: PropTypes.string
						})
					}).isRequired,
					primaryFields: PropTypes.arrayOf(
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
									value: PropTypes
										.string.isRequired,
									title: PropTypes
										.string.isRequired
								})
							),
							minLength: PropTypes.string,
							maxLength: PropTypes.string,
							minValue: PropTypes.string,
							maxValue: PropTypes.string
						})
					),
					contactMethod: PropTypes.shape({
						headline: PropTypes.shape({
							text: PropTypes.string.isRequired
						}),
						fields: PropTypes.arrayOf(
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
										value: PropTypes
											.string.isRequired,
										title: PropTypes
											.string.isRequired
									})
								),
								minLength: PropTypes.string,
								maxLength: PropTypes.string,
								minValue: PropTypes.string,
								maxValue: PropTypes.string
							})
						)
					}),
					userLoginDetails: PropTypes.arrayOf(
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
									value: PropTypes
										.string.isRequired,
									title: PropTypes
										.string.isRequired
								})
							),
							minLength: PropTypes.string,
							maxLength: PropTypes.string,
							minValue: PropTypes.string,
							maxValue: PropTypes.string,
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
									}),
									guidelines: PropTypes.arrayOf(
										PropTypes.string
									)
								})
							})
						})
					),
					securityQuestions: PropTypes.shape({
						headline: PropTypes.shape({
							text: PropTypes.string.isRequired
						}),
						fields: PropTypes.arrayOf(
							PropTypes.shape({
								questionId: PropTypes.string,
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
												value: PropTypes
													.string.isRequired,
												title: PropTypes
													.string.isRequired
											})
										),
										minLength: PropTypes.string,
										maxLength: PropTypes.string,
										minValue: PropTypes.string,
										maxValue: PropTypes.string
									})
								)
							})
						)
					}),
					termAndConditions: PropTypes.shape({
						headline: PropTypes.shape({
							text: PropTypes.string.isRequired
						}),
						fields: PropTypes.arrayOf(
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
										value: PropTypes
											.string.isRequired,
										title: PropTypes
											.string.isRequired
									})
								),
								minLength: PropTypes.string,
								maxLength: PropTypes.string,
								minValue: PropTypes.string,
								maxValue: PropTypes.string
							})
						)
					}),
					primaryButton: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string,
							name: PropTypes.string,
							href: PropTypes.string,
							text: PropTypes.string.isRequired,
							target: PropTypes.string
						}).isRequired
					),
					backToLoginLink: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string,
							name: PropTypes.string,
							href: PropTypes.string,
							text: PropTypes.string.isRequired,
							target: PropTypes.string
						}).isRequired
					),
					benefits: PropTypes.shape({
						headline: PropTypes.shape({
							text: PropTypes.string.isRequired
						}),
						textAlign: PropTypes.string,
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string,
								text: PropTypes.string,
								title: PropTypes.string,
								iconDetails: PropTypes.shape({
									url: PropTypes.string,
									altText: PropTypes.string
								})
							})
						)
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
								}),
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
										}),
										guidelines: PropTypes.arrayOf(
											PropTypes.string
										)
									})
								})
							})
						})
					)
				})
			})
		})
	})
};

export default connect(mapStateToProps, mapDispatchToProps)(SignUp);
