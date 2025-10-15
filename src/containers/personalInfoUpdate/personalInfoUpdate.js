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
import { fetchPersonalInfoUpdateData } from '../../actions/personalInfoUpdate/personalInfoUpdateActions';
import Loader from '../../components/loader/loader';
import Header from '../../components/header/header';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import Banner from '../../components/banner/banner';
import Footer from '../../components/footer/footer';
import PersonalInfoUpdateForm from '../../components/personalInfoUpdateForm/personalInfoUpdateForm.jsx';
import { savePersonalInfoUpdateData } from '../../actions/personalInfoUpdate/personalInfoUpdateActions';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';


class PersonalInfoUpdate extends Component {
	constructor(props) {
		super(props);
		this.createSaveJSON = this.createSaveJSON.bind(this);
		this.onShowSubmitModal = this.onShowSubmitModal.bind(this);
		this.handleChange = this.handleChange.bind(this);
		this.onClickGoBack = this.onClickGoBack.bind(this);
		this.onClickSubmit = this.onClickSubmit.bind(this);
		this.onSubmitModalButtonClick = this.onSubmitModalButtonClick.bind(this);
		this.onAccountLockedModalButtonClick = this.onAccountLockedModalButtonClick.bind(this);
		// this.onToggleButton = this.onToggleButton.bind(this);
		// this.handleBlockedNavigation = this.handleBlockedNavigation.bind(this);
		// this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
		this.handleBlur = this.handleBlur.bind(this);

		this.state = {
			formErrors: null,
			formDataSet: null,
			formValid: false,
			isFormSubmited: false,
			primaryButtonDisabled: true,
			mobileNumberError: false,
			// nextLocation: '',
			showWarningModal: false,
			isBlocking: false,
			isRedirectLogin: false,
			myAccountData: null
		};
	}
	componentDidMount() {
		// this.setState({
		// 	myAccountData: (this.props.location.state.myAccountData) ? this.props.location.state.myAccountData : null
		// });
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.fetchPersonalInfoUpdateData(defaultLangObj).then(() => {
				this.setInitialState();
				createSetTimeoutPolyFill(() => {
					this.scrollToTop();
				}, 1000);
			});
		} else {
			this.props.fetchPersonalInfoUpdateData().then(() => {
				this.setInitialState();
				createSetTimeoutPolyFill(() => {
					this.scrollToTop();
				}, 1000);
			});
		}
	}

	onChangeFetchPersonalInfoUpdateData = languageOption => {
		this.props.fetchPersonalInfoUpdateData(languageOption.value).then(() => {
			this.setInitialState(true);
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
	setInitialState(hasLanguageChanged = false) {
		const fields = {};
		const formData = {};
		let formErrors = {};
		const { content } = this.props && this.props.personalInfoUpdateData && this.props.personalInfoUpdateData.content ? this.props.personalInfoUpdateData.content.personalInfo : '';
		const { formDataSet } = this.state;

		const {
			primaryFields,
			contactMethod,
			currentPassword
		} = content;
		const myAccountData = (this.props.location.state.myAccountData) ? this.props.location.state.myAccountData : null;
		const fieldTypeArr = ['input', 'checkbox', 'select'];
		primaryFields.forEach((item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : myAccountData[item.name];
				formErrors[item.name] = this.getFormErrorRules(item);
				formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
			}
		});
		contactMethod.fields.forEach((item) => {

			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				if (item.name === 'contactViaMobile' && myAccountData['contactMode'].mobileNumber === 'Yes') {
					formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : 'Yes';
				} else if (item.name === 'contactViaEmail' && myAccountData['contactMode'].emailId === 'Yes') {
					formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : 'Yes';
				} else {
					formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				}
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
		fields.formErrors = formErrors;
		if (!hasLanguageChanged) {
			fields.formDataSet = formData;
		}
		this.setState(fields);
	}

	onSubmitModalButtonClick = () => {
		createSetTimeoutPolyFill(() => {
			this.props.history.push('/user/my-account');
		}, 10);
	}
	onShowSubmitModal = (showSubmitModal) => {
		this.setState({ showSubmitModal: showSubmitModal, showWarningModal: false });
	}

	handleChange = (e, subIndex, field) => {
		const { questions } = this.state.formDataSet;
		let formDataSet = {};
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;
		let value = '';
		this.setState({
			primaryButtonDisabled: false
		});
		let maxLength = 0;
		if (field && field.maxLength) {
			maxLength = parseInt(field.maxLength);
		}
		if (maxLength > 0 && e.target.value.length > maxLength) {
			return;
		}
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
		const validationTypes = ['empty', 'email', 'password', 'integer', 'characterMismatch'];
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
	onClickGoBack = (e) => {
		e.preventDefault();
		this.props.history.push('/user/my-account');
	}
	onAccountLockedModalButtonClick = () => {
		this.props.history.push({
			pathname: '/logout',
			state: {
				fromChangePasswordScreen: false
			}
		});
	}
	onClickSubmit = (e) => {
		e.preventDefault();
		if (this.state.primaryButtonDisabled) {
			return false;
		}
		const { formDataSet, formErrors } = this.state;
		this.setState({ isFormSubmited: true });
		const fieldValidationErrors = {
			...formErrors
		};
		//fieldName, value, fields, subIndex, isTouched
		let fields_error_count = 1;

		let keys_length = Object.keys(fieldValidationErrors).length;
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
					index,
					false,
					true
				);
			}
			if (keys_length === fields_error_count) {
				setImmediate(() => {
					this.createSaveJSON();
				})

			}
			fields_error_count++;
		});

	}

	createSaveJSON = () => {
		const { formDataSet, formValid, formErrors } = this.state;
		const saveJSON = { ...formDataSet };
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (formValid) {
			saveJSON.contactMode = {
				emailId: saveJSON.contactViaEmail ? 'Yes' : 'No',
				mobileNumber: saveJSON.contactViaMobile ? 'Yes' : 'No'
			};
			delete saveJSON.confirmPassword;
			delete saveJSON.isAgreeTermsAndConditions;
			delete saveJSON.contactViaEmail;
			delete saveJSON.contactViaMobile;
			saveJSON.email = saveJSON.emailId;
			delete saveJSON.emailId;
			this.props.savePersonalInfoUpdateData(defaultLangObj, saveJSON).then(() => {
				this.onShowSubmitModal(true);
			});
		} else {
			this.scrollToErrorField(formErrors);
		}
	}

	render() {
		const { personalInfoUpdateData, saveDataPersonalInfoUpdate, loading, error } = this.props;
		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{personalInfoUpdateData &&
									personalInfoUpdateData.content.header ?
									<Header
										{...personalInfoUpdateData.content.header}
										onLanguageChange={this.onChangeFetchPersonalInfoUpdateData} />
									: ''
								}

								{personalInfoUpdateData &&
									personalInfoUpdateData.content.banner ?
									<Banner
										config={personalInfoUpdateData
											.content.banner.config}
										content={personalInfoUpdateData
											.content.banner.content}
									/> : ''
								}
								{personalInfoUpdateData &&
									personalInfoUpdateData.content.personalInfo ?
									<PersonalInfoUpdateForm
										{...personalInfoUpdateData.content.personalInfo}
										onShowSubmitModal={
											this.onShowSubmitModal
										}
										// handleBlockedNavigation={
										// 	this.handleBlockedNavigation
										// }
										componentState={this.state}
										handleChange={this.handleChange}
										handleBlur={this.handleBlur}
										onClickSubmit={this.onClickSubmit}
										onClickGoBack={this.onClickGoBack}
										onAccountLockedModalButtonClick={this.onAccountLockedModalButtonClick}
										onSubmitModalButtonClick={this.onSubmitModalButtonClick}
										// onToggleButton={this.onToggleButton}
										invalidData={this.props.invalidData}
										saveDataPersonalInfoUpdate={saveDataPersonalInfoUpdate}
									/>
									: ''
								}

								{personalInfoUpdateData &&
									personalInfoUpdateData.content.footer ?
									<Footer
										{...personalInfoUpdateData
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
	personalInfoUpdateData: state.personalInfoUpdateReducer.personalInfoUpdateData.data,
	invalidData: (state.personalInfoUpdateReducer.invalidData && state.personalInfoUpdateReducer.invalidData.data) ? state.personalInfoUpdateReducer.invalidData.data : {},
	saveDataPersonalInfoUpdate: (state.personalInfoUpdateReducer.saveDataPersonalInfoUpdate && state.personalInfoUpdateReducer.saveDataPersonalInfoUpdate.data) ? state.personalInfoUpdateReducer.saveDataPersonalInfoUpdate.data : {},
	loading: state.personalInfoUpdateReducer.loading,
	error: state.personalInfoUpdateReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchPersonalInfoUpdateData,
		savePersonalInfoUpdateData
	},
	dispatch
);

PersonalInfoUpdate.propTypes = {
	saveDataPersonalInfoUpdate: PropTypes.any,
	invalidData: PropTypes.any,
	fetchPersonalInfoUpdateData: PropTypes.func.isRequired,
	savePersonalInfoUpdateData: PropTypes.func.isRequired,
	error: PropTypes.any,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	loading: PropTypes.bool,
	personalInfoUpdateData: PropTypes.shape({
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
									title: PropTypes.string,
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
										title: PropTypes.string,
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

export default connect(mapStateToProps, mapDispatchToProps)(PersonalInfoUpdate);
