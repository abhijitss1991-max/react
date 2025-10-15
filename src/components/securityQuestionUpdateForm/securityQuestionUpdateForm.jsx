/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import {
	Row, Col, Button, Form, Card, Container, Accordion
} from 'react-bootstrap';
import PropTypes from 'prop-types';
import Checkbox from '@material-ui/core/Checkbox';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import htmlToReact from 'html-to-react';
import * as types from '../../constants/inputTypes';
import InputLabel from '@material-ui/core/InputLabel';
import Input from '@material-ui/core/Input';
import Select from '@material-ui/core/Select';
import FormHelperText from '@material-ui/core/FormHelperText';
import { Prompt } from 'react-router-dom';

import './securityQuestionUpdateForm.less';
import { MenuItem } from '@material-ui/core';

import CustomModal from '../modal/customModal';
import GuideLines from '../guideLines/guideLines';
import PasswordStrengthProgressBar from '../passwordStrengthProgressBar/passwordStrengthProgressBar';
import FormInput from '../materialUI/formInput/formInput';
import FormCheckbox from '../materialUI/formCheckbox/formCheckbox';
import { Link } from 'react-router-dom';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import Storage from '../../utils/storage';

const SecurityQuestionUpdateForm = (props) => {
	const {
		className,
		config,
		content,
		componentState,
		invalidData,
		updateSecurityQuestionsData,
		handleChange,
		onClickSubmit,
		onClickGoBack,
		onToggleButton,
		onShowSubmitModal,
		onSubmitModalButtonClick,
		onAccountLockedModalButtonClick,
		handleBlur
	} = props;
	const {
		headline,
		primaryFields,
		currentPassword,
		securityQuestions,
		primaryButton,
		modal,
		backToLoginLink
	} = content;

	let defaultLangId = Storage.getItem('defaultLangCode');
	defaultLangId = defaultLangId ? defaultLangId : 'en';

	const htmlToReactParser = new htmlToReact.Parser();
	/* istanbul ignore next */
	const setSelectedValueDisabled = (index, option) => {
		let isDisabled = false;
		if (componentState.formDataSet) {
			const { questions } = componentState.formDataSet;

			questions.forEach((elem, elemIndex) => {
				if (
					elemIndex !== index
					&& elem.questionId !== 'q0'
					&& elem.questionId === option.value
				) {
					isDisabled = true;
				}
			});
		}
		return isDisabled;
	};

	const getShowPasswordStatus = (field) => {
		let showPassword = false;
		if (field.name === 'password') {
			showPassword = componentState.showPassword ? componentState.showPassword : false;
		} /* istanbul ignore next */else if (field.name === 'confirmPassword') {
			showPassword = componentState.showConfirmPassword ? componentState.showConfirmPassword : false;
		}
		return showPassword;
	};
	const getFormFields = (field, index) => {
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		switch (field.fieldType.toUpperCase()) {
			case types.INPUT:
				return (
					<Form.Group
						key={index}
						as={Col}
						className={
							field.name !== 'mobileNumber'
								&& field.name !== 'zipCode'
								? 'input-root' : 'input-root col-6'
						}
						md={
							field.name !== 'mobileNumber'
								&& field.name !== 'zipCode' ? 12 : 6
						}
					>
						<FormInput
							field={field}
							fieldError={
								formErrors
								&& !formErrors[field.name].isValid
								&& (
									formErrors[field.name].isTouched
									|| isFormSubmited
								)
							}
							errorMessage={
								formErrors
								&& formErrors[field.name]
									.activeValidator
									.errorMessage
							}
							formData={formDataSet ? formDataSet[field.name] : ''}
							showPassword={getShowPasswordStatus(field)}
							handleChange={/* istanbul ignore next */(e) => handleChange(e, 0, field)}
							handleBlur={handleBlur}
						/>
					</Form.Group>
				);
			/* istanbul ignore next */
			case types.CHECKBOX:
				return (
					<Form.Group
						key={index}
						as={Col}
						className={'col-4 mb-0 pl-0 mr-2'}
					>
						<FormCheckbox
							field={field}
							fieldError={false}
							isFormSubmited={isFormSubmited}
							formData={formDataSet ? formDataSet[field.name] : false}
							handleChange={handleChange}
							hadleBlur={handleBlur}
						/>
					</Form.Group>
				);
			/* istanbul ignore next */
			case types.PARAGRAPH:
				return (
					<Form.Group
						key={index}
						as={Col}
						md={12}
						className={`text-md-${field.textAlign} text-center p-root`}
					>
						<Form.Label>
							{htmlToReactParser.parse(field.defaultValue)}
						</Form.Label>
					</Form.Group>
				);
			case types.DISCLAIMER:
				return (
					<Form.Group
						key={index}
						as={Col}
						md={12}
						className={'text-center p-root form-headline-text'}
					>
						<Form.Label>
							{htmlToReactParser.parse(field.defaultValue)}
						</Form.Label>
					</Form.Group>
				);
			/* istanbul ignore next */
			default:
				return null;
		}
	};

	const getSecurityQuestions = (securityQuestions) => {
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		return (
			<React.Fragment>
				{securityQuestions.fields ?
					securityQuestions.fields
						.map((elem, index) => {
							return elem.subFields.map((subField, subIndex) => {
								if (subField.fieldType.toUpperCase() === types.SELECT) {
									return (
										<Form.Group
											key={
												`${index}-sub-form-${subIndex}`
											}
											as={Col}
											md={12}
											className="input-root mt-3"
										>
											<FormControl
												fullWidth
												required={subField.isRequired ? true : false}
												error={
													formErrors
													&& !formErrors
														.questions[index]
														.questionId
														.isValid
													&& (
														formErrors
															.questions[index]
															.questionId
															.isTouched
														|| isFormSubmited
													)
												}
											>
												<Select
													value={
														formDataSet ? formDataSet
															.questions[index]
															.questionId : 'q0'
													}
													onChange={/* istanbul ignore next */(e) => handleChange(e, index)}
													onBlur={/* istanbul ignore next */(e) => handleBlur(e, index)}
													name={subField.name}
													id={`${subField.name}-${index}`}
												>
													{subField.options
														.map((
															option,
															optionIndex
														) => {
															return (
																<MenuItem
																	value={
																		option.value
																	}
																	key={
																		`${subField.name}
	                                                                -option-
	                                                                ${optionIndex}`
																	}
																	disabled={
																		setSelectedValueDisabled(index, option)
																	}
																>
																	{
																		htmlToReactParser
																			.parse(
																				option
																					.title
																			)
																	}
																</MenuItem>);
														})}
												</Select>

												{
													formErrors
														&& !formErrors
															.questions[index]
															.questionId
															.isValid
														&& (
															formErrors
																.questions[index]
																.questionId
																.isTouched
															|| isFormSubmited
														) ? (
															<FormHelperText className="d-flex justify-content-between">
																<span>
																	{
																		formErrors
																		&& formErrors
																			.questions[index]
																			.questionId
																			.activeValidator
																			.errorMessage}
																</span>
																<span>
																	<img src="/src/resources/images/error_icon.png" alt={''} />
																</span>
															</FormHelperText>
														)
														: ''
												}
											</FormControl>
										</Form.Group>
									);
								} else if (subField.fieldType.toUpperCase() === types.INPUT) {
									return (
										<Form.Group
											key={
												`${index}-sub-form-${subIndex}`
											}
											as={Col}
											md={12}
											className="input-root"
										>
											<FormControl
												fullWidth
												required={subField.isRequired ? true : false}
												error={
													formErrors
													&& !formErrors
														.questions[index]
														.answer
														.isValid
													&& (
														formErrors
															.questions[index]
															.answer
															.isTouched
														|| isFormSubmited
													)
												}
											>
												<InputLabel htmlFor={`${subField.name}-${index}-${subIndex}`}>{subField.fieldLabel}</InputLabel>
												<Input
													autoComplete="off"
													name={subField.name}
													type={subField.dataType}
													id={`${subField.name}-${index}-${subIndex}`}
													value={formDataSet ? formDataSet
														.questions[index]
														.answer : ''}
													onChange={/* istanbul ignore next */(e) => handleChange(e, index, subField)}
													onBlur={/* istanbul ignore next */(e) => handleBlur(e, index)}
												/>
												{
													formErrors
														&& !formErrors
															.questions[index]
															.answer
															.isValid
														&& (
															formErrors
																.questions[index]
																.answer
																.isTouched
															|| isFormSubmited
														) ? (
															<FormHelperText className="d-flex justify-content-between">
																<span>
																	{formErrors
																		&& formErrors
																			.questions[index]
																			.answer
																			.activeValidator
																			.errorMessage}
																</span>
																<span>
																	<img src="/src/resources/images/error_icon.png" alt={''} />
																</span>
															</FormHelperText>
														)
														: ''
												}
											</FormControl>
										</Form.Group>
									);
								}
							});
						}
						) : ''}
			</React.Fragment>
		);
	};


	const getPrimaryButton = (primaryButton, modal) => {
		return (
			<Form.Group
				as={Col}
				md={12}
				className="mt-3 text-center d-flex justify-content-center align-items-center flex-column flex-md-row"
			>
				<Button
					md={6}
					className="mobile-button"
					type="submit"
					variant="dark"
					onClick={/* istanbul ignore next */(e) =>
						onClickSubmit(e)}>
					{primaryButton[0]
						.text.toUpperCase()}
				</Button>
				<Button
					md={6}
					className="mobile-button"
					type="submit"
					variant="outline-dark"
					onClick={/* istanbul ignore next */(e) =>
						onClickGoBack(e)}>
					{primaryButton[1]
						.text.toUpperCase()}
				</Button>
				{modal.length ? modalSelection(modal) : ''}
			</Form.Group>
		);
	};
	/* istanbul ignore next */
	const getBackToLoginLink = (backToLoginLink) => {
		return (
			<Form.Group
				as={Col}
				md={12}
				className="d-flex justify-content-center my-3"
			>
				<Form.Label
					key={`${backToLoginLink[0].name}`}
					className="px-0"
				>
					<Link className="custom-link" to={backToLoginLink[0].href}>{backToLoginLink[0].text}</Link>
				</Form.Label>
			</Form.Group>
		);
	};
	/* istanbul ignore next */
	const modalSelection = (modal) => {
		if (modal) {
			if (invalidData !== null) {
				if (+invalidData.statusCode === 460 && modal[1].invalidCredential) {
					return renderSubmitModal(modal[1].invalidCredential, invalidData.data.loginAttemptsRemaining, handleClose);
				} else if (+invalidData.statusCode === 419 && modal[2].accountLockedModal) {
					return renderSubmitModal(modal[2].accountLockedModal, '', onAccountLockedModalButtonClick);
				} else {
					const error = {
						...modal[0].invalidCredential,
						paragraph: ERROR_MESSAGES[defaultLangId]
					};
					return renderSubmitModal(error, '', handleClose);
				}
			}
			if (updateSecurityQuestionsData !== null) {
				if (+updateSecurityQuestionsData.statusCode === 200 && modal[0].submitModal) {
					return renderSubmitModal(modal[0].submitModal, '', onModalButtonClick);
				}
			}
		}
	};

	const renderSubmitModal = (modal, resData, primaryButtonAction) => {
		let paragraph = modal.paragraph;
		/* istanbul ignore if */
		if (resData) {
			paragraph = modal.paragraph.split('*#').length > 1 ?
				`${modal.paragraph.split('*#')[0]}${resData}${modal.paragraph.split('*#')[1]}` : modal.paragraph;
		}
		return (
			<CustomModal
				{...modal}
				paragraph={paragraph}
				size="lg"
				show={componentState.showSubmitModal}
				onHide={handleClose}
				onModalButtonClick={primaryButtonAction} />
		);
	};
	/* istanbul ignore next */
	const handleClose = () => {
		onShowSubmitModal(false);
	};
	/* istanbul ignore next */
	const onModalButtonClick = () => {
		if (componentState.showWarningModal) {
			onShowSubmitModal(false);
			onSubmitModalButtonClick('warningModal');
		} else {
			onShowSubmitModal(false);
			onSubmitModalButtonClick();
		}
	};

	return (
		<section className={`${config.theme ||
			'theme-background-light-grey'} py-3 py-md-5
			${className || ''}`}
		>
			<Container
				className="mb-5"
				id={config.id || ''}
			>
				<Row className="mb-3 justify-content-center no-gutters">
					<div className="col-12 col-md-10 col-lg-8 col-xl-6">
						<Card className="security-question-card-wrap section-style">
							<Card.Header>
								<Card.Title className="justify-content-center mb-0 d-flex align-items-center">
									<figure>
										<img
											src={headline.iconDetails.url}
											alt={headline.iconDetails.altText}
										/>
									</figure>
									<span>{headline.text}</span>
								</Card.Title>
							</Card.Header>
							<Card.Body>
								<Form
									autoComplete="off"
									className="px-md-5"
									onSubmit={/* istanbul ignore next */(e) =>
										onClickSubmit(e)}
									noValidate
								>
									<Form.Row>
										{
											primaryFields &&
											primaryFields.map((elem, index) => getFormFields(elem, index))
										}
										{securityQuestions ?
											getSecurityQuestions(
												securityQuestions
											) : ''}

										{
											currentPassword &&
											currentPassword.map((elem, index) => getFormFields(elem, index))
										}
										{primaryButton ?
											getPrimaryButton(
												primaryButton, modal
											) : ''}
										{backToLoginLink ?
											getBackToLoginLink(
												backToLoginLink
											) : ''}
									</Form.Row>
								</Form>
							</Card.Body>
						</Card>
					</div>
				</Row>
			</Container>
		</section>
	);
};

SecurityQuestionUpdateForm.propTypes = {
	componentState: PropTypes.object,
	onSubmitModalButtonClick: PropTypes.func,
	onAccountLockedModalButtonClick: PropTypes.func,
	onShowSubmitModal: PropTypes.func,
	handleBlockedNavigation: PropTypes.func.isRequired,
	handleChange: PropTypes.func,
	handleBlur: PropTypes.func,
	onClickSubmit: PropTypes.func,
	onClickGoBack: PropTypes.func,
	onToggleButton: PropTypes.func,
	updateSecurityQuestionsData: PropTypes.any,
	invalidData: PropTypes.any,
	backToLoginLink: PropTypes.any,
	viewport: PropTypes.string,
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
		}),

		currentPassword: PropTypes.arrayOf(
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
	}),
	className: PropTypes.string
};

export default SecurityQuestionUpdateForm;
