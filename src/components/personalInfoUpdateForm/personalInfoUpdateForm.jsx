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

import './personalInfoUpdateForm.less';
import { MenuItem } from '@material-ui/core';

import CustomModal from '../modal/customModal';
import FormInput from '../materialUI/formInput/formInput';
import FormCheckbox from '../materialUI/formCheckbox/formCheckbox';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import Storage from '../../utils/storage';

const PersonalInfoUpdateForm = (props) => {
	const {
		className,
		config,
		content,
		componentState,
		invalidData,
		saveDataPersonalInfoUpdate,
		handleChange,
		onClickSubmit,
		onClickGoBack,
		onAccountLockedModalButtonClick,
		// onToggleButton,
		onShowSubmitModal,
		onSubmitModalButtonClick,
		handleBlur
	} = props;

	const {
		headline,
		primaryFields,
		contactMethod,
		currentPassword,
		primaryButton,
		modal
	} = content;

	let defaultLangId = Storage.getItem('defaultLangCode');
	defaultLangId = defaultLangId ? defaultLangId : 'en';

	const htmlToReactParser = new htmlToReact.Parser();

	const getFormFields = (field, index) => {
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		switch (field.fieldType.toUpperCase()) {
			case types.INPUT:
				return (
					<Form.Group
						key={index}
						as={Col}
						className={'input-root'}
						md={12}
					>
						<FormInput
							field={field}
							fieldError={
								formErrors
								&& formErrors[field.name]
								&& !formErrors[field.name].isValid
								&& (
									formErrors[field.name].isTouched
									|| isFormSubmited
								)
							}
							errorMessage={
								formErrors
								&& formErrors[field.name]
								&& formErrors[field.name]
									.activeValidator
									.errorMessage
							}
							formData={formDataSet ? formDataSet[field.name] : ''}
							showPassword={false}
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
							handleBlur={handleBlur}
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
						<Form.Label
							className={'disclaimer-text'}
						>
							{htmlToReactParser.parse(field.defaultValue)}
						</Form.Label>
					</Form.Group>
				);
			/* istanbul ignore next */
			default:
				return null;
		}
	};

	const getContactMethod = (contactMethod) => {
		return (
			<FormControl className="col-md-12 checkbox-root mt-3">
				<FormLabel component="legend">
					{contactMethod.headline ? contactMethod.headline.text : ''}
				</FormLabel>
				<FormGroup className="d-flex flex-row mb-3">
					{contactMethod.fields ?
						contactMethod
							.fields
							.map((elem, index) => getFormFields(elem, index)) : ''}
				</FormGroup>
			</FormControl>
		);
	};
	/*
	const getSubmitButtons = (primaryButton, modal) => {
		return (
			<FormControl className="col-md-12 checkbox-root mt-3">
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
	}; */


	const getPrimaryButtons = (primaryButton, modal) => {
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
					disabled={componentState.primaryButtonDisabled}
					variant="dark"
					onClick={/* istanbul ignore next */(e) =>
						onClickSubmit(e)}>
					{primaryButton[0]
						.text.toUpperCase()}
				</Button>
				<Button
					md={6}
					type="button"
					className="mobile-button"
					variant="outline-dark"
					onClick={/* istanbul ignore next */(e) => onClickGoBack(e)}>
					{primaryButton[1]
						.text.toUpperCase()}
				</Button>
				{modal.length ? modalSelection(modal) : ''}
			</Form.Group>
		);
	};

	const modalSelection = (modal) => {
		if (modal) {
			//console.log('invalidData : ' + invalidData);
			if (invalidData !== null && Object.keys(invalidData).length > 0) {
				if (+invalidData.statusCode === 460 && modal[1].invalidCredential) {
					/* istanbul ignore next */
					return renderSubmitModal(modal[1].invalidCredential, invalidData.data.loginAttemptsRemaining, handleClose);
				} else if (+invalidData.statusCode === 419 && modal[2].accountLockedModal) {
					/* istanbul ignore next */
					return renderSubmitModal(modal[2].accountLockedModal, '', onAccountLockedModalButtonClick);
				} else if (+invalidData.statusCode === 472 && modal[3].usedNameEmail) {
					/* istanbul ignore next */
					return renderSubmitModal(modal[3].usedNameEmail, '', handleClose);
				} else {
					const error = {
						...modal[0].invalidCredential,
						paragraph: ERROR_MESSAGES[defaultLangId]
					};
					return renderSubmitModal(error, '', handleClose);
				}
			}
			/* istanbul ignore next */
			if (saveDataPersonalInfoUpdate !== null && Object.keys(saveDataPersonalInfoUpdate).length > 0) {
				if (+saveDataPersonalInfoUpdate.statusCode === 200 && modal[0].submitModal) {
					return renderSubmitModal(modal[0].submitModal, '', onModalButtonClick);
				}
			}
		}
	};

	const renderSubmitModal = (modal, resData, primaryButtonAction) => {
		let paragraph = modal.paragraph;
		if (resData) {
			/* istanbul ignore next */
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
				{/* <Prompt
					when={!componentState.isBlocking}
					message={props.handleBlockedNavigation} /> */}
				<Row className="mb-3 justify-content-center no-gutters">

					<div className="col-12 col-md-10 col-lg-8 col-xl-6">
						<Card className="personal-info-card-wrap section-style">
							<Card.Header>
								<Card.Title
									className="justify-content-center mb-0 d-flex align-items-center"
								>
									<figure>
										<img
											src={headline && headline.iconDetails ? headline.iconDetails.url : ''}
											alt={headline && headline.iconDetails ? headline.iconDetails.altText : ''}
										/>
									</figure>
									<span>
										{headline ? headline.text : ''}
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
										{
											currentPassword &&
											currentPassword.map((elem, index) => getFormFields(elem, index))
										}
										{/* {currentPassword ?
											getPasswordInput(
												currentPassword
											)
											: ''} */}
										{/* {userLoginDetails &&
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
											) : ''} */}
										{primaryButton ?
											getPrimaryButtons(
												primaryButton, modal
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

PersonalInfoUpdateForm.propTypes = {
	componentState: PropTypes.object.isRequired,
	onSubmitModalButtonClick: PropTypes.func.isRequired,
	onShowSubmitModal: PropTypes.func.isRequired,
	// handleBlockedNavigation: PropTypes.func.isRequired,
	handleChange: PropTypes.func.isRequired,
	handleBlur: PropTypes.func.isRequired,
	onClickSubmit: PropTypes.func.isRequired,
	onClickGoBack: PropTypes.func,
	onAccountLockedModalButtonClick: PropTypes.func,
	// onToggleButton: PropTypes.func.isRequired,
	invalidData: PropTypes.any,
	saveDataPersonalInfoUpdate: PropTypes.any,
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
	}),
	className: PropTypes.string
};

export default PersonalInfoUpdateForm;
