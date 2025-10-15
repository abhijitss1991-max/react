
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inifinite Computer Solutions, Sep 2021.
 * Author: Mounika Velkur
 */
import React from 'react';
import {
	Row, Col, Button, Form, Container
} from 'react-bootstrap';
import Grid from '@material-ui/core/Grid';
import htmlToReact from 'html-to-react';
import * as types from '../../constants/inputTypes';
import './dashboardPaymentDetails.less';
import CustomModal from '../modal/customModal';
import FormInput from '../materialUI/formInput/formInput';
import FormSelect from '../materialUI/formSelect/formSelect';
import FormRadio from '../materialUI/formRadio/formRadio';
import FormDatePicker from '../materialUI/formDatePicker/formDatePicker';
import { withRouter } from 'react-router-dom';
import Storage from '../../utils/storage';
import { Prompt } from 'react-router-dom';

const PaymentDetailsForm = (props) => {
	const {
		config,
		content,
		componentState,
		handleChange,
		handleDateChange,
		onClickSubmit,
		onClickBack,
		showBackClkModal,
		onSubmitModalButtonClick,
		onBackModalCancelClick,
		onBackModalOKClick,
		handleBlur,
		isNextClicked,
		handleBlockedNavigation
	} = props;

	const {
		primaryFields,
		formHeaderText,
		paymentDetailsButtons,
		reviewButtons
	} = content;

	let defaultLangId = Storage.getItem('defaultLangCode');
	defaultLangId = defaultLangId ? defaultLangId : 'en';

	const htmlToReactParser = new htmlToReact.Parser();

	const getFormFields = (field, index) => {
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		switch (field.fieldType.toUpperCase()) {
			case types.INPUT:
				if (field.dataType === 'date') {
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
								isClearable = {true}
								disabled={
									formErrors
									&& formErrors[field.name].disabled
								}
								errorMessage={
									formErrors
									&& formErrors[field.name]
										.activeValidator
										.errorMessage
								}
								format={field.format}
								pickerShowTypeExists={true}
								pickerShowType = {field.pickerShowType}
								formData={formDataSet ? formDataSet[field.name] : null}
								handleDateChange={/* istanbul ignore next */(e) => handleDateChange(e, field)}
								handleBlur={handleBlur}
							/>
						</Form.Group>
					);
				} else {
					return (
						<Form.Group
							key={index}
							as={Col}
							className={`input-root col-md-4 col-12 primary-fields ${field.className ? field.className : ''} ${field.skipCol ? field.skipCol : ''}`}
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
								disabled={
									formErrors
									&& formErrors[field.name].disabled
								}
								errorMessage={
									formErrors
									&& formErrors[field.name]
										.activeValidator
										.errorMessage
								}
								handleChange={/* istanbul ignore next */(e) => handleChange(e, field)}
								handleBlur={(e) => handleBlur(e, field)}
								formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : field.defaultValue ? field.defaultValue : ''}
								tooltipRequired ={field.tooltipRequired}
							/>
						</Form.Group>
					);
				}
			
			case types.SELECT:
				return (
					<Form.Group
						key={index}
						as={Col}
						className={`input-root col-md-4 col-12 primary-fields ${field.className ? field.className : ''} ${field.skipCol ? field.skipCol : ''}`}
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
							handleChange={/* istanbul ignore next */(e) => handleChange(e, field)}
							handleBlur={handleBlur} />
					</Form.Group>
				);
			case types.SECTION_HEADER:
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
			case types.RADIO:
				return (
					<Form.Group key={index} as={Col} className={'col-md-4 col-12 radio-root'}>
						<FormRadio
							field={field}
							fieldError={false}
							isFormSubmited={false}
							formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : field.defaultValue ? field.defaultValue : ''}
							handleChange={handleChange}
						/>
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
					{ !isNextClicked ? <Form.Label>
						{htmlToReactParser.parse(field.defaultValue)}
					</Form.Label>: field.isMandatoryLabel ? null :  <Form.Label>
						{htmlToReactParser.parse(field.defaultValue)}
					</Form.Label>}
				</Form.Group>
			);
			default:
				/* istanbul ignore next */
				return null;
		}
	};
	const getFormSelection = (field, index) =>{
		const { formErrors, isFormSubmited, formDataSet } = componentState;
		switch (field.fieldType.toUpperCase()) {
			case types.INPUT:
		
				return (<React.Fragment>
					{field.dollarSymbolRequired ?
					<Grid container alignItems="flex-end" style={{ marginLeft: "3%" }}>
						<Grid item className="dollarAlignment">
							$
						  </Grid>
						<Grid item className="amount-line">
						<Form.Group
						key={index}
						as={Col}
						className={`${field.className ? field.className : ''}`}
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
							disabled={
								formErrors
								&& formErrors[field.name].disabled
							}
							handleChange={/* istanbul ignore next */(e) => handleChange(e, field)}
							handleBlur={handleBlur}
							formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : field.defaultValue ? field.defaultValue : ''}
						/>
					</Form.Group>
					</Grid>
					</Grid> :
					<Form.Group
						key={index}
						as={Col}
						className={`${field.className ? field.className : ''}`}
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
								disabled={
									formErrors
									&& formErrors[field.name].disabled
								}
								errorMessage={
									formErrors
									&& formErrors[field.name]
										.activeValidator
										.errorMessage
								}
								handleChange={/* istanbul ignore next */(e) => handleChange(e, field)}
								handleBlur={handleBlur}
								formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : field.defaultValue ? field.defaultValue : ''}
							/>
						</Form.Group>
					}</React.Fragment>
					);
				
		case types.PARAGRAPH:
		return (
			<Form.Group
				key={index}
				as={Col}
				md={field.colMd? 3:9}
				className={`text-md-${field.textAlign} text-center p-root  ${field.className ? field.className : ''}`}
			>
				<Form.Label>
					{htmlToReactParser.parse(field.fieldHeader)}
					{htmlToReactParser.parse(field.defaultValue)}
				</Form.Label>
			</Form.Group>
		);
		case types.RADIO:
				return (
					<Form.Group key={index} as={Col} className={'radio-root'}>
						<FormRadio
							field={field}
							fieldError={false}
							isFormSubmited={false}
							formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : field.defaultValue ? field.defaultValue : ''}
							handleChange={handleChange}
						/>
					</Form.Group>
				);
			default:
				/* istanbul ignore next */
				return null;
		}
	}
	const renderValue = (field, value) => {
		if(field.name === "securityCode"){
			let maskValue = "";
			for(let i=0;i<value.length;i++){
				maskValue=maskValue + "X";
			}
			return maskValue
		}
		else if(field.name === "premiumAmt"){
			value = "$ "+value
		}
		else if(field.name === "paymentType" || field.name === "state"){
			field.options && field.options.forEach(item => {
				if(item.value === value) 
					value = item.title 
			})
		}
		else if(field.name === "expDate"){
			let currValue  = new Date(value);
			let month = currValue.getMonth() > 8 ? (currValue.getMonth() + 1) : ('0' + (currValue.getMonth() + 1))
			value = month + '/' + currValue.getFullYear();

		}
		return value
	}
	const getFormReview = (field, index) => {
		const { formDataSet } = componentState;
		switch (field.fieldType.toUpperCase()) {
			case types.SECTION_HEADER:
				return (
					<Form.Group
						key={index}
						as={Col}
						md={12}
						className={`text-md-${field.textAlign} text-center p-root ${field.className ? field.className : ''}`}
					>
						<Form.Label>
							{htmlToReactParser.parse(field.fieldLabel)}
						</Form.Label>						
					</Form.Group>
				);
				case types.PARAGRAPH:
		return (
			<Form.Group
				key={index}
				as={Col}
				md={field.colMd? 3:9}
				className={`text-md-${field.textAlign} text-center p-root ${field.className ? field.className : ''}`}
			>
				<Form.Label>
					{htmlToReactParser.parse(field.fieldHeader)}
					{htmlToReactParser.parse(field.fieldLabel)}
				</Form.Label>
			</Form.Group>
		);
			default:
				return (
						<Form.Group
						key={index}
						as={Col}
						className={`col-md-6 col-12 review-2 ${field.skipCol ? field.skipCol : ''} ${field.className === 'reviewPayment' ? field.className + ' col-lg-5': field.className + ' col-lg-4'}`}
						>
							<div class="row review-1">
								<div class={ "col-6"}>
									{htmlToReactParser.parse(field.fieldLabel)} 
								</div>
								<div class={(field.className == "reviewPremium" || field.className == "reviewPayment") ?  "col-6 top-val review-data" : "col-6" }>
									{formDataSet && formDataSet[field.name] ? renderValue(field, formDataSet[field.name]) : field.defaultValue ? field.defaultValue : ''}
								</div>
							</div>
						</Form.Group>
				)
			
		}
	}
	const getPrimaryButton = (primaryButton) => {
		return (
			<Button
				type="button"
				variant="dark"
				className={primaryButton[0].className ? primaryButton[0].className : null}
				onClick={/* istanbul ignore next */(e) =>
					onClickSubmit(primaryButton[0].href,primaryButton[0].name)}
			>
				{primaryButton[0]
					.text.toUpperCase()}
			</Button>

		);
	};

	
	const getSecondaryButton = (secondaryButton) => {		
		return (
			<><Button variant="outline-dark"
				type="button"
				className={"secondary-button " + secondaryButton[0].className ? secondaryButton[0].className : null} 
				onClick={() =>
					onClickBack(secondaryButton[0].name)}>
				{secondaryButton[0].text.toUpperCase()}
			</Button>
				{secondaryButton[1] ? renderModal(content.showModalCancelPayment.modal[0]) :renderModal(content.showModalBackFromPayment.modal[0])}
				{secondaryButton[1] ?
				<><Button variant="outline-dark"
				type="button"
				className={"secondary-button " + secondaryButton[1].className ? secondaryButton[1].className : null} 
				onClick={() =>
					onClickBack(secondaryButton[1].name)}>
				{secondaryButton[1].text.toUpperCase()}
			</Button>
			</>
				:null}
					
			</>
		);
	};

	const onModalButtonClick = () => {
		if(componentState.showWarningModal){
			onSubmitModalButtonClick('warningModal');
		}else{
			onBackModalOKClick();
		}
	};

	const renderModal = (modal) => {
		return (
			<CustomModal
				{...modal}
				show={showBackClkModal || componentState.showWarningModal}
				onHide={onBackModalCancelClick}
				onModalButtonClick={onModalButtonClick} 
				/>				
		);
	};

	return (
		<><Prompt
		when={!componentState.isBlocking}
		message={handleBlockedNavigation} />
		<section className={'container-fluid'}>
			<div className="col-12 m-b-5"
				
				id={config.id || ''}
			>
				<Row className="mb-3 justify-content-center no-gutters">
					<Col md={{ span: 12 }}>

						<Form
							className=""
							/* onSubmit={(e) =>
								onClickSubmit(e)} */
							noValidate
						>
							<Form.Row>
								{
									!isNextClicked ?
										<>{
											formHeaderText &&
											formHeaderText.map((elem, index) => getFormFields(elem, index))
										}
											{
											<div className="row">
											<div className="col-md-6 col-lg-4 col-12 payments">
											{primaryFields && primaryFields.formSelectionAmountFields &&
													primaryFields.formSelectionAmountFields.map((elem, index) => getFormSelection(elem, index))}
													</div>
													<div className="col-md-6 col-lg-5 col-12 cards">
													{primaryFields && primaryFields.formSelectionCardFields &&
													primaryFields.formSelectionCardFields.map((elem, index) => getFormSelection(elem, index))}
													</div>
													<div className="col-md-6 col-lg-3 col-12 mailing">
													{primaryFields && primaryFields.formSelectionMailFields &&
													primaryFields.formSelectionMailFields.map((elem, index) => getFormSelection(elem, index))}
													</div>
											</div>
											}
											
											{componentState.formDataSet && componentState.formDataSet.paymentType === "Card" ?
												primaryFields && primaryFields.creditcardInfo &&
												primaryFields.creditcardInfo.map((elem, index) => getFormFields(elem, index))
												: primaryFields && primaryFields.bankTransfer &&
												primaryFields.bankTransfer.map((elem, index) => getFormFields(elem, index))
											}
											{
												primaryFields && primaryFields.billingInfo &&
												primaryFields.billingInfo.map((elem, index) => getFormFields(elem, index))
											}</> :
										<>
											{
											formHeaderText &&
											formHeaderText.map((elem, index) => getFormFields(elem, index))
											}
											{
											<div className="row">
												{primaryFields && primaryFields.reviewSelectionFields &&
													primaryFields.reviewSelectionFields.map((elem, index) => getFormReview(elem, index))}
												
												{primaryFields && primaryFields.reviewSelectionPaymentFields &&
													primaryFields.reviewSelectionPaymentFields.map((elem, index) => getFormReview(elem, index))}

												<div className="col-md-6 col-lg-3 col-12">{primaryFields && primaryFields.reviewSelectionMailFields &&
													primaryFields.reviewSelectionMailFields.map((elem, index) => getFormReview(elem, index))}
												</div>
											</div>
											}
			
											{componentState.formDataSet && componentState.formDataSet.paymentType === "Card" ?
												primaryFields && primaryFields.reviewCardFields &&
												primaryFields.reviewCardFields.map((elem, index) => getFormReview(elem, index))
												: primaryFields && primaryFields.reviewBankAccFields &&
												primaryFields.reviewBankAccFields.map((elem, index) => getFormReview(elem, index))
											}
											{
												primaryFields && primaryFields.reviewBillingInfo &&
												primaryFields.reviewBillingInfo.map((elem, index) => getFormReview(elem, index))
											}</>
								}

								{
									!isNextClicked ?
									<Form.Group
									as={Col}
									md={12}
									className="mt-3 btn-align"
								>
									{paymentDetailsButtons.secondaryButton ?
										getSecondaryButton(
											paymentDetailsButtons.secondaryButton
										) : ''}
									{paymentDetailsButtons.primaryButton ?
										getPrimaryButton(
											paymentDetailsButtons.primaryButton
										) : ''}
								</Form.Group>:
								<Form.Group
									as={Col}
									md={12}
									className="mt-3 btn-align"
								>
									{reviewButtons.secondaryButton ?
										getSecondaryButton(
											reviewButtons.secondaryButton
										) : ''}
									{reviewButtons.primaryButton ?
										getPrimaryButton(
											reviewButtons.primaryButton
										) : ''}
								</Form.Group>

								}
								</Form.Row>
						</Form>

					</Col>
				</Row>
			</div>
		</section>
	</>
	);
};



export default withRouter(PaymentDetailsForm);
