/* eslint-disable no-console */
/* eslint-disable react/prop-types */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import Storage from '../../utils/storage';
import {
	fetchUpdatePasswordData,
	updateUserPasswordData
} from '../../actions/updatePassword/updatePasswordActions';
import Loader from '../../components/loader/loader';
import Header from '../../components/header/header';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import Banner from '../../components/banner/banner';
import ForgotPasswordForm
	from '../../components/forgotPasswordForm/forgotPasswordForm';
import Footer from '../../components/footer/footer';

import * as validationsTypes from '../../constants/validationsTypes';


class UpdatePassword extends Component {
	constructor(props) {
		super(props);
		this.handleBlockedNavigation = this.handleBlockedNavigation.bind(this);
		this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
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
			showInvalidCredentialError: false,
			showSuccessModal: false,
			showErrorModal: false,
			showWarningError: false,
			nextLocation: '',
			isBlocking: false,
			isSubmitted: false
		};
	}

	handleChange = (e, item) => {
		const currTarget = e.currentTarget;
		const target = e.target;
		const forgotPasswordFormData = { ...this.state.forgotPasswordFormData };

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

		if (currTarget.type === 'checkbox') {
			forgotPasswordFormData[target.name] = currTarget.checked;
		} else {
			forgotPasswordFormData[target.name] = target.value;
		}
		this.setState({ forgotPasswordFormData: forgotPasswordFormData }, () => {
		});
		if (target.name === 'newPassword' || target.name === 'confirmNewPassword') {
			this.getPasswordStrength(e, item);
		}
	}

	handleBlur = (e, item, pages) => {
		const target = e.target;
		if (this.props.location.state && this.props.location.state.fromLoginScreen ? (target.name !== 'newPassword' &&
			target.name !== 'confirmNewPassword') : (target.name !== 'newPassword' &&
				target.name !== 'confirmNewPassword' &&
				target.name !== 'currentPassword')) {
			this.submitButtonClicked(pages, false);
		}

		if (this.props.location.state && this.props.location.state.fromLoginScreen ? (target.name === 'newPassword' || target.name === 'confirmNewPassword') : (target.name === 'newPassword' || target.name === 'confirmNewPassword' || target.name === 'currentPassword')) {
			this.getPasswordValidation(e, item);
		}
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
			showInvalidCredentialError: false,
			showSuccessModal: false,
			showErrorModal: false,
			showWarningError: false
		});
	}

	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.fetchUpdatePasswordData(defaultLangObj);
		} else {
			this.props.fetchUpdatePasswordData();
		}
		this.scrollToTop();
	}

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	}

	onChangeFetchUpdatePasswordData = languageOption => {
		this.props.fetchUpdatePasswordData(languageOption.value)
			.then(() => {
				setImmediate(() => {
					const pages = this.props.updatePasswordData.content.updatePassword.content.pages;
					const questions = this.props.updatePasswordData.content.updatePassword.content.questions;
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
				});
			});
	}

	submitButtonClicked = (pages, submit = true) => {
		// Call api here to get the questionId
		// if (document.getElementsByTagName('input').length > 0 && document.getElementsByTagName('input')[0]) {
		// 	document.getElementsByTagName('input')[0].focus();
		// }
		// else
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
				this.changePasswordData();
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
				this.updateUserPasswordData();
			}
		}
	}

	changePasswordData = () => {
		const authToken = Storage.getItem('token');
		const userId = (this.props.validData && this.props.validData.userId) ? this.props.validData.userId : (this.props.invalidData && this.props.invalidData.userId) ? this.props.invalidData.userId : (Storage.getItem('userId')) ? Storage.getItem('userId') : '';

		const password = this.state.forgotPasswordFormData.newPassword;
		this.props.updateUserPasswordData(authToken, password, userId)
			.then ( res => {
				//console.log('res : ' + JSON.stringify(res));
				if (res.success && res.statusCode === 200) {
					this.setState({ showSuccessModal: true });
					if(this.props.location.state && this.props.location.state.showLoggedInHeader === false)
						Storage.removeItem("token");
				}
				else if (!res.success && res.statusCode === 409) {
					this.setState({	showOldPasswordError: true }, () => {
						this.scrollToTop();
					});
				}
				else if (!res.success && res.statusCode === 460) {
					this.setState({	showInvalidCredentialError: true }, () => {
						this.scrollToTop();
					});
				}
				else if (!res.success && res.statusCode === 419) {
					//console.log('Account Locked');
					this.setState({	showAccountLockedError: true }, () => {
						this.scrollToTop();
					});
				}
			});
	}


	updateUserPasswordData = () => {
		//console.log('validData',this.props.validData);
		const authToken = Storage.getItem('token');
		//const authToken = (this.props.validData && this.props.validData.authToken) ? this.props.validData.authToken : (Storage.getItem('token')) ? Storage.getItem('token') : '';

		const userId = (this.props.validData && this.props.validData.userId) ? this.props.validData.userId : (this.props.invalidData && this.props.invalidData.userId) ? this.props.invalidData.userId : (Storage.getItem('userId')) ? Storage.getItem('userId') : '';

		const password = this.state.forgotPasswordFormData.newPassword;
		const oldPassword = this.state.forgotPasswordFormData.currentPassword === '' ? this.props.validData && this.props.validData.password ? this.props.validData.password : this.props.invalidData && this.props.invalidData.password ? this.props.invalidData.password : this.state.forgotPasswordFormData.currentPassword : this.state.forgotPasswordFormData.currentPassword;
		const finalOldPassword = (oldPassword !== '' && oldPassword !== null) ? oldPassword : '';
		this.props.updateUserPasswordData(authToken, password, userId, finalOldPassword)
			.then ( res => {
				//console.log('res : ' + JSON.stringify(res));
				if (res.success && res.statusCode === 200) {
					this.setState({ showSuccessModal: true });
				}
				else if (!res.success && res.statusCode === 409) {
					this.setState({	showOldPasswordError: true }, () => {
						this.scrollToTop();
					});
				}
				else if (!res.success && res.statusCode === 460) {
					this.setState({	showInvalidCredentialError: true }, () => {
						this.scrollToTop();
					});
				}
				else if (!res.success && res.statusCode === 419) {
					//console.log('Account Locked');
					this.setState({	showAccountLockedError: true }, () => {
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

	onSuccessModalButtonClick = () => {
		this.props.location.state && this.props.location.state.fromLoginScreen ? this.props.history.push('/login') : this.props.history.push('/user/my-account');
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
			showWarningError: true,
			nextLocation: nextLocation.pathname
		});
	}

	render() {
		const { updatePasswordData, loading, error } = this.props;
		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{updatePasswordData &&
									updatePasswordData.content.header ?
									<Header
										onLanguageChange={this.onChangeFetchUpdatePasswordData}
										showLoggedInHeader = {this.props.location.state && this.props.location.state.showLoggedInHeader === false ? true : false}
										{...updatePasswordData
											.content.header[this.props.location.state && this.props.location.state.showLoggedInHeader === false ? 1 : 0]}
									/>
									: ''
								}

								{updatePasswordData &&
									updatePasswordData.content.banner ?
									<Banner
										config={updatePasswordData.content.banner[this.props.location.state && this.props.location.state.fromLoginScreen ? 0 : 1].config}
										content={updatePasswordData.content.banner[this.props.location.state && this.props.location.state.fromLoginScreen ? 0 : 1].content}
									/> : ''
								}

								{updatePasswordData &&
									updatePasswordData.content.updatePassword ?
									<ForgotPasswordForm
										{...this.state}
										updateUserPassword={this.props.updateUserPassword}
										config={updatePasswordData
											.content.updatePassword.config}
										content={updatePasswordData
											.content.updatePassword.content}
										fromDashboardScreen={(this.state.currentPage === 1) ? true : false}
										onSubmitButtonClicked={
											this.submitButtonClicked
										}
										onHandleChanged={
											this.handleChange
										}
										onHandleBlur={
											this.handleBlur
										}
										handleBlockedNavigation={
											this.handleBlockedNavigation
										}
										invalidCredentialModal={this.props.updatePasswordData.content.updatePassword.content.modal[0].invalidCredential}

										accountLockedModal={this.props.updatePasswordData.content.updatePassword.content.modal[1].accountLockedModal}

										oldPasswordModal={this.props.updatePasswordData.content.updatePassword.content.modal[2].oldPasswordModal}

										warningModal={this.props.updatePasswordData.content.updatePassword.content.modal[3].warningModal}

										successModal={this.props.updatePasswordData.content.updatePassword.content.modal[4].successModal}

										errorModal={this.props.updatePasswordData.content.updatePassword.content.modal[5].errorModal}

										onWarningModalButtonClick={this.onWarningModalButtonClick}

										onAccountLockedModalButtonClick={this.onAccountLockedModalButtonClick}

										onSuccessModalButtonClick={this.onSuccessModalButtonClick}

										show={this.state.show}

										showInvalidCredentialError={this.state.showInvalidCredentialError}

										showAccountLockedError={this.state.showAccountLockedError}

										showOldPasswordError={this.state.showOldPasswordError}

										showSuccessModal={this.state.showSuccessModal}

										showErrorModal={this.state.showErrorModal}

										showWarningError={this.state.showWarningError}

										isBlocking={this.state.isBlocking}

										handleClose={this.handleClose}


									/> : ''
								}

								{updatePasswordData &&
									updatePasswordData.content.footer ?
									<Footer
										{...updatePasswordData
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
	updatePasswordData: state.updatePasswordReducer.updatePasswordData
		.updatePasswordData,
	loading: state.updatePasswordReducer.loading,
	error: state.updatePasswordReducer.error,
	updateUserPassword: (state.updatePasswordReducer.updateUserPasswordData) ? state.updatePasswordReducer.updateUserPasswordData.
		updatePasswordDataSuccess : '',
	validData: state.loginReducer.validData ? state.loginReducer.validData.data : '',
	invalidData: state.loginReducer.invalidData ? state.loginReducer.invalidData.data : ''
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchUpdatePasswordData,
		updateUserPasswordData
	},
	dispatch
);

UpdatePassword.propTypes = {
	fetchUpdatePasswordData: PropTypes.func.isRequired,
	validateUserIdData: PropTypes.func,
	error: PropTypes.any,
	loading: PropTypes.bool,
	updatePasswordData: PropTypes.shape({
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
			header: PropTypes.arrayOf(
				PropTypes.shape({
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
			),
			banner: PropTypes.arrayOf(
				PropTypes.shape({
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
			),
			updatePassword: PropTypes.shape({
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
							secondaryButton: PropTypes.shape({
								href: PropTypes.string,
								id: PropTypes.string,
								name: PropTypes.string,
								target: PropTypes.string,
								text: PropTypes.string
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
	location: PropTypes.any,
	loginData: PropTypes.any,
	updateUserPassword: PropTypes.any,
	history: PropTypes.any,
	updateUserPasswordData: PropTypes.func
};

UpdatePassword.defaultProps = {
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
					secondaryButton: {
						id: '858',
						href: '#',
						text: 'CANCEL',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '859',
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
					secondaryButton: {
						id: '858',
						href: '#',
						text: 'CANCEL',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '859',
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
					secondaryButton: {
						id: '858',
						href: '#',
						text: 'CANCEL',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '859',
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
					secondaryButton: {
						id: '858',
						href: '#',
						text: 'CANCEL',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '859',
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
					},
					secondaryButton: {
						id: '859',
						href: '#',
						text: 'CANCEL',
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
					secondaryButton: {
						id: '858',
						href: '#',
						text: 'CANCEL',
						target: '',
						name: 'submitButton'
					},
					backToLoginLink: {
						id: '8598',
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
	className: 'updatePasswordForm'
};

export default connect(mapStateToProps, mapDispatchToProps)(UpdatePassword);
