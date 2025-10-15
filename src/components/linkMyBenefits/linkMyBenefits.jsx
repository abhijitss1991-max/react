
import React from 'react';
import {
	Row, Col, Button, Form, Card, Container
} from 'react-bootstrap';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import * as types from '../../constants/inputTypes';
import './linkMyBenefits.less';
import CustomModal from '../modal/customModal';
import FormInput from '../materialUI/formInput/formInput';
import FormSelect from '../materialUI/formSelect/formSelect';
import FormDatePicker from '../materialUI/formDatePicker/formDatePicker';
import { withRouter } from 'react-router-dom';
import Storage from '../../utils/storage';
import { Prompt } from 'react-router-dom';

const LinkMyBenefitsForm = (props) => {
	const {
		className,
		config,
		content,
		componentState,
		invalidData,
		handleChange,
		handleDateChange,
		onClickSubmit,
		showSubmitModal,
		onShowSubmitModal,
		onSubmitModalButtonClick,
		handleBlur,
		disableBtn,
		handleBlockedNavigation
	} = props;

	const {
		headline,
		primaryFields,
		formHeaderText,
		programTypeSelection,
		primaryButton,
		modal
	} = content;

	let defaultLangId = Storage.getItem('defaultLangCode');
	defaultLangId = defaultLangId ? defaultLangId : 'en';

	const htmlToReactParser = new htmlToReact.Parser();

	const getFormFields = (field, index) => {
		const { formErrors, isFormSubmited, formDataSet, formDate } = componentState;
		switch(field.fieldType.toUpperCase()){
		case types.INPUT:
			if(field.dataType === 'date'){
				return (
					<Form.Group
						key={index}
						as={Col}
						className={`input-root col-md-4 col-12 primary-fields ${field.className ? field.className : ''}`}
					>
						<FormDatePicker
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
							isClearable = {true}
							formData={formDataSet ? formDataSet["dob"] : null}
							handleDateChange={/* istanbul ignore next */(e) => handleDateChange( e, 0, field)}
							handleBlur={handleBlur}						
						/>
					</Form.Group>
				);
			}else{
				return (
					<Form.Group
						key={index}
						as={Col}
						className={`input-root col-md-4 col-12 primary-fields ${field.className ? field.className : ''}`}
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
							formData={formDataSet ? formDataSet[field.name] : null}
							handleChange={/* istanbul ignore next */(e) => handleChange(e, 0, field)}
							handleBlur={handleBlur}						
						/>
					</Form.Group>
				);
			}
		case types.SELECT:
			return (
				<Form.Group
					key={index}
					as={Col}
					className={`input-root col-md-4 col-12 primary-fields ${field.className ? field.className : ''}`}
				>
					<FormSelect
						field={field}
						formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : field.defaultValue ? field.defaultValue : ''}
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
						handleChange={/* istanbul ignore next */(e) => handleChange(e, 0, field)}
						handleBlur={handleBlur}/>
				</Form.Group>
			);
		case types.PARAGRAPH:
			return (
				<Form.Group
					key={index}
					as={Col}
					md={12}
					className={`text-md-${field.textAlign} text-center p-root ${field.className ? field.className : ''}`}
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
	const getProgramFields = (field, index) => {
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		switch(field.fieldType.toUpperCase()){
		
		case types.SELECT:
			return (
				
				<Form.Group
					key={index}
					as={Col}
					className={'input-root col-md-12 col-12'}
				>
				<Form.Row>
					<Form.Group className={`input-root col-md-4 col-12 ${field.className ? field.className : ''}`}>
					<FormSelect
						field={field}
						formData={formDataSet && formDataSet.programType ? formDataSet.programType : field.defaultValue ? field.defaultValue : ''}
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
						handleChange={/* istanbul ignore next */(e) => handleChange(e, 0, field)}
						handleBlur={handleBlur}/>
				
					</Form.Group>
				</Form.Row>
				</Form.Group>
			);
		
		default:
			/* istanbul ignore next */
			return null;
		}
	};

	const getPrimaryButton = (primaryButton, modal) => {
		return (
			<Form.Group
				as={Col}
				md={12}
				className="mt-3"
			>
				<Button
					type="button"
					variant="dark"
					onMouseDown={/* istanbul ignore next */(e) =>
						onClickSubmit(primaryButton[0].href)}
					disabled={disableBtn}	>
					{primaryButton[0]
						.text.toUpperCase()}
				</Button>
				{renderModal()}
			</Form.Group>
		);
	};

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

	const renderModal = () => {
		return (
			<><CustomModal
				{...content.showAlreadyLinkedModal.modal[0]}
				show={showSubmitModal}
				onHide={onSubmitModalButtonClick}
				onModalButtonClick={onModalButtonClick} />
	
		<CustomModal
				{...content.showAlreadyLinkedModal.modal[1]}
				show={componentState.showWarningModal}
				onHide={onSubmitModalButtonClick}
				onModalButtonClick={onModalButtonClick} />
		</>)
	};

	return (
		<section className={`${config.theme ||
			'theme-background-light-grey'} py-3 py-md-5 bg-grey
			${className || ''}`}
		>
			<Container
				className="mb-5"
				id={config.id || ''}
			>
				 <Prompt
					when={!componentState.isBlocking}
					message={handleBlockedNavigation} />
				<Row className="mb-3 justify-content-center no-gutters">
					<Col md={{ span: 12 }}>
						<Card className="link-benefits-card-wrap section-style">
							<Card.Header>
								<Card.Title
									className="justify-content-center
									mb-0
									pl-md-5 d-flex align-items-center"
								>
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
											formHeaderText &&
											formHeaderText.map((elem, index) => getFormFields(elem, index))
										}
										{
											programTypeSelection && 
											programTypeSelection.map((elem, index) => getProgramFields(elem, index))
										}
										{
											primaryFields &&
											primaryFields.map((elem, index) => getFormFields(elem, index))
										}
										{primaryButton ?
											getPrimaryButton(
												primaryButton, modal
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

LinkMyBenefitsForm.propTypes = {
	componentState: PropTypes.object.isRequired,
	onSubmitModalButtonClick: PropTypes.func.isRequired,
	handleChange: PropTypes.func.isRequired,
	handleDateChange: PropTypes.func.isRequired,
	handleBlur: PropTypes.func.isRequired,
	onClickSubmit: PropTypes.func.isRequired,
	invalidData: PropTypes.any,
	viewport: PropTypes.string,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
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

export default withRouter(LinkMyBenefitsForm);
