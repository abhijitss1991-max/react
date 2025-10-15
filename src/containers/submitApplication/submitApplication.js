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
import {
	fetchSubmitApplicationData,
	saveSubmitApplicationData,
	submitApplicationSaveAsDraft
} from '../../actions/submitApplication/submitApplicationActions';
import {
	fetchAppSummaryAPIData
} from '../../actions/appSummary/appSummaryActions';
import {
	setUserApplicationTrackingId,
	resetApplicationListData
} from '../../actions/userDashboard/userDashboardActions';
import Storage from '../../utils/storage';
import SubmitApp from '../../components/submitApp/submitApp';
import CustomModal from '../../components/modal/customModal';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import CONFIG from '../../config/index';
import {
	submitApplicationTimeStampService
} from '../../actions/submitApplication/submitApplicationService';

import {
	resetEligibilityPrograms
} from '../../actions/eligibilityResult/eligibilityResultActions';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'


//import WfeApp from '../../components/wfe/'

class SubmitApplication extends Component {
	constructor(props) {
		super(props);
		this.handleClose = this.handleClose.bind(this);
		this.onModalButtonClick = this.onModalButtonClick.bind(this);

		this.state = {
			showSubmitModal: false,
			showSuccessModal: false,
			formErrors: null,
			formDataSet: {
				anyChangesReportedWithinFirst10DaysOfMonth: false,
				discriminationIsnotPermitted: false,
				exemptFromWorkRegistrationRequirements: false,
				iWillHave30DaysForHearingRequest: false,
				iWillReceiveWrittenNoticeExplainingBenefits: false,
				informationCheckYourEligibilityForPrograms: false,
				isAllInformationIsConfidential: false,
				isAllInformationIsSharableWithinStates: false,
				isAllInformationIsTrue: false,
				mayNeedParticipateInEmploymentAndTrainingOrWorkforceProgram: false,
				myApplicationIsForSNAPBenefits: false,
				mySituationIsSubjectToVerification: false,
				responsibleForMakingCHIPPremiumPayments: false,
				willAcceptBonaFideOfferOfSuitableEmployment: false,
				eSignature: '',
				locationName: ''
			},
			formValid: false,
			isFormSubmited: false,
			retrieveData: null,
			defaultLangId: 'en',
			isApplicableTANFAndSNAF: false,
			showSubmitApplicationShowSaveAsDraftModal: false,
			lastSaved: '',
			TANFAndSNAF: [
				'mayNeedParticipateInEmploymentAndTrainingOrWorkforceProgram',
				'exemptFromWorkRegistrationRequirements',
				'willAcceptBonaFideOfferOfSuitableEmployment'
			],
			showVideo: false,
			signatureDate: '',
			clearWorkflow: false,
			error: null
		};
		this.timer = null;
	}

	componentDidMount() {
		const snapProgram = this.props.eligibilityResultData.programs[2].checked ? true : false;
		const tanfProgram = this.props.eligibilityResultData.programs[1].checked ? true : false;
		if (snapProgram || tanfProgram) {
			this.setState({
				isApplicableTANFAndSNAF: true
			});
		}
		const defaultLangObj = Storage.getItem('defaultLangCode');
		const defaultLangId = defaultLangObj ? defaultLangObj : 'en';
		this.setState({ defaultLangId: defaultLangId });
		if (Storage.getItem('trackingId')) {
			if (defaultLangObj) {
				this.props
					.fetchSubmitApplicationData(defaultLangObj).then(() => {
						this.setInitialState();
						this.fetchAPIData(defaultLangObj);
					});
			} else {
				this.props.fetchSubmitApplicationData().then(() => {
					this.setInitialState();
					this.fetchAPIData();
				});
			}
			this.beginAutoSave();
			this.scrollToTop();
		} else {
			this.props.history.push('/user/dashboard');
		}
	}

	getServerTimestamp = () => {
		submitApplicationTimeStampService()
			.then(data => {
				if (data.statusCode === 200 && data.timestamp) {
					this.setState({ signatureDate: new Date(data.timestamp) });
				} else {
					this.setState({ signatureDate: new Date() });
				}
			})
			.catch(err => {
				this.setState({
					signatureDate: new Date(),
					error: err
				});
			});
	}

