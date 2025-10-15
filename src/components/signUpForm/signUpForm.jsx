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

import './signUpForm.less';
import { MenuItem } from '@material-ui/core';

import CustomModal from '../modal/customModal';
import GuideLines from '../guideLines/guideLines';
import PasswordStrengthProgressBar from '../passwordStrengthProgressBar/passwordStrengthProgressBar';
import FormInput from '../materialUI/formInput/formInput';
import FormCheckbox from '../materialUI/formCheckbox/formCheckbox';
import { Link } from 'react-router-dom';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import Storage from '../../utils/storage';

const SignUpForm = (props) => {
	const {
		className,
		config,
		content,
		componentState,
		invalidData,
		handleChange,
		onClickSubmit,
		onToggleButton,
		onShowSubmitModal,
		onSubmitModalButtonClick,
		handleBlur
	} = props;

	const {
		headline,
		primaryFields,
		contactMethod,
		userLoginDetails,
		securityQuestions,
		termAndConditions,
		primaryButton,
		backToLoginLink,
		benefits,
		modal
	} = content;

	let defaultLangId = Storage.getItem('defaultLangCode');
	defaultLangId = defaultLangId ? defaultLangId : 'en';

	const htmlToReactParser = new htmlToReact.Parser();

	const setSelectedValueDisabled = (index, option) => {
		let isDisabled = false;
	/* istanbul ignore next */
		if(componentState.formDataSet){
			const { questions } = componentState.formDataSet;

			questions.forEach((elem, elemIndex) => {
				if(
					elemIndex !== index
					&& elem.questionId !== 'q0'
					&& elem.questionId === option.value
				){
					isDisabled = true;
				}
			});
		}
		return isDisabled;
	};

	const getShowPasswordStatus = (field) => {
		let showPassword = false;
		if(field.name === 'password'){
			showPassword = componentState.showPassword ? componentState.showPassword : false;
		}else if(field.name === 'confirmPassword'){
			showPassword = componentState.showConfirmPassword ? componentState.showConfirmPassword : false;
		}
		return showPassword;
	};

	const getFormFields = (field, index) => {
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		switch(field.fieldType.toUpperCase()){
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
		default:
			/* istanbul ignore next */
			return null;
		}
	};

	const getContactMethod = (contactMethod) => {
		return (
			<FormControl className="col-md-12 checkbox-root mt-3 mb-2">
				<FormLabel component="legend">
					{contactMethod.headline ? contactMethod.headline.text : ''}
				</FormLabel>
				<FormGroup
					className="d-flex flex-row mb-0"
				>
					{contactMethod.fields ?
						contactMethod
							.fields
							.map((elem, index) => getFormFields(elem, index)) : ''}
				</FormGroup>
			</FormControl>
		);
	};

	const getUserLoginDetails = (userLoginDetails) => {
		const { isFormSubmited } = componentState;
		return userLoginDetails.map((elem, index) => {
			if (elem.fieldType.toUpperCase() === types.INPUT) {
				return (
					<React.Fragment key={index}>
						{getFormFields(elem, index)}
						{elem.guidelineInfo &&  elem.guidelineInfo.content.guidelines.length ? (
							<Form.Group
								as={Col}
								md={12}
								className="p-root"
							>
								<GuideLines
									{...elem.guidelineInfo.content}
								/>
							</Form.Group>
						) : ''}
					</React.Fragment>
				);
			} else if (elem.fieldType.toUpperCase() === types.CHECKBOX) {
				return (
					<Form.Group
						key={index}
						as={Col}
						className={'checkbox-root mb-0 d-flex justify-content-end'}
						md={12}
					>
						<FormCheckbox
							field={elem}
							fieldError={false}
							isFormSubmited={isFormSubmited}
							formData={componentState[elem.name] ? componentState[elem.name] : false}
							handleChange={handleChange}
							handleBlur={handleBlur}
						/>
					</Form.Group>
				);
			} else if (elem.fieldType.toUpperCase() === types.PROGRESSBAR) {
				return (
					<React.Fragment key={index}>
						<Form.Group
							as={Col}
							md={12}
							className="progessbar-root"
						>
							<PasswordStrengthProgressBar
								passwordStrength={
									componentState.passwordStrength ? componentState.passwordStrength : ''
								}
								passwordStrengthProgress={
									componentState.passwordStrengthProgress ? componentState.passwordStrengthProgress : 0
								}
								item={elem}
							/>
						</Form.Group>
						{elem.guidelineInfo && elem.guidelineInfo.content.guidelines.length ? (
							<Form.Group
								as={Col}
								md={12}
								className="p-root"
							>
								<GuideLines
									{...elem.guidelineInfo.content}
								/>
							</Form.Group>
						) : ''}
					</React.Fragment>
				);
			}
		});
	};

	const getSecurityQuestions = (securityQuestions) => {
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		return (
			<React.Fragment>
				<FormControl
					className="col-md-12 sq-root"
				>
					<FormLabel component="legend">
						{securityQuestions.headline ?
							securityQuestions.headline.text : ''}
					</FormLabel>
				</FormControl>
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
													onChange={/* istanbul ignore next */
														(e) =>
															handleChange(
																e,
																index
															)
													}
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
																	<img src="/src/resources/images/error_icon.png" alt={''}/>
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
													onChange={/* istanbul ignore next */(e) => handleChange(e, index, subField )}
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
																	<img src="/src/resources/images/error_icon.png" alt={''}/>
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

	const getTermAndConditions = (termAndConditions) => {
		const { formErrors, formDataSet, isFormSubmited } = componentState;
		return (
			<React.Fragment>
				<FormControl
					className="col-md-12 tc-root mt-4"
				>
					<FormLabel component="legend">
						{termAndConditions.headline ?
							termAndConditions.headline.text : ''}
					</FormLabel>
				</FormControl>
				{termAndConditions.fields ?
					termAndConditions.fields.map((elem, index) => {
						if (elem.fieldType.toUpperCase() === types.CHECKBOX) {
							return (
								<FormControl
									key={`${elem.name}-${index}`}
									className="col-md-12 checkbox-root"
									required={
										elem.isRequired ?
											true : false
									}
									error={
										formErrors
										&& !formErrors[elem.name]
											.isValid
										&& (
											formErrors[elem.name]
												.isTouched
											|| isFormSubmited
										)
									}
								>
									<FormControlLabel
										className={
											'd-flex justify-content-start'
										}
										control={
											<Checkbox
												required={
													elem.isRequired ?
														true : false
												}
												color="primary"
												name={elem.name}
												value={formDataSet ? formDataSet[elem.name] : false}
												checked={formDataSet ? !!formDataSet[elem.name] : false}
												onChange={handleChange}
												onBlur={handleBlur}
											/>
										}
										label={
											htmlToReactParser
												.parse(elem.fieldLabel)
										}
									/>
									{
										formErrors
										&& !formErrors[elem.name]
											.isValid
										&& (
											formErrors[elem.name]
												.isTouched
											|| isFormSubmited
										) ? (
												<FormHelperText className="mb-0 d-flex justify-content-between">
													<span>
														{formErrors && formErrors[elem.name]
															.activeValidator
															.errorMessage}
													</span>
													<span>
														<img src="/src/resources/images/error_icon.png" alt={''}/>
													</span>
												</FormHelperText>
											)
											: ''
									}
								</FormControl>
							);
						} else if (elem.fieldType.toUpperCase() === types.PARAGRAPH) {
							return (
								<Form.Group
									key={index}
									as={Col}
									md={12}
									className="p-root"
								>
									<Card className="termAndConditions">
										<Card.Body className="custom-container">
											<div className="card-text">{htmlToReactParser
												.parse(elem.defaultValue)}
											</div>
										</Card.Body>
									</Card>
								</Form.Group>
							);
						}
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
				className="mt-3"
			>
				<Button
					type="submit"
					variant="dark"
					onClick={/* istanbul ignore next */(e) =>
						onClickSubmit(e)}>
					{primaryButton[0]
						.text.toUpperCase()}
				</Button>
				{modal.length ? modalSelection(modal) : ''}
			</Form.Group>
		);
	};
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

	const getBenefits = (benefits) => {
		return (
			<Accordion
				defaultActiveKey="0"
				className="benefits-accordion-wrap"
			>
				<Card className="benefits-card-wrap">
					<Card.Header
						className="d-flex justify-content-between"
					>
						<Card.Title className="text-left mb-0">
							{benefits.headline.text}
						</Card.Title>
						<Accordion.Toggle
							eventKey="0"
							className={
								componentState.benifitToggle ?
									'd-block d-md-none cst-minus-icon' :
									'd-block d-md-none cst-plus-icon'
							}
							onClick={onToggleButton}
						>
							<span className="d-none">{benefits.headline.text}</span>
						</Accordion.Toggle>
					</Card.Header>
					<Accordion.Collapse eventKey="0">
						<Card.Body>
							<ul className="benefits-list list-unstyled">
								{benefits.items.map((item, index) => {
									return (
										<React.Fragment key={`benefits-${index}`}>
											{item.id && item.text ? (
												<li
													className={
														'benefits-list-item d-flex'
													}
												>
													<figure>
														<img
															src={item.iconDetails.url}
															alt={item.iconDetails.altText}
														/>
													</figure>
													<span>
														{item.text}
													</span>
												</li>
											) : ''}
										</React.Fragment>
									);
								})}
							</ul>
						</Card.Body>
					</Accordion.Collapse>
				</Card>
			</Accordion>
		);
	};

	const modalSelection = (modal) => {
		const modalCst = {};
		modal.forEach(elem => {
			modalCst[Object.keys(elem)[0]] = Object.values(elem)[0];
		});
	/* istanbul ignore next */
		if(modal.length){
			if(componentState.showWarningModal){
				if(modalCst.warningModal){
					return renderSubmitModal(modalCst.warningModal);
				}
			}else{
				if (invalidData && Object.keys(invalidData).length){
					if(+invalidData.statusCode === 4049 && modalCst.usedNameEmail){
						return renderSubmitModal(modalCst.usedNameEmail);
					}else if(+invalidData.statusCode === 4050 && modalCst.usedUserId){
						return renderSubmitModal(modalCst.usedUserId);
					}else if(+invalidData.statusCode === 409){
						const duplicateMsg = {
							...modalCst.usedNameEmail,
							paragraph: securityQuestions.validation.filter(data => data.type === "duplicateAnswer")[0].errorMsg
						};
						return renderSubmitModal(duplicateMsg);
					}else{
						const error = {
							...modalCst.usedNameEmail,
							paragraph: ERROR_MESSAGES[defaultLangId]
						};
						return renderSubmitModal(error);
					}
				}else{
					if(modalCst.submitModal){
						return renderSubmitModal(modalCst.submitModal);
					}
				}
			}
		}
	/* istanbul ignore next */
		return null;
	};

	const renderSubmitModal = (modal) => {
		return (
			<CustomModal
				{...modal}
				size="lg"
				show={componentState.showSubmitModal}
				onHide={handleClose}
				onModalButtonClick={onModalButtonClick} />
		);
	};
/* istanbul ignore next */
	const handleClose = () => {
		onShowSubmitModal(false);
	};
/* istanbul ignore next */
	const onModalButtonClick = () => {
		if(componentState.showWarningModal){
			onShowSubmitModal(false);
			onSubmitModalButtonClick('warningModal');
		}else{
			onShowSubmitModal(false);
			if (invalidData && Object.keys(invalidData).length === 0){
				onSubmitModalButtonClick();
			}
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
				<Prompt
					when={!componentState.isBlocking}
					message={props.handleBlockedNavigation} />
				<Row className="mb-3 justify-content-center no-gutters">
					<Col md={4} className="mb-3">
						{benefits &&
							getBenefits(
								benefits
							)
						}
					</Col>
					<Col md={{ span: 8 }}>
						<Card className="create-account-card-wrap section-style">
							<Card.Header>
								<Card.Title
									className="justify-content-center
									justify-content-md-start mb-0
									pl-md-5 d-flex align-items-center"
								>
									<figure>
										<img
											src={headline.iconDetails.url}
											alt={headline.iconDetails.altText}
										/>
									</figure>
									<span>
										{headline.text}
									</span>
								</Card.Title>
							</Card.Header>
							<Card.Body>
								<Form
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
										{contactMethod ?
											getContactMethod(
												contactMethod
											)
											: ''}
										{userLoginDetails &&
											getUserLoginDetails(
												userLoginDetails
											)
										}
										{securityQuestions ?
											getSecurityQuestions(
												securityQuestions
											) : ''}
										{termAndConditions ?
											getTermAndConditions(
												termAndConditions
											) : ''}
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
					</Col>
				</Row>
			</Container>
		</section>
	);
};

SignUpForm.propTypes = {
	componentState: PropTypes.object.isRequired,
	onSubmitModalButtonClick: PropTypes.func.isRequired,
	onShowSubmitModal: PropTypes.func.isRequired,
	handleBlockedNavigation: PropTypes.func.isRequired,
	handleChange: PropTypes.func.isRequired,
	handleBlur: PropTypes.func.isRequired,
	onClickSubmit: PropTypes.func.isRequired,
	onToggleButton: PropTypes.func.isRequired,
	invalidData: PropTypes.any,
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
	}),
	className: PropTypes.string
};

export default SignUpForm;
