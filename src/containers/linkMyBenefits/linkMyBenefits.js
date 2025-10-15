import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import ReactAux from '../../hoc/reactAux/reactAux';
import htmlToReact from 'html-to-react';
import Storage from '../../utils/storage';
import { fetchLinkMyBenefitsData } from '../../actions/linkMyBenefits/linkMyBenefitsActions';
import Loader from '../../components/loader/loader';
import Header from '../../components/header/header';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import Banner from '../../components/banner/banner';
import Footer from '../../components/footer/footer';
import LinkMyBenefitsForm from '../../components/linkMyBenefits/linkMyBenefits';
import { saveLinkMyBenefitsData } from '../../actions/linkMyBenefits/linkMyBenefitsActions';
import CONFIG from '../../config/index';



class LinkMyBenefits extends Component {
	constructor(props) {

		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();
		this.onShowSubmitModal = this.onShowSubmitModal.bind(this);
		this.handleChange = this.handleChange.bind(this);
		this.handleDateChange = this.handleDateChange.bind(this);
		this.onClickSubmit = this.onClickSubmit.bind(this);
		this.onSubmitModalButtonClick = this.onSubmitModalButtonClick.bind(this);
		this.handleBlur = this.handleBlur.bind(this);

		this.state = {
			showSubmitModal: false,
			passwordStrength: '',
			passwordStrengthProgress: 0,
			benifitToggle: true,
			formErrors: null,
			formDataSet: null,
			formDate: null,
			formValid: false,
			isFormSubmited: false,
			mobileNumberError: false,
			nextLocation: '',
			showWarningModal: false,
			isBlocking: true,
			linkBtnDisable: false
		};
	}

	
	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');
		//window.appInsights.trackEvent('New Page', { 'userid': 'Track Page' });
		//window.appInsights.trackEvent('User started Create Account', { 'userid': "GuestUser" });
		if (defaultLangObj) {
			this.props.fetchLinkMyBenefitsData(defaultLangObj).then(() => {
				this.setInitialState();
			});
		} else {
			this.props.fetchLinkMyBenefitsData().then(() => {
				this.setInitialState();
			});
		}
		this.scrollToTop();
	}

	onChangeFetchLinkMyBenefitsData = languageOption => {
		this.props.fetchLinkMyBenefitsData(languageOption.value).then(() => {
			this.setInitialState();
			this.scrollToTop();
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
		const { content } = this.props.linkMyBenefitsData.content.linkMyBenefits;
		const { formDataSet } = this.state;

		const {
			primaryFields,
			formHeaderText,
			programTypeSelection,
		} = content;
		const fieldTypeArr = ['input', 'checkbox', 'select', 'progessbar'];

		const fieldsForEach = (item) => {
			if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
				formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
				formErrors[item.name] = this.getFormErrorRules(item);
				formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
			}
		}

		programTypeSelection.forEach((item) => {
			fieldsForEach(item);
		});
		primaryFields.forEach((item) => {
			fieldsForEach(item);
		});
		formHeaderText.forEach((item) => {
			fieldsForEach(item);
		});		
		
		fields.formErrors = formErrors;
		fields.formDataSet = formData;
		fields.benifitToggle = true;
		this.setState(fields);
	}

	
	onShowSubmitModal = (showSubmitModal) => {
		this.setState({ showSubmitModal: showSubmitModal, showWarningModal: false, benifitToggle: true });
	}
	handleDateChange = ( e, subIndex, field) => {
		var date = new Date(e);
    	let dob = ((date.getMonth() > 8) ? (date.getMonth() + 1) : ('0' + (date.getMonth() + 1))) + '/' + ((date.getDate() > 9) ? date.getDate() : ('0' + date.getDate())) + '/' + date.getFullYear();
		let formDataSet = {};
		const fields = {};
		if(field.dataType === 'date'){
			fields.dob = dob;
			this.setState({ isBlocking: false })
			//return
		}

		this.validateField(
			field.name, e, fields, subIndex, true
		);

		formDataSet = {
			...this.state.formDataSet,
			...fields
		};
		this.setState({
			formDataSet: formDataSet
		});
	}
	handleChange = (e, subIndex, field) => {
		const { questions } = this.state.formDataSet;
		let formDataSet = {};
		const fields = {};
		let currTarget = e.currentTarget;
		let target = e.target;
		let value = '';
		this.setState({ isBlocking: false })
		/**
		 * Prevent typing if allowed field length is reached.
		 */
		let maxLength = 0;
		if (field && field.maxLength) {
			maxLength = parseInt(field.maxLength);
		}
		if (maxLength > 0 && e.target.value.length > maxLength) {
			e.target.value = e.target.value.substring(0, maxLength);
			return;
		}
		/**
		 * End of maxLength checking
		 */
				fields[target.name] = target.value;
				value = target.value;

			this.validateField(
				target.name, value, fields, subIndex, true
			);


			formDataSet = {
				...this.state.formDataSet,
				...fields
			};

			this.setState({
				formDataSet: formDataSet
			});
	}

	handleBlur = (e, subIndex) => {
		const { questions } = this.state.formDataSet;
		const fields = {};
		const currTarget = e.currentTarget;
		const target = e.target;
		let value = '';
		fields[target.name] = target.value;
		value = target.value;
			this.validateField(
				target.name, value, fields, subIndex, true
			);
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
			
			activeValidator = fieldValidationError.validations && fieldValidationError.validations
				.filter(validation =>
					validation.type === validationType);
			if (activeValidator && activeValidator.length) {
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
		case 'emailId':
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
			//skiping state validation as it has default value
			if (!formErrors[fieldName].isValid && fieldName !== "state") {
				formValid = formErrors[fieldName].isValid;
				break;
			}
		}
		this.setState({
			formValid: formValid
		});
	}
	
	onClickSubmit = (href) => {
		//e.preventDefault();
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
							fieldObj[fldName],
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
		this.linkBenefitsJSON(href);
	}

	linkBenefitsJSON = (href) => {
		this.setState({linkBtnDisable: true})
		const { formDataSet, formValid, formErrors } = this.state;
		const saveJSON = { ...formDataSet };
		const defaultLangObj = Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : CONFIG.defaultLang;
		if (formValid) {
			let payload = {
				  	"caseId": formDataSet.caseAppId,
				  	"personId": formDataSet.personId,
				  	"programType": formDataSet.programType,
					"language":defaultLangObj,
					"consumerAccountId": Storage.getItem('consumerAccountId'),
				  	"city": formDataSet.city,
				  	"firstName": formDataSet.firstName,
				  	"lastName": formDataSet.lastName,
				  	"middleName": formDataSet.middleName,
					"dateOfBirth":formDataSet.dob,
				  	"ssn": formDataSet.SSN,
				  	"state": formDataSet.state,
				  	"suffix": formDataSet.suffix,
				  	"zipCode": formDataSet.zipcode,
					"authToken": Storage.getItem('token'),
					"userId": Storage.getItem('userId')
			  }
			this.props.saveLinkMyBenefitsData(defaultLangObj, payload).then(res => {
				if(res.statusCode === 200){
					if (href !== '') {
						this.setState({ isBlocking: true })
						this.props.history.push(href);
					}
				}else if(res.statusCode === 409){
					this.onShowSubmitModal(true);
					this.setState({linkBtnDisable: false})
				}else{
					this.setState({linkBtnDisable: false})
				}
			}, err => {
				
				this.setState({linkBtnDisable: false})
			})
		} else {
			this.scrollToErrorField(formErrors);
			this.setState({linkBtnDisable: false})

		}
	}

	onSubmitModalButtonClick = (type) => {
		if (type === 'warningModal') {
			this.setState({ isBlocking: true },
				() =>
					this.props.history.push(this.state.nextLocation));
		}
		else this.onShowSubmitModal(false);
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
			nextLocation: nextLocation.pathname,
		});
	}


	render() {
		const { linkMyBenefitsData, loading, error } = this.props;
		return (
			<ReactAux>
			<React.Fragment>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{linkMyBenefitsData &&
									linkMyBenefitsData.content.header ?
									<Header
										{...linkMyBenefitsData
											.content.header}
										onLanguageChange=
											{this
												.onChangeFetchLinkMyBenefitsData} />
									: ''
								}

								{linkMyBenefitsData &&
									linkMyBenefitsData.content.banner ?
									<Banner
										config={linkMyBenefitsData
											.content.banner.config}
										content={linkMyBenefitsData
											.content.banner.content}
									/> : ''
								}
								{linkMyBenefitsData &&
									linkMyBenefitsData.content.linkMyBenefits ?
									<LinkMyBenefitsForm
										{...linkMyBenefitsData.content.linkMyBenefits}
										showSubmitModal={
											this.state.showSubmitModal
										}
										onSubmitModalButtonClick={
											this.onSubmitModalButtonClick
										}
										componentState={this.state}
										handleChange={this.handleChange}
										handleDateChange = {this.handleDateChange}
										handleBlur={this.handleBlur}
										onClickSubmit={this.onClickSubmit}
										invalidData={this.props.invalidData}
										disableBtn={this.state.linkBtnDisable}
										onShowSubmitModal ={this.onShowSubmitModal}
										handleBlockedNavigation={this.handleBlockedNavigation}
									/>
									: ''
								}
								{linkMyBenefitsData &&
									linkMyBenefitsData.content.footer ?
									<Footer
										{...linkMyBenefitsData
											.content.footer} /> : ''
								}
							</React.Fragment>
						}
					</React.Fragment>
				}
			</React.Fragment>
			</ReactAux>
		);
	}
}
const mapStateToProps = state => ({
	linkMyBenefitsData: state.linkMyBenefitsReducer.linkMyBenefitsData.data,
	invalidData: state.linkMyBenefitsReducer.invalidData,
	loading: state.linkMyBenefitsReducer.loading,
	error: state.linkMyBenefitsReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchLinkMyBenefitsData,
		saveLinkMyBenefitsData
	},
	dispatch
);

LinkMyBenefits.propTypes = {
	invalidData: PropTypes.any,
	fetchLinkMyBenefitsData: PropTypes.func.isRequired,
	saveLinkMyBenefitsData: PropTypes.func.isRequired,
	error: PropTypes.any,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	loading: PropTypes.bool,
	linkMyBenefitsData: PropTypes.shape({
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
			linkMyBenefits: PropTypes.shape({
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
					formHeaderText: PropTypes.arrayOf(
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
					programTypeSelection: PropTypes.arrayOf(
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

export default connect(mapStateToProps, mapDispatchToProps)(LinkMyBenefits);