	beginAutoSave = () => {
		const {setIntervalPolyFill, clearIntervalPolyFill} = createSetIntervalPolyFill();
		try {
			if (this.timer) {
				clearIntervalPolyFill(this.timer);
			}
			this.timer = setIntervalPolyFill(async () => {
				this.saveApplicationData();
			}, CONFIG.api.autoSaveAttemptInterval);
		} catch (e) {
			// console.log(e);
		}
	}

	resetAutoSaveCounter = () => {
		const {clearIntervalPolyFill} = createSetIntervalPolyFill();
		if (this.timer) {
			clearIntervalPolyFill(this.timer);
		}
	}

	componentWillUnmount() {
		this.resetAutoSaveCounter();
	}

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	}

	fetchResultPageData = languageOption => {
		this.props.fetchSubmitApplicationData(languageOption.value).then(() => {
			this.setInitialState();
			this.fetchAPIData(languageOption.value, true);
		});
	}

	fetchAPIData = (languageId, languageChanged = false) => {
		const authToken = Storage.getItem('token');
		const consumerAccountId = Storage.getItem('consumerAccountId');
		const trackingId = Storage.getItem('trackingId');
		this.props.fetchAppSummaryAPIData(authToken, consumerAccountId, trackingId, languageId).then((res) => {
			this.setState({
				formDataSet: {
					...res.data.submitAppData,
					eSignature: languageChanged ? this.state.formDataSet.eSignature : '',
					locationName: languageChanged ? this.state.formDataSet.locationName : ''
				},
				retrieveData: {
					...res.data,
					summary: res.data
				},
				lastSaved: ''
			}, () => {
				// console.log('state: ', this.state);
			});
		});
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
		let formErrors = {};
		const formData = {};
		const { formDataSet } = this.state;

		const {
			pages
		} = this.props.submitAppData.content.submitApplication.content;
		const fieldTypeArr = ['input', 'checkbox', 'select'];

		pages[0].sections.forEach(section => {
			section.subSections.forEach(subSection => {
				subSection.fields.forEach(field => {
					field.subFields.forEach(subField => {
						if (fieldTypeArr.includes(subField.fieldType.toLowerCase())) {
							if (subField.fieldType.toLowerCase() === 'checkbox') {
								formData[subField.name] = formDataSet && formDataSet[subField.name] ? formDataSet[subField.name] : (!subField.defaultValue ? false : subField.defaultValue);
							} else {
								formData[subField.name] = formDataSet && formDataSet[subField.name] ? formDataSet[subField.name] : subField.defaultValue;
							}
							formErrors[subField.name] = this.getFormErrorRules(subField);
							formErrors = { ...this.setPrevActiveValidator(formErrors, subField) };
						}
					});
				});
			});
		});

		fields.formErrors = formErrors;
		fields.formDataSet = formData;
		this.setState(fields, () => {
			this.getServerTimestamp();
		});
	}

	handleBlur = (e) => {
		if (e.currentTarget.name === 'eSignature') {
			this.getServerTimestamp();
		}
		if (e.currentTarget.type !== 'checkbox') {
			this.validateField(
				e.target.name, e.target.value, true
			);
		}
	}

	handleChange = (e, jsonField) => {
		let formDataSet = {};
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;
		let value = '';
		let maxLength = 0;
		if (jsonField && jsonField.maxLength) {
			maxLength = parseInt(jsonField.maxLength);
		}
		if (maxLength > 0 && e.target.value.length > maxLength) {
			return;
		}
		if (currTarget.type === 'checkbox') {
			fields[target.name] = currTarget.checked;
			value = currTarget.checked;
		} else {
			fields[target.name] = target.value;
			value = target.value;
		}
		formDataSet = {
			...this.state.formDataSet,
			...fields
		};

		this.setState({
			formDataSet: formDataSet
		},
			() => {
				if (currTarget.type === 'checkbox') {
					this.validateField(
						target.name, value, true
					);
				}
			});
	}
	validateField(fieldName, value, isTouched) {
		const fieldValidationErrors = {
			...this.state.formErrors
		};
		const fieldValidationError = fieldValidationErrors[fieldName];
		if (isTouched !== undefined) {
			fieldValidationError.isTouched = isTouched;
		}
		const validationObj = this.getFieldIsValid(value, fieldValidationError);
		fieldValidationErrors[fieldName] = {
			...validationObj.fieldValidationError
		};
		this.customValidation(fieldName, value, validationObj);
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
		const validationTypes = ['empty'];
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
					if (!new RegExp(activeValidator[0].validationRule)
						.test(value)) {
						errcount++;
						fieldValidationError
							.activeValidator = activeValidator[0];
					}
				}
			}
		});
		return {
			fieldValidationError: fieldValidationError,
			errcount: errcount
		};
	}

	customValidation = (fieldName, value, validationObj) => {
		const { formErrors, retrieveData } = this.state;
		const fieldValidationErrors = {
			...formErrors
		};
		let errcount = validationObj.errcount;
		switch (fieldName) {
			case 'eSignature':
				if (!errcount && value) {
					if (retrieveData && retrieveData.summary && retrieveData.summary.headOfhouseholdInfo) {
						const firstName = retrieveData.summary.headOfhouseholdInfo.firstName ? retrieveData.summary.headOfhouseholdInfo.firstName : '';
						const lastName = retrieveData.summary.headOfhouseholdInfo.lastName ? retrieveData.summary.headOfhouseholdInfo.lastName : '';
						const fullName = firstName + '' + lastName;
						const valueN = value ? value.split(' ').join('') : '';
						if (fullName !== valueN) {
							errcount++;
							const activeValidator =
								fieldValidationErrors[fieldName]
									.validations
									.filter(validation => validation.type === 'signatureMismatch');
							if (activeValidator.length) {
								fieldValidationErrors[fieldName].activeValidator = activeValidator[0];
								fieldValidationErrors[fieldName].isTouched = true;
							}
						}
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
		const { formErrors, formDataSet, isApplicableTANFAndSNAF, TANFAndSNAF } = this.state;
		const formErrorKeys = Object.keys(formErrors);
		for (let i = 0; i < formErrorKeys.length; i++) {
			const fieldName = formErrorKeys[i];
			if (!isApplicableTANFAndSNAF && TANFAndSNAF.includes(fieldName)) {
				//exclude TANF and SNAF T&C
			} else {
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
		}
		this.setState({
			formValid: formValid
		});
	}

	// auto save function
	saveApplicationData = () => {
		const formDataSet = {
			...this.state.formDataSet
		};
		delete formDataSet.eSignature;
		delete formDataSet.locationName;
		if (!this.state.retrieveData) return;
		const saveData = {
			...this.state.retrieveData,
			submitAppData: {
				...formDataSet
			}
		};
		// delete saveData.summary;
		//need to be implement
		this.props.submitApplicationSaveAsDraft(saveData)
			.then((saveAsDraftDataJson) => {
				if (saveAsDraftDataJson && saveAsDraftDataJson.data && saveAsDraftDataJson.data.trackingId) {
					this.setState({
						lastSaved: saveAsDraftDataJson.data.fileCreatedDate || saveAsDraftDataJson.data.fileUpdatedDate || ''
					});
					this.setState({ trackingId: saveAsDraftDataJson.data.trackingId.toString() }, () => {
						this.props.setUserApplicationTrackingId(saveAsDraftDataJson.data.trackingId.toString());
					});
				}
			})
			.catch(e=>{
				//  console.log(e)
				})
	}

	onClicksaveAsDraftButton = (e) => {
		this.setState({ isFormSubmited: true }, () => {
			const { formDataSet, formErrors } = this.state;
			const fieldValidationErrors = {
				...formErrors
			};
			//fieldName, value, fields, subIndex, isTouched
			Object.keys(fieldValidationErrors).forEach((fieldName) => {
				this.validateField(fieldName, formDataSet[fieldName]);
			});
			if (this.state.formValid) {
				const formDataSetN = {
					...this.state.formDataSet
				};
				delete formDataSetN.eSignature;
				delete formDataSetN.locationName;
				const saveData = {
					...this.state.retrieveData,
					trackingId: this.props.applicationTrackingId,
					submitAppData: {
						...formDataSetN
					}
				};
				delete saveData.summary;

				this.props.submitApplicationSaveAsDraft(saveData)
					.then(() => {
						const { saveAsDraftDataJson } = this.props;
						if (saveAsDraftDataJson && saveAsDraftDataJson.data) {
							this.beginAutoSave();
							this.setState({
								formValid: false,
								showSubmitApplicationShowSaveAsDraftModal: true,
								formDataSet: {
									...this.state.formDataSet,
									eSignature: '',
									locationName: ''
								},
								formErrors: {
									...this.state.formErrors,
									eSignature: {
										...this.state.formErrors.eSignature,
										activeValidator: {},
										isValid: true,
										isTouched: false
									},
									locationName: {
										...this.state.formErrors.locationName,
										activeValidator: {},
										isValid: true,
										isTouched: false
									}
								}
							});
							this.setState({
								lastSaved: saveAsDraftDataJson.data.fileCreatedDate || saveAsDraftDataJson.data.fileUpdatedDate || ''
							});
							saveAsDraftDataJson.data.trackingId ? this.props.setUserApplicationTrackingId(saveAsDraftDataJson.data.trackingId.toString()) : () => { };
						}
					});
			}
		});
	}
	onClickBackButton = (e) => {
		this.setState({
			formDataSet: {
				...this.state.formDataSet,
				eSignature: '',
				locationName: ''
			},
			formErrors: {
				...this.state.formErrors,
				eSignature: {
					...this.state.formErrors.eSignature,
					activeValidator: {},
					isValid: true,
					isTouched: false
				},
				locationName: {
					...this.state.formErrors.locationName,
					activeValidator: {},
					isValid: true,
					isTouched: false
				}
			}
		});
		this.props.history.push('/user/application-summary');
	}
	onClickNextButton = (e) => {
		e.preventDefault();
		this.setState({ isFormSubmited: true }, () => {
			const { formDataSet, formErrors } = this.state;
			const fieldValidationErrors = {
				...formErrors
			};
			//fieldName, value, fields, subIndex, isTouched
			Object.keys(fieldValidationErrors).forEach((fieldName) => {
				this.validateField(fieldName, formDataSet[fieldName]);
			});
			this.createSaveJSON();
		});
	}

	createSaveJSON = () => {
		const { formDataSet, formValid, retrieveData } = this.state;
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (formValid) {
			const formDataSetN = {
				...formDataSet
			};
			delete formDataSetN.eSignature;
			delete formDataSetN.locationName;

			const meMyHouseholdFormData = { ...retrieveData };

			// if (meMyHouseholdFormData.sizeOfHouseholdExcludingYou <= 1) {
			// 	meMyHouseholdFormData.memberHouseholdRelationshipDetails = [];
			// } else {
			// 	meMyHouseholdFormData.memberHouseholdRelationshipDetails = meMyHouseholdFormData.memberHouseholdRelationshipDetails.map(item => {
			// 		return {
			// 			selectMemberName: item.memberHouseholdRelationshipMemberName,
			// 			selectRelationshipType: item.memberHouseholdRelationshipType,
			// 			selectAnotherMemberName: item.memberHouseholdRelationshipOtherMemberName
			// 		};
			// 	});
			// }
			const saveData = {
				...retrieveData,
				// meMyHouseholdFormData,
				trackingId: this.props.applicationTrackingId,
				enrollBeginDate: "2019-12-23 14:33:13.46400000",
				submitAppData: {
					anyChangesReportedWithinFirst10DaysOfMonth: "YES",
					discriminationIsnotPermitted: "YES",
					exemptFromWorkRegistrationRequirements: "YES",
					iWillHave30DaysForHearingRequest: "YES",
					iWillReceiveWrittenNoticeExplainingBenefits: "YES",
					informationCheckYourEligibilityForPrograms: "YES",
					isAllInformationIsConfidential: "YES",
					isAllInformationIsSharableWithinStates: "YES",
					isAllInformationIsTrue: "YES",
					mayNeedParticipateInEmploymentAndTrainingOrWorkforceProgram: "YES",
					myApplicationIsForSNAPBenefits: "YES",
					mySituationIsSubjectToVerification: "YES",
					responsibleForMakingCHIPPremiumPayments: "YES",
					willAcceptBonaFideOfferOfSuitableEmployment: "YES",
				}
			};
			delete saveData.summary;

			this.props.saveSubmitApplicationData(defaultLangObj, saveData).then((res) => {
				if (this.props.invalidData && Object.keys(this.props.invalidData).length > 0) {
					this.setState({ showSubmitModal: true });
				} else {
					this.setState({clearWorkflow: true}, ()=>{
						Storage.removeItem('trackingId');
						this.props.setUserApplicationTrackingId('');
						this.props.resetEligibilityPrograms();
						this.props.resetApplicationListData();
						this.props.history.push(
							{
								pathname: '/user/whats-next',
								state: {
									submitApplicationFlag: true
								}
							}
						);
					})
				}
			});
		}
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
	modalSelection = () => {
		if (this.props.invalidData) {
			const error = {
				id: '4085',
				title: '',
				iconDetails: {
					url: '/src/resources/images/error_icon_lg.png',
					altText: 'error'
				},
				guidelineInfo: {
					config: {
						id: '4089',
						align: '',
						theme: ''
					},
					content: {
						title: '',
						iconDetails: {
							url: '',
							altText: ''
						},
						guidelines: []
					}
				},
				primaryButton: {
					id: '4086',
					href: '#',
					name: 'okButton',
					text: 'OK',
					target: '_self'
				},
				closeLink: {
					id: '6118',
					url: '#closelink',
					title: '',
					altText: 'close',
					image_url: '/src/resources/images/modal_close.png'
				},
				paragraph: ERROR_MESSAGES[this.state.defaultLangId]
			};
			return this.renderSubmitModal(error);
		}
		return null;
	}

	modalSuccess = () => {
		const success = {
			id: '4085',
			title: '',
			iconDetails: {
				url: '/src/resources/images/success_icon.png',
				altText: 'success'
			},
			guidelineInfo: {
				config: {
					id: '4089',
					align: '',
					theme: ''
				},
				content: {
					title: '',
					iconDetails: {
						url: '',
						altText: ''
					},
					guidelines: []
				}
			},
			primaryButton: {
				id: '4086',
				href: '#',
				name: 'okButton',
				text: 'OK',
				target: '_self'
			},
			closeLink: {
				id: '6118',
				url: '#closelink',
				title: '',
				altText: 'close',
				image_url: '/src/resources/images/modal_close.png'
			},
			paragraph: 'Your application data submitted successfully.'
		};
		return this.renderSuccessModal(success);

	}
	renderSubmitModal = (modal) => {
		return (
			<CustomModal
				{...modal}
				size="lg"
				show={this.state.showSubmitModal}
				onHide={this.handleClose}
				onModalButtonClick={this.onModalButtonClick} />
		);
	}

	renderSuccessModal = (modal) => {
		return (
			<CustomModal
				{...modal}
				size="lg"
				show={this.state.showSuccessModal}
				onHide={this.onSuccessModalButtonClick}
				onModalButtonClick={this.onSuccessModalButtonClick} />
		);
	}


	handleClose = () => {
		this.setState({ showSubmitModal: false });
	}

	onModalButtonClick = () => {
		this.setState({ showSubmitModal: false });
	}

	onSuccessModalButtonClick = () => {
		this.setState({ showSuccessModal: false }, () => {
			setImmediate(() => {
				Storage.removeItem('trackingId');
				this.props.setUserApplicationTrackingId('');
				this.props.resetEligibilityPrograms();
				this.props.resetApplicationListData();
				this.props.history.push('/user/dashboard');
			});
		});
	}

	submitApplicationSaveAsDraftModalOnClick = () => {
		this.setState({
			showSubmitApplicationShowSaveAsDraftModal: false
		});
	}

	hideSubmitApplicationShowSaveAsDraftModal = () => {
		this.setState({
			showSubmitApplicationShowSaveAsDraftModal: false
		});
	}


	render() {
		if(this.state.error)
		  throw this.state.error;
		const {
			submitAppData,
			loading,
			error
		} = this.props;

		return (
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{submitAppData && submitAppData.content &&
									submitAppData.content.header ?
									<Header
										{...submitAppData
											.content.header}
										onLanguageChange=
										{this.fetchResultPageData} />
									: ''
								}

								{submitAppData && submitAppData.content &&
									submitAppData.content.banner ?
									<Banner
										{...submitAppData
											.content.banner} /> : ''
								}

								{submitAppData &&
									submitAppData.content.dashboardMainPanel ?
									<DashboardMainPanel
										{...submitAppData.content.dashboardMainPanel}
										onShowVideo={this.onShowVideo}
										onHideVideo={this.onHideVideo}
										showVideo={this.state.showVideo}
										isFormCompleted={true}
									>
										<React.Fragment>
											{submitAppData && submitAppData.content &&
												submitAppData.content.submitApplication ?
												(<React.Fragment>
													{this.state.clearWorkflow && <WfeApp clearWorkFlow={true} /> }
													<SubmitApp
														{...submitAppData.content.submitApplication}
														componentState={this.state}
														showSubmitApplicationShowSaveAsDraftModal={this.state.showSubmitApplicationShowSaveAsDraftModal}
														submitApplicationSaveAsDraftModalOnClick={this.submitApplicationSaveAsDraftModalOnClick}
														hideSubmitApplicationShowSaveAsDraftModal={this.hideSubmitApplicationShowSaveAsDraftModal}
														handleChange={this.handleChange}
														handleBlur={this.handleBlur}
														onClicksaveAsDraftButton={this.onClicksaveAsDraftButton}
														onClickBackButton={this.onClickBackButton}
														onClickNextButton={this.onClickNextButton}
														currentPageIndex={1}
														signatureDate={this.state.signatureDate}
													/>
													{this.modalSelection()}
													{this.modalSuccess()}
												</React.Fragment>
												) : ''
											}
										</React.Fragment>
									</DashboardMainPanel> : ''
								}

								{submitAppData && submitAppData.content &&
									submitAppData.content.footer ?
									<Footer
										{...submitAppData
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
	submitAppData: state.submitApplicationReducer.submitAppData.data,
	invalidData: state.submitApplicationReducer.invalidData,
	loading: state.submitApplicationReducer.loading,
	error: state.submitApplicationReducer.error,
	saveAsDraftDataJson: state.submitApplicationReducer.saveAsDraftDataJson.data,
	eligibilityResultData: state.eligibilityResultReducer.eligibilityResultData.eligibilityResultData,
	applicationTrackingId: state.userDashboardReducer.applicationTrackingId
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchSubmitApplicationData,
		fetchAppSummaryAPIData,
		submitApplicationSaveAsDraft,
		setUserApplicationTrackingId,
		saveSubmitApplicationData,
		resetEligibilityPrograms,
		resetApplicationListData
	},
	dispatch
);

SubmitApplication.propTypes = {
	resetApplicationListData: PropTypes.func,
	resetEligibilityPrograms: PropTypes.func,
	applicationTrackingId: PropTypes.number.isRequired,
	fetchSubmitApplicationData: PropTypes.func.isRequired,
	fetchAppSummaryAPIData: PropTypes.func.isRequired,
	submitApplicationSaveAsDraft: PropTypes.func.isRequired,
	saveSubmitApplicationData: PropTypes.func.isRequired,
	setUserApplicationTrackingId: PropTypes.func.isRequired,
	error: PropTypes.string,
	invalidData: PropTypes.any,
	saveAsDraftDataJson: PropTypes.any,
	eligibilityResultData: PropTypes.any,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	submitAppData: PropTypes.shape({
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
			submitApplication: PropTypes.shape({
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
	})
};

export default connect(mapStateToProps, mapDispatchToProps)(SubmitApplication);
