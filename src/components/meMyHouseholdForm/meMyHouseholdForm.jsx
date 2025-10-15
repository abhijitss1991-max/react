/* Copyright (C) Conduent Inc. - All Rights Reserved
* Unauthorized copying of this file, via any medium is strictly prohibited
* Proprietary and confidential
* Written by Inadev Corporation, September 2019.
*/

/**
 * This component is used to render Me and My Household application form after a
 * user has logged in.
 */

import 'date-fns';
import React from 'react';
import PropTypes from 'prop-types';
import DateFnsUtils from '@date-io/date-fns';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import FormControl from '@material-ui/core/FormControl';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import Select from '@material-ui/core/Select';
import MenuItem from '@material-ui/core/MenuItem';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import { FormHelperText } from '@material-ui/core';
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormLabel from '@material-ui/core/FormLabel';
import Checkbox from '@material-ui/core/Checkbox';
import ListItemText from '@material-ui/core/ListItemText';
import ReactCollapsingTable from 'react-collapsing-table';

import { SectionHeader } from '../sectionHeader/sectionHeader';
import { AddMoreInputFields } from '../addMoreInputFields/addMoreInputFields';
import { Disclaimer } from '../disclaimer/disclaimer';
import { Legal } from '../legalField/legalField';
import { SectionDivider } from '../sectionDivider/sectionDivider';
import CustomModal from '../modal/customModal';
import InlineTooltip from '../inlineTooltip/inlineTooltip';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import Storage from '../../utils/storage';
import CONFIG from '../../config/index';

import * as fieldTypes from '../../constants/fieldTypes';

import './meMyHouseholdForm.less';

export const MeMyHouseholdForm = (props) => {
	let sectionName = '';
/*
	const shouldAddOnBlurEvent = (field) => {
		return (
			['MAILINGZIPCODE', 'HOMEZIPCODE', 'SPONSORZIPCODE', 'AGENTHOMEZIPCODE', 'APPLICATIONCOUNCILORZIPCODE', 'AUTHORIZEDREPRESENTATIVEZIPCODE', 'HOUSEHOLDMEMBERSPONSORZIPCODE', 'MEMBERHOUSEHOLDZIPCODE'].find(item => {
				return field.name.toUpperCase() === item;
			})
		);
	}; */

	const onModalButtonClick = (currentHouseholdMembersPageIndex) => {
		props.onModalButtonClick(currentHouseholdMembersPageIndex);
	};

	const renderAddressSuggestionsModal = () => {
		return (
			<CustomModal
			{...props.addressSuggestionsModal} form={() => { return getAddressRadioGroup(props.addressDataForRadio); }} show={props.meMyHouseholdFormData.showAddressSuggestionsModal} onHide={props.closeAllModals}
			onModalButtonClick={() => onModalButtonClick(props.currentHouseholdMembersPageIndex)}
				removeModalButtonFocus={true} />
		);
	};

	const renderExpediteSnapSuccessfulModal = () => {
		return (
			<CustomModal {...props.expediteSnapSuccessfulModal} show={props.showExpediteSnapSuccessfulModal} onHide={props.closeAllModals}
			onModalButtonClick={() => props.expediteSnapSuccessfulModalOkButtonClick()} secondaryButton={null}
			/>
		);
	};

	const renderExpediteSnapFailureModal = () => {
		return (
			<CustomModal {...props.expediteSnapFailureModal} show={props.showExpediteSnapFailureModal} onHide={props.closeAllModals} primaryButton={null} secondaryButton={null}
			/>
		);
	};
	const renderExpediteSnapDisclaimerModal = () => {
		return (
			<CustomModal
				{...props.expediteSnapDisclaimerModal}
				show={props.showExpediteSnapDisclaimerModal}
				onHide={props.closeAllModals}
				onModalButtonClick={/* istanbul ignore next */() => props.expediteSnapDisclaimerModalClick()}
				secondaryButton={null}
			/>
		);
	};

	const renderApplicationDataSavedSuccessfulModal = () => {
		return (
			<CustomModal {...props.applicationDataSavedSuccessfulModal} show={props.meMyHouseholdFormData.showApplicationDataSavedSuccessfulModal} onHide={props.closeAllModals} onModalButtonClick={() => props.closeAllModals()} secondaryButton={null} />
		);
	};

	const renderApplicationDataSavedFailureModal = () => {
		return (
			<CustomModal {...props.applicationDataSavedFailureModal} show={props.meMyHouseholdFormData.showApplicationDataSavedFailureModal} onHide={props.closeAllModals} onModalButtonClick={() => props.closeAllModals()} secondaryButton={null} />
		);
	};

	const getAddressRadioGroup = (addressDataForRadio) => {
		return (
			<Form.Group
				className='addressRadio'>
				<FormControl
					className='col-md-12'
				>
					<RadioGroup
						aria-label='radio-addressRadio'
						name='radio-addressRadio'
						className='radio-addressRadio mb-0'
						value={props.userSelectedAddress}
						onChange={props.handleSelectedAddress}
					>
						{
							/* istanbul ignore next */
							addressDataForRadio.options.map((option, key) => (
							<FormControlLabel
								key={`radio-addressRadio-${key}`}
								value={option.value}
								control={<Radio color="primary" />}
								label={option.title}
							/>
						))}
					</RadioGroup>
				</FormControl>
			</Form.Group >);
	};

	// Modified for add more section
	const getInputField = (field, columns, sectionGroup = '', index = 0) => {
		const excludeFields = ['snapESignature', 'snapLocation'];
		const fieldError = props.fieldErrors && /* istanbul ignore next */props.fieldErrors[field.name] ?
			(excludeFields.includes(field.name) ? !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isSubmitFormSubmited)
				: !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isFormSubmited))
			: false;
		const errorMessage = props.fieldErrors && /* istanbul ignore next */props.fieldErrors[field.name] && props.fieldErrors[field.name].activeValidator ? props.fieldErrors[field.name].activeValidator.errorMessage : '';
		return (<Form.Group
			key={`input-field-${field.id}`}
			className={`input input-root ${((field.name.toUpperCase() === 'SSN' && /* istanbul ignore next */ props.meMyHouseholdFormData.showSSNField) || (field.name.toUpperCase() === 'NAMEONSOCIALSECURITYCARD' && props.meMyHouseholdFormData.showSSNField && props.meMyHouseholdFormData.showNameOnApplicationMatchNameOnSocialSecurityCard) || (field.name.toUpperCase() === 'NAMEONDOCUMENT' && props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'ALIENNUMBER' && props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'SPONSORCOMPANYNAME' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORPHONENUMBER' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORADDRESSLINE1' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORADDRESSLINE2' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORCITY' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORZIPCODE' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORCOUNTY' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSSN' && props.meMyHouseholdFormData.showHouseholdMemberSSNField) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONSOCIALSECURITYCARD' && props.meMyHouseholdFormData.showHouseholdMemberSSNField && props.meMyHouseholdFormData.showHouseholdMemberNameOnApplicationMatchNameOnSocialSecurityCard) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONDOCUMENT' && props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERALIENNUMBER' && props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORCOMPANYNAME' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORPHONENUMBER' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORADDRESSLINE1' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORADDRESSLINE2' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORCITY' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORZIPCODE' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORCOUNTY' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields)) ? 'showfield' : ((field.name.toUpperCase() === 'SSN' && !props.meMyHouseholdFormData.showSSNField) || (field.name.toUpperCase() === 'NAMEONSOCIALSECURITYCARD' && (!props.meMyHouseholdFormData.showSSNField || !props.meMyHouseholdFormData.showNameOnApplicationMatchNameOnSocialSecurityCard)) || (field.name.toUpperCase() === 'NAMEONDOCUMENT' && !props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'ALIENNUMBER' && !props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'SPONSORCOMPANYNAME' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORPHONENUMBER' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORADDRESSLINE1' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORADDRESSLINE2' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORCITY' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORZIPCODE' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'SPONSORCOUNTY' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSSN' && !props.meMyHouseholdFormData.showHouseholdMemberSSNField) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONSOCIALSECURITYCARD' && (!props.meMyHouseholdFormData.showHouseholdMemberSSNField || !props.meMyHouseholdFormData.showHouseholdMemberNameOnApplicationMatchNameOnSocialSecurityCard)) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONDOCUMENT' && !props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERALIENNUMBER' && !props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORCOMPANYNAME' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORPHONENUMBER' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORADDRESSLINE1' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORADDRESSLINE2' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORCITY' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORZIPCODE' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORCOUNTY' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields)) ? 'hideField' : ''}`}>

			{field.fieldLabel && /* istanbul ignore next */<h4 className='input-headline'>
				{props.htmlToReactParser.parse(field.fieldLabel)}
			</h4>
			}
			<div className="d-flex flex-row align-items-center">
				<FormControl
					className={columns.toString() === '1' ? 'col-md-6' : 'col-md-11'}
					fullWidth
					required={field.isRequired ? true : false}
					error={fieldError}
				>
					<InputLabel htmlFor={field.name}>{field.placeHolder}</InputLabel>
					<Input
						autoComplete="off"
						name={field.name}
						type={field.dataType}
						id={field.name}
						value={(sectionGroup) ? /* istanbul ignore next */props.meMyHouseholdFormData[sectionGroup][index][field.name] : props.meMyHouseholdFormData[field.name]}
						disabled={props.disableAddressFields(field)}
						onChange={/* istanbul ignore next */(e) => props.handleChangeInputValues(e, sectionGroup, index, field)}
						onBlur={/* istanbul ignore next */(e) => props.handleBlurInputValues(e, sectionGroup, index, field)}
					/>

					{

						fieldError ?
						/* istanbul ignore next */
						(
							<FormHelperText className="d-flex justify-content-between">
								<span>
									{errorMessage}
								</span>
								<span>
									<img src="/src/resources/images/error_icon.png" alt={''} />
								</span>
							</FormHelperText>
						)
							: ''
					}
				</FormControl>
				{field.tooltip && field.tooltip.text ? <InlineTooltip
					text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
					tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
					trigger='hover'
					placement='bottom' /> : ''}
			</div>
		</Form.Group>);
	};

	const getLabelField = (field, columns) => {
		return (<Form.Group
			key={`input-field-${field.id}`}
			className={`field.fieldType ${columns.toString() === '1' ? 'col-md-6' : 'col-md-11'}`}>
			<FormControl className='col-md-12'>
				<h4 className='input-headline'>
					{props.htmlToReactParser.parse(field.fieldLabel)}
				</h4>
			</FormControl>
		</Form.Group>);
	};

	const getESignatureField = (field, columns) => {
		const excludeFields = ['snapESignature', 'snapLocation'];
		const fieldError = props.fieldErrors && /* istanbul ignore next */props.fieldErrors[field.name] ?
			(excludeFields.includes(field.name) ? !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isSubmitFormSubmited)
				: !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isFormSubmited))
			: false;
		const errorMessage = props.fieldErrors && /* istanbul ignore next */props.fieldErrors[field.name] && props.fieldErrors[field.name].activeValidator ? props.fieldErrors[field.name].activeValidator.errorMessage : '';
		return (
			<Form.Group
				key={`eSignature-field-${field.id}`}
				className={'eSignature input-root'}
			>
				{field.tooltip && field.tooltip.text && /* istanbul ignore next */
					<h4 className='eSignature-headline'>
						{props.htmlToReactParser.parse(field.fieldLabel)}
						{field.tooltip && field.tooltip.text ? <InlineTooltip
							text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
							tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
							trigger='hover'
							placement='bottom' /> : ''}
					</h4>
				}
				<FormControl
					className={columns.toString() === '1' ?/* istanbul ignore next */ 'col-md-6' : 'col-md-11'}
					fullWidth
					required={field.isRequired ?/* istanbul ignore next */ true : false}
					error={fieldError}
				>
					<InputLabel htmlFor={field.name}>{field.placeHolder}</InputLabel>
					<Input
						autoComplete="off"
						name={field.name}
						type={field.dataType}
						id={field.name}
						value={props.meMyHouseholdFormData[field.name]}
						onChange={/* istanbul ignore next */(e) => props.handleChangeInputValues(e, '', 0, field)}
						onBlur={/* istanbul ignore next */(e) => props.handleBlurInputValues(e, '', 0, field)}
					/>
					{
						fieldError ? /* istanbul ignore next */(
							<FormHelperText className="d-flex justify-content-between">
								<span>
									{errorMessage}
								</span>
								<span>
									<img src="/src/resources/images/error_icon.png" alt={''} />
								</span>
							</FormHelperText>
						)
							: ''
					}
				</FormControl>
				{field.tooltip && field.tooltip.text ? /* istanbul ignore next */<InlineTooltip
					text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
					tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
					trigger='hover'
					placement='bottom' /> : ''}
			</Form.Group>
		);
	};

	// Modified for table section
	const getCheckboxField = (field, sectionGroup = '', row = {}) => {
		const excludeSubmitFields = ['snapAgreeTermsAndConditions'];
		const excludeValidationFieldArr = ['healthcareInd', 'snapInd', 'tanfInd'];
		const fieldError = !excludeValidationFieldArr.includes(field.name) ? /* istanbul ignore next */ (
			props.fieldErrors && props.fieldErrors[field.name] ?
				(excludeSubmitFields.includes(field.name) ? !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isSubmitFormSubmited)
					: !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isFormSubmited))
				: false
		) : false;
		/* istanbul ignore next */
		const errorMessage = !excludeValidationFieldArr.includes(field.name) ? (props.fieldErrors && props.fieldErrors[field.name] && props.fieldErrors[field.name].activeValidator ? props.fieldErrors[field.name].activeValidator.errorMessage : '') : '';
		return (<Form.Group
			key={`checkbox-field-${field.id}`}
			className='checkbox'>
			<FormControl
				className='col-md-12'
				required={field.isRequired ? true : false}
				error={fieldError}
			>
				{sectionGroup === '' && field.fieldLabel &&
					<h4 className='checkbox-headline'>
						{props.htmlToReactParser.parse(field.fieldLabel)}{field.isRequired && field.fieldLabel ? <span className='MuiFormLabel-asterisk MuiInputLabel-asterisk'>*</span> : ''}
						{field.tooltip && field.tooltip.text ? <InlineTooltip
							text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
							tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
							trigger='hover'
							placement='bottom' /> : ''}
					</h4>
				}
				<div className='d-flex flex-row'>
					{field.options.map((option, key) => {
						return (
							<FormControlLabel key={key}
								control={<Checkbox name={field.name} checked={(sectionGroup !== '') ? (props.meMyHouseholdFormData[sectionGroup] && props.meMyHouseholdFormData[sectionGroup][row.id] && props.meMyHouseholdFormData[sectionGroup][row.id][field.name] && props.meMyHouseholdFormData[sectionGroup][row.id][field.name] === option.value) : props.meMyHouseholdFormData[field.name][option.value]}
									id={`${field.name}-${key}-${row.id}`}
									onChange={/* istanbul ignore next */(e) => {
										const id = e.target.id;
										(sectionGroup !== '') ? props.handleChangeTableCheckbox(field.name, sectionGroup, row).then(() => {
											document.getElementById(id).focus();
										}) : props.handleChangeModesOfContact(field.name, option.value);
									}}
									onBlur={/* istanbul ignore next */() => (sectionGroup !== '') ? '' : props.handleBlurModesOfContact(field.name, option.value)} value={option.value} color="primary" />}
								label={props.htmlToReactParser.parse(option.title)}
							/>
						);
					})
					}
				</div>
				{
					fieldError ? (
						<FormHelperText className="d-flex justify-content-between">
							<span>
								{errorMessage}
							</span>
							<span>
								<img src="/src/resources/images/error_icon.png" alt={''} />
							</span>
						</FormHelperText>
					)
						: ''
				}
			</FormControl>
		</Form.Group>);
	};

	// Updated for add more section
	const getDateField = (field, columns, sectionGroup = '', index = 0) => {
		if (field.name === 'dateApplicationCreated') {
			field.minValue = 1;
			field.maxValue = 90;
		}
		const fieldError = props.fieldErrors && props.fieldErrors[field.name] ? !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isFormSubmited) : false;
		const errorMessage = props.fieldErrors && props.fieldErrors[field.name] && props.fieldErrors[field.name].activeValidator ? props.fieldErrors[field.name].activeValidator.errorMessage : '';
		return (
			<Form.Group
				key={`date-field-${field.id}`}
				className={`date ${((field.name.toUpperCase() === 'DATEOFENTRY' && props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'DATEOFRESIDENCY' && props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERDATEOFENTRY' && props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERDATEOFRESIDENCY' && props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields)) ? 'showfield' : ((field.name.toUpperCase() === 'DATEOFENTRY' && !props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'DATEOFRESIDENCY' && !props.meMyHouseholdFormData.showImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERDATEOFENTRY' && !props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERDATEOFRESIDENCY' && !props.meMyHouseholdFormData.showHouseholdMemberImmigrationDocumentationFields)) ? 'hideField' : ''}`}>
				<FormControl className='col-md-12'
					required={field.isRequired ? true : false}
					error={fieldError}>
					<h4 className='date-headline'>
						{props.htmlToReactParser.parse(field.fieldLabel)}{field.isRequired ? <span className='MuiFormLabel-asterisk MuiInputLabel-asterisk'>*</span> : ''}
						{field.tooltip && field.tooltip.text ? <InlineTooltip
							text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
							tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
							trigger='hover'
							placement='bottom' /> : ''}
					</h4>
					<label className='d-none' htmlFor={field.name}>{field.name}</label>
					<MuiPickersUtilsProvider utils={DateFnsUtils}>
						<KeyboardDatePicker
							className={columns.toString() === '1' ? 'col-md-6' : 'col-md-11'}
							format={field.placeHolder}
							placeholder={field.placeHolder}
							required={field.isrequired ? true : false}
							margin="normal"
							id={field.name}
							disabled={field.name.toUpperCase() === 'MEMBERHOUSEHOLDFOSTERCARELEFTDATE' && (props.meMyHouseholdFormData.memberHouseholdFosterCareDetails[index].memberHouseholdMemberStillInFosterCare.toUpperCase() === 'YES' || props.meMyHouseholdFormData.memberHouseholdFosterCareDetails[index].memberHouseholdMemberStillInFosterCare.toUpperCase() === '')}
							maxDate={field.maxValue ? new Date(new Date(new Date((new Date()).getFullYear(), (new Date()).getMonth(), 1)).setDate(((new Date((new Date()).getFullYear(), (new Date()).getMonth(), 1)).getDate()) + field.maxValue)) : field.name.toUpperCase() === 'MEMBERHOUSEHOLDFOSTERCARELEFTDATE' && props.meMyHouseholdFormData.memberHouseholdFosterCareDetails[index].memberHouseholdFosterCareEnteredDate ? new Date(CONFIG.calendarMaxDate) : field.name.toUpperCase() === 'MEMBERHOUSEHOLDPREGNANTDUEDATE' ? new Date(CONFIG.pregnantMaxDueDate) : new Date()}
							minDate={field.minValue ? new Date((new Date()).getFullYear(), (new Date()).getMonth(), field.minValue) : field.name.toUpperCase() === 'MEMBERHOUSEHOLDFOSTERCARELEFTDATE' && props.meMyHouseholdFormData.memberHouseholdFosterCareDetails[index].memberHouseholdFosterCareEnteredDate ? new Date(new Date(props.meMyHouseholdFormData.memberHouseholdFosterCareDetails[index].memberHouseholdFosterCareEnteredDate).getTime() + (3600 * 24 * 1000)) : new Date(CONFIG.calendarMinDate)}
							value={(sectionGroup !== '') ? (props.meMyHouseholdFormData[sectionGroup][index][field.name] || null) : (props.meMyHouseholdFormData[field.name] || null)}
							onChange={/* istanbul ignore next */ (e) => props.handleChangeDates(e, field.name, sectionGroup, index)}
							onBlur={/* istanbul ignore next */ (e) => props.handleBlurDates(e, field.name, sectionGroup, index)}
							KeyboardButtonProps={{
								'aria-label': 'change date'
							}}
							invalidDateMessage=""
							maxDateMessage=""
							minDateMessage=""
							InputProps={{ readOnly: true }}
						/>
					</MuiPickersUtilsProvider>
					{
						fieldError ? (
							<FormHelperText className="d-flex justify-content-between">
								<span>
									{errorMessage}
								</span>
								<span>
									<img src="/src/resources/images/error_icon.png" alt={''} />
								</span>
							</FormHelperText>
						)
							: ''
					}
				</FormControl>
			</Form.Group >);
	};

	const getRadioField = (field, sectionGroup = '', index = 0) => {
	/* istanbul ignore next */
		if (props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou === '1') {
			if (field.name === 'memberHouseholdHasParentalControl' || field.name === 'memberHouseholdLiveOutsideHome' ||
				field.name === 'memberHouseholdParentLivingOutside' ||
				field.name === 'memberHouseholdFosterCare' ||
				field.name === 'memberHouseholdFosterCare' ||
				field.name === 'memberHouseholdPrepareMealTogether' ||
				field.name === 'memberHouseholdAmericanIndianAlaskanNative') {
				return;
			}
		}
	/* istanbul ignore next */
		if (field.name === 'memberHouseholdRequireWaiverIsPregnant' && !props.meMyHouseholdFormData.memberHouseholdPregnantList.filter((option) => option.gender.toUpperCase() === 'FEMALE' && props.getValidAge(option)).length) return null;

		const fieldError = props.fieldErrors && props.fieldErrors[field.name] ? !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isFormSubmited) : false;
		const errorMessage = props.fieldErrors && props.fieldErrors[field.name] && props.fieldErrors[field.name].activeValidator ? props.fieldErrors[field.name].activeValidator.errorMessage : '';
		return (
			<Form.Group
				key={`radio-field-${field.id}`}
				className={`radio ${((field.name.toUpperCase() === 'NAMEONAPPLICATIONMATCHNAMEONSOCIALSECURITYCARD' && props.meMyHouseholdFormData.showSSNField) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONAPPLICATIONMATCHNAMEONSOCIALSECURITYCARD' && props.meMyHouseholdFormData.showHouseholdMemberSSNField) || ((field.name.toUpperCase() === 'NAMEONAPPLICATIONMATCHNAMEONIMMIGRATIONDOCUMENT' || field.name.toUpperCase() === 'SPONSORFORYOURIMMIGRATION' || field.name.toUpperCase() === 'CONTINUOUSRESIDENTINUS' || field.name.toUpperCase() === 'CURRENTIMMIGRATIONSTATUSFORATLEAST5YEARS' || field.name.toUpperCase() === 'HONORABLYDISCHARGEDVETERANORACTIVEDUTYMEMBEROFTHEMILITARY' || field.name.toUpperCase() === 'CUBANORHAITIANENTRANT' || field.name.toUpperCase() === 'VICTIMOFHUMANTRAFFICKING' || field.name.toUpperCase() === 'VIOLENCEAGAINSTWOMENACT') && props.meMyHouseholdFormData.showEligibleImmigrationStatus) || ((field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONAPPLICATIONMATCHNAMEONIMMIGRATIONDOCUMENT' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORFORYOURIMMIGRATION' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERCONTINUOUSRESIDENTINUS' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERCURRENTIMMIGRATIONSTATUSFORATLEAST5YEARS' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERHONORABLYDISCHARGEDVETERANORACTIVEDUTYMEMBEROFTHEMILITARY' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERCUBANORHAITIANENTRANT' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERVICTIMOFHUMANTRAFFICKING' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERVIOLENCEAGAINSTWOMENACT') && props.meMyHouseholdFormData.showHouseholdMemberEligibleImmigrationStatus)) ? 'showfield' : ((field.name.toUpperCase() === 'NAMEONAPPLICATIONMATCHNAMEONSOCIALSECURITYCARD' && !props.meMyHouseholdFormData.showSSNField) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONAPPLICATIONMATCHNAMEONSOCIALSECURITYCARD' && !props.meMyHouseholdFormData.showHouseholdMemberSSNField) || ((field.name.toUpperCase() === 'NAMEONAPPLICATIONMATCHNAMEONIMMIGRATIONDOCUMENT' || field.name.toUpperCase() === 'SPONSORFORYOURIMMIGRATION' || field.name.toUpperCase() === 'CONTINUOUSRESIDENTINUS' || field.name.toUpperCase() === 'CURRENTIMMIGRATIONSTATUSFORATLEAST5YEARS' || field.name.toUpperCase() === 'HONORABLYDISCHARGEDVETERANORACTIVEDUTYMEMBEROFTHEMILITARY' || field.name.toUpperCase() === 'CUBANORHAITIANENTRANT' || field.name.toUpperCase() === 'VICTIMOFHUMANTRAFFICKING' || field.name.toUpperCase() === 'VIOLENCEAGAINSTWOMENACT') && !props.meMyHouseholdFormData.showEligibleImmigrationStatus) || ((field.name.toUpperCase() === 'HOUSEHOLDMEMBERNAMEONAPPLICATIONMATCHNAMEONIMMIGRATIONDOCUMENT' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORFORYOURIMMIGRATION' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERCONTINUOUSRESIDENTINUS' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERCURRENTIMMIGRATIONSTATUSFORATLEAST5YEARS' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERHONORABLYDISCHARGEDVETERANORACTIVEDUTYMEMBEROFTHEMILITARY' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERCUBANORHAITIANENTRANT' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERVICTIMOFHUMANTRAFFICKING' || field.name.toUpperCase() === 'HOUSEHOLDMEMBERVIOLENCEAGAINSTWOMENACT') && !props.meMyHouseholdFormData.showHouseholdMemberEligibleImmigrationStatus)) ? 'hideField' : ''}`}>
				<FormControl
					required={field.isRequired ? true : false}
					error={fieldError}
					className={`${(field.name.toUpperCase() === 'MEMBERHOUSEHOLDMEMBERSTILLINFOSTERCARE') ? 'col-md-12' : 'col-md-11'} ${(field.name.toUpperCase() === 'MEMBERHOUSEHOLDMEMBERSTILLINFOSTERCARE') ? 'r-5 pr-5' : ''}`}
				>
					<div className="d-flex flex-row align-items-center">
						<FormLabel className='radio-headline'>
							{props.htmlToReactParser.parse(field.fieldLabel)}
						</FormLabel>
						{field.tooltip && field.tooltip.text ? <InlineTooltip
							text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
							tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
							trigger='hover'
							placement='bottom' /> : ''}
					</div>
					<RadioGroup
						aria-label={field.name}
						name={field.name}
						className={`radio-${field.name} d-flex flex-row mb-0`}
						value={(sectionGroup) ? /* istanbul ignore next */ props.meMyHouseholdFormData[sectionGroup][index][field.name] : props.meMyHouseholdFormData[field.name]}
						onChange={/* istanbul ignore next */ (e) => props.handleChangeInputValues(e, sectionGroup, index, field)}
						onBlur={/* istanbul ignore next */ (e) => props.handleBlurInputValues(e, sectionGroup, index, field)}
					>
						{field.options.map((option, key) => (
							<FormControlLabel
								key={`${field.name}-${key}`}
								value={option.value}
								control={<Radio color="primary" />}
								label={option.title}
								disabled={props.disableAddressFields(field)}
							/>
						))}
					</RadioGroup>
					{fieldError ? /* istanbul ignore next */ (
						<FormHelperText className="d-flex justify-content-between">
							<span>
								{errorMessage}
							</span>
							<span>
								<img src="/src/resources/images/error_icon.png" alt={''} />
							</span>
						</FormHelperText>
					)
						: ''
					}
				</FormControl>
			</Form.Group >);
	};

	const getAddMoreInputField = (field, columns) => {
		return (<AddMoreInputFields field={field} columns={columns} {...props} />);
	};

	const getDisclaimerField = (field, columns) => {
		if ((props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou === '1') || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDSEPERTESNAPUNITDISCLAIMER' && props.meMyHouseholdFormData.memberHouseholdPrepareMealTogether.toUpperCase() !== 'NO') || (field.name.toUpperCase() === 'NOHOMEADDRESSDISCLAIMER' && props.meMyHouseholdFormData.homeless.toUpperCase() !== 'YES')) {
			return;
		}
		return (<Disclaimer {...field} columns={columns} htmlToReactParser={props.htmlToReactParser} />);
	};

	const renderSelectOptions = (field) => {
		if (['MEMBERHOUSEHOLDRELATIONSHIPOTHERMEMBERNAME'].includes(field.name.toUpperCase())) {
		/* istanbul ignore next */
			return props.meMyHouseholdFormData.householdMemberList.map((option, key) => {
				return (
					<MenuItem key={`${field.name}-option-${key}`} value={option}>{option}</MenuItem>
				);
			});
		} else if (['MEMBERHOUSEHOLDFULLNAME', 'MEMBERHOUSEHOLDMINORDEPENDENTFULLNAME', 'MEMBERHOUSEHOLDFOSTERCAREGROUPMEMBER', 'MEMBERHOUSEHOLDSEPERTESNAPUNIT', 'MEMBERHOUSEHOLDAMERICANINDIANALASKANNATIVEMEMBER', 'MEMBERHOUSEHOLDRELATIONSHIPMEMBERNAME'].includes(field.name.toUpperCase())) {
		/* istanbul ignore next */
			return props.meMyHouseholdFormData.householdMemberListWithOwner.map((option, key) => {
				return (
					<MenuItem key={`${field.name}-option-${key}`} value={option}>{option}</MenuItem>
				);
			});
		} else if (['MEMBERHOUSEHOLDPREGNANTMEMBER'].includes(field.name.toUpperCase())) {
		/* istanbul ignore next */
			return props.meMyHouseholdFormData.memberHouseholdPregnantList.map((option, key) => {
				if (option.gender.toUpperCase() === 'FEMALE' && props.getValidAge(option)) {
					return (
						<MenuItem key={`${field.name}-option-${key}`} value={option.name}>{option.name}</MenuItem>
					);
				}
			});
		} else {
			return field.options.map((option, key) => {
				return (
					<MenuItem key={`${field.name}-option-${key}`} value={option.value}>{option.title}</MenuItem>
				);
			});
		}
	};

	// Modified for add more section
	const getSelectField = (field, columns, sectionGroup = '', index = 0) => {

		if (props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou == 1 && field.name == 'memberHouseholdSeperteSnapUnit') {
			return;
		}

		const fieldError = props.fieldErrors && props.fieldErrors[field.name] ? !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isFormSubmited) : false;
		const errorMessage = props.fieldErrors && props.fieldErrors[field.name] && props.fieldErrors[field.name].activeValidator ? props.fieldErrors[field.name].activeValidator.errorMessage : '';
		return (
			<Form.Group
				key={`select-field-${field.id}`}
				className={`select select-root ${((field.name.toUpperCase() === 'REASONFORNOTPROVIDESSN' && props.meMyHouseholdFormData.showReasonForNotProvideSSN) || (field.name.toUpperCase() === 'TYPEOFPERSONHELPINGYOUCOMPLETETHEAPPLICATION' && props.meMyHouseholdFormData.showTypeOfPersonHelpingYouCompleteTheApplication) || (field.name.toUpperCase() === 'SPONSORSTATE' && props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'COUNTRYYOUWEREBORN' && props.meMyHouseholdFormData.showCountryYouWereBorn) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERREASONFORNOTPROVIDESSN' && props.meMyHouseholdFormData.showHouseholdMemberReasonForNotProvideSSN) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORSTATE' && props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERCOUNTRYYOUWEREBORN' && props.meMyHouseholdFormData.showHouseholdMemberCountryYouWereBorn)) ? 'showfield' : ((field.name.toUpperCase() === 'TYPEOFPERSONHELPINGYOUCOMPLETETHEAPPLICATION' && !props.meMyHouseholdFormData.showTypeOfPersonHelpingYouCompleteTheApplication) || (field.name.toUpperCase() === 'REASONFORNOTPROVIDESSN' && !props.meMyHouseholdFormData.showReasonForNotProvideSSN) || (field.name.toUpperCase() === 'SPONSORSTATE' && !props.meMyHouseholdFormData.showSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'COUNTRYYOUWEREBORN' && !props.meMyHouseholdFormData.showCountryYouWereBorn) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERREASONFORNOTPROVIDESSN' && !props.meMyHouseholdFormData.showHouseholdMemberReasonForNotProvideSSN) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERSPONSORSTATE' && !props.meMyHouseholdFormData.showHouseholdMemberSponsorForYourImmigrationFields) || (field.name.toUpperCase() === 'HOUSEHOLDMEMBERCOUNTRYYOUWEREBORN' && !props.meMyHouseholdFormData.showHouseholdMemberCountryYouWereBorn)) ? 'hideField' : ''}`}>
				<FormControl
					fullWidth
					required={field.fieldLabel && field.isRequired ? true : false}
					error={fieldError}
					className='col-md-11'
				>
					<div className="d-flex flex-row align-items-center">
						{field.fieldLabel && <FormLabel className='select-headline'>
							{props.htmlToReactParser.parse(field.fieldLabel)}
						</FormLabel>}
						{field.fieldLabel && field.tooltip && field.tooltip.text ? <InlineTooltip
							text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
							tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
							trigger='hover'
							placement='bottom' /> : ''}
					</div>
					<FormControl
						fullWidth
						required={field.placeHolder && field.isRequired ? true : false}
						error={fieldError}
						className={columns.toString() === '1' ? 'col-md-6' : 'col-md-12'}
					>
						{field.placeHolder ? (<InputLabel htmlFor={field.name}>{field.placeHolder}</InputLabel>) : ''}
						<Select
							inputProps={{
								name: field.name,
								id: field.name
							}}
							value={(sectionGroup) ? props.meMyHouseholdFormData[sectionGroup][index][field.name] : props.meMyHouseholdFormData[field.name]}
							onChange={/* istanbul ignore next */ (e) => props.handleChangeInputValues(e, sectionGroup, index, field)}
							onBlur={/* istanbul ignore next */ (e) => props.handleBlurInputValues(e, sectionGroup, index, field)}
							name={field.name}
							id={field.name}
							disabled={props.disableAddressFields(field, sectionGroup)}
							className={columns.toString() === '1' ? 'col-md-12' : 'col-md-12'}
						>
							{renderSelectOptions(field)}
						</Select>
						{fieldError ? (
							<FormHelperText className="d-flex justify-content-between">
								<span>
									{errorMessage}
								</span>
								<span>
									<img src="/src/resources/images/error_icon.png" alt={''} />
								</span>
							</FormHelperText>
						)
							: ''
						}
					</FormControl>
				</FormControl>
			</Form.Group>);
	};

	// Modified for add more section
/* istanbul ignore next */
	const getMultiSelectField = (field, columns) => {

		const fieldError = props.fieldErrors && props.fieldErrors[field.name] ? !props.fieldErrors[field.name].isValid && (props.fieldErrors[field.name].isTouched || props.isFormSubmited) : false;
		const errorMessage = props.fieldErrors && props.fieldErrors[field.name] && props.fieldErrors[field.name].activeValidator ? props.fieldErrors[field.name].activeValidator.errorMessage : '';

		let value = props.meMyHouseholdFormData[field.name];
		let disabled = props.disableAddressFields(field);
		if (props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou === '1' &&
			(field.name === 'memberHouseholdGroupingNotFullTimeResident' || field.name === 'memberHouseholdGroupingHasParentalControl' ||
				field.name === 'memberHouseholdBlindDisabledMembers' ||
				field.name === 'memberHouseholdRequireWaiverMembers')) {
			value = [props.meMyHouseholdFormData.householdMembersWithSSNArray[0]];
			disabled = true;
		} else {
			if (typeof props.meMyHouseholdFormData[field.name] === 'string') {
				value = (props.meMyHouseholdFormData[field.name] !== '') ? props.meMyHouseholdFormData[field.name].split(', ') : [];
			} else {
				value = props.meMyHouseholdFormData[field.name];
			}
			disabled = props.disableAddressFields(field);
		}
		return (
			<Form.Group
				key={`multiSelect-field-${field.id}`}
				className={`multiSelect ${((field.name.toUpperCase() === 'MEMBERHOUSEHOLDGROUPINGNOTFULLTIMERESIDENT' && props.meMyHouseholdFormData.showMemberHouseholdGroupingNotFullTimeResident) || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDGROUPINGHASPARENTALCONTROL' && props.meMyHouseholdFormData.showMemberHouseholdGroupingHasParentalControl) || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDBLINDDISABLEDMEMBERS' && props.meMyHouseholdFormData.showMemberHouseholdBlindDisabledMembers) || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDREQUIREWAIVERMEMBERS' && props.meMyHouseholdFormData.showMemberHouseholdRequireWaiverMembers) || (props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou !== '1' && field.name.toUpperCase() === 'MEMBERHOUSEHOLDSEPERTESNAPUNIT' && props.meMyHouseholdFormData.memberHouseholdPrepareMealTogether.toUpperCase() === 'NO')) ? 'showfield' : ((field.name.toUpperCase() === 'MEMBERHOUSEHOLDGROUPINGNOTFULLTIMERESIDENT' && !props.meMyHouseholdFormData.showMemberHouseholdGroupingNotFullTimeResident) || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDGROUPINGHASPARENTALCONTROL' && !props.meMyHouseholdFormData.showMemberHouseholdGroupingHasParentalControl) || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDBLINDDISABLEDMEMBERS' && !props.meMyHouseholdFormData.showMemberHouseholdBlindDisabledMembers) || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDREQUIREWAIVERMEMBERS' && !props.meMyHouseholdFormData.showMemberHouseholdRequireWaiverMembers) || (props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou === '1' || (field.name.toUpperCase() === 'MEMBERHOUSEHOLDSEPERTESNAPUNIT' && props.meMyHouseholdFormData.memberHouseholdPrepareMealTogether.toUpperCase() !== 'NO'))) ? 'hideField' : ''}`}>
				<FormControl
					fullWidth
					required={field.isRequired ? true : false}
					error={fieldError}
					className='col-md-11'
				>
					{field.fieldLabel ? <div className="d-flex flex-row align-items-center">
						{field.fieldLabel && <FormLabel className='multiSelect-headline'>
							{props.htmlToReactParser.parse(field.fieldLabel)}
						</FormLabel>}
						{field.tooltip && field.tooltip.text ? <InlineTooltip
							text={'<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>'}
							tooltips={[{ word: '<img src=\'../../src/resources/images/info_icon.png\' alt=\'tooltip-icon\'></img>', description: field.tooltip.text }]}
							trigger='hover'
							placement='bottom' /> : ''}
					</div> : ''
					}
					<FormControl
						fullWidth
						required={field.isRequired ? true : false}
						error={fieldError}
						className={columns.toString() === '1' ? 'col-md-6' : 'col-md-12'}
					>
						{field.placeHolder ? (<InputLabel htmlFor={field.name}>{field.placeHolder}</InputLabel>) : ''}
						{typeof props.meMyHouseholdFormData[field.name] === 'string' &&
							<Select
								inputProps={{
									name: field.name,
									id: field.name
								}}
								required={field.isrequired ? true : false}
								name={field.name}
								label={field.placeHolder}
								disabled={disabled}
								multiple
								input={<Input id="select-multiple-checkbox" />}
								renderValue={selected => selected.join(', ')}
								value={value}
							onChange={/* istanbul ignore next */ (e) => props.handleChangeMultiSelectValues(e.target.value, e.target.name)}
							onBlur={/* istanbul ignore next */ (e) => props.handleBlurMultiSelectValues(e.target.value, e.target.name)}
							>
								{props.meMyHouseholdFormData.householdMembersWithSSNArray.map((member, key) => {
									return (
										<MenuItem key={key} value={member}>
											<Checkbox checked={(props.meMyHouseholdFormData[field.name].split(', ')).indexOf(member) > -1} color="primary" />
											<ListItemText primary={member} />
										</MenuItem>
									);
								})}
							</Select>
						}

						{typeof props.meMyHouseholdFormData[field.name] === 'object' &&
							<Select
								inputProps={{
									name: field.name,
									id: field.name
								}}
								required={field.isrequired ? true : false}
								name={field.name}
								label={field.placeHolder}
								disabled={disabled}
								multiple
								input={<Input id="select-multiple-checkbox" />}
								renderValue={selected => selected.join(', ')}
								value={value}
							onChange={/* istanbul ignore next */ (e) => props.handleChangeMultiSelectValues(e.target.value, e.target.name)}
							onBlur={/* istanbul ignore next */ (e) => props.handleBlurMultiSelectValues(e.target.value, e.target.name)}
							>
								{props.meMyHouseholdFormData.householdMembersWithSSNArray.map((member, key) => {
									return (
										<MenuItem key={key} value={member}>
											<Checkbox checked={props.meMyHouseholdFormData[field.name].indexOf(member) > -1} color="primary" />
											<ListItemText primary={member} />
										</MenuItem>
									);
								})}
							</Select>
						}
						{fieldError ?
						/* instanbul ignore next */
						(
							<FormHelperText className="d-flex justify-content-between">
								<span>
									{errorMessage}
								</span>
								<span>
									<img src="/src/resources/images/error_icon.png" alt={''} />
								</span>
							</FormHelperText>
						)
							: ''
						}
					</FormControl>
				</FormControl>
			</Form.Group >);
	};

	const getLegalField = (field) => {
		return (
			<Legal {...field} htmlToReactParser={props.htmlToReactParser} />
		);
	};

	const getSectionDivider = () => {
		return (
			<SectionDivider />
		);
	};

	const getButton = (field) => {
		return (
			field.name === 'expeditedSnapSubmitButton' ?
				<Button
					disabled={props.expeditedSnapProgram === 'YES' ? true : false}
					onClick={	/* istanbul ignore next */(e) => props.onClickExpeditedSnapSubmitButton(e)}
					className={field.defaultValue}
					variant={field.defaultValue}>
					{field.placeHolder}
				</Button>
				:
				<Button
					onClick={	/* istanbul ignore next */(e) => props.onClickSubmit(e)}
					className={field.defaultValue}
					variant={field.defaultValue}>
					{field.placeHolder}
				</Button>
		);
	};

	const getFormattedDate = (date) => {
		const d = date ? new Date(date) : new Date;
		Number.prototype.padLeft = function (base, chr) {
			const len = (String(base || 10).length - String(this).length) + 1;
			return len > 0 ? new Array(len).join(chr || '0') + this : this;
		};
		const dformat = [(d.getMonth() + 1).padLeft(),
			d.getDate().padLeft(),
			d.getFullYear()].join('/') +
			', ' +
			[d.getHours().padLeft() > 12 ? d.getHours().padLeft() - 12 : d.getHours().padLeft(),
				d.getMinutes().padLeft()].join(':')
			+ [d.getHours().padLeft() > 12 ? ' PM' : ' AM'];
		return dformat;
	};

	const getDateLabel = (field) => {
		return (
			<Form.Group
				key={`dateLabel-field-${field.id}`}
				className={`${field.fieldType} ${((field.name.toUpperCase() === 'SNAPESIGNATUREDATE' && props.meMyHouseholdFormData.showSnapESignatureDate)) ? 'showfield' : ((field.name.toUpperCase() === 'SNAPESIGNATUREDATE' && !props.meMyHouseholdFormData.showSnapESignatureDate)) ? 'hideField' : ''}`}>
				<FormControl className='col-md-12'>
					{field.fieldLabel &&
						<h4 className='dateLabel-headline'>
							{props.htmlToReactParser.parse(field.fieldLabel)}
						</h4>
					}
					<FormLabel htmlFor={field.name}>{field.placeHolder}<span className='date'>{getFormattedDate()}</span></FormLabel>
				</FormControl>
			</Form.Group>
		);
	};

	const renderFields = (field, columns, sectionGroup, index) => {
		switch (field.fieldType.toUpperCase()) {
		case fieldTypes.ADD_MORE:
			return getAddMoreInputField(field, columns);
		case fieldTypes.BUTTON:
			return getButton(field);
		case fieldTypes.CHECKBOX:
			return getCheckboxField(field);
		case fieldTypes.DATE:
			return getDateField(field, columns, sectionGroup, index);
		case fieldTypes.DATE_LABEL:
			return getDateLabel(field);
		case fieldTypes.DISCLAIMER:
			return getDisclaimerField(field, columns);
		case fieldTypes.E_SIGNATURE:
			return getESignatureField(field, columns);
		case fieldTypes.INPUT:
			return getInputField(field, columns, sectionGroup, index);
		case fieldTypes.LABEL:
			return getLabelField(field, columns);
		case fieldTypes.LEGAL:
			return getLegalField(field);
		case fieldTypes.MULTI_SELECT:
			return getMultiSelectField(field, columns);
		case fieldTypes.PARAGRAPH:
			return;
		case fieldTypes.PROGRESS_BAR:
			return;
		case fieldTypes.RADIO:
			return getRadioField(field, sectionGroup, index);
		case fieldTypes.SECTION_BUTTON:
			return getSectionButton(field);
		case fieldTypes.SELECT:
			return getSelectField(field, columns, sectionGroup, index);
		default:
			return;
		}
	};

	let sectionButtons = {
		addButton: '',
		removeButton: ''
	};
	const getSectionButton = (field) => {
		sectionButtons = {
			addButton: field.prefix,
			removeButton: field.suffix
		};
		return '';
	};

	// Added for add more section
	const renderMoreSection = (sectionGroup) => {
		let sectionFieldCount = 0;

		return (
			<React.Fragment>
				{props.meMyHouseholdFormData[sectionGroup].map((item, index) => {
					const sectionGroupContent = (
						<div className={`section-group ${((sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDLIVINGOUTSIDE' && props.meMyHouseholdFormData.showMemberHouseholdLivingOutsideHomeSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDPARENTGUARDIANDETAILS' && props.meMyHouseholdFormData.showMemberHouseholdParentGuardianDetailsSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDFOSTERCAREDETAILS' && props.meMyHouseholdFormData.showMemberHouseholdFosterCareDetailsSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDPREGNANT' && props.meMyHouseholdFormData.showMemberHouseholdPregnantSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDAMERICANINDIANALASKANNATIVEDETAILS' && props.meMyHouseholdFormData.showMemberHouseholdAmericanIndianAlaskanNativeDetailsSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDRELATIONSHIPDETAILS' && props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou > 1)) ? 'showField' : ((sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDLIVINGOUTSIDE' && !props.meMyHouseholdFormData.showMemberHouseholdLivingOutsideHomeSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDPARENTGUARDIANDETAILS' && !props.meMyHouseholdFormData.showMemberHouseholdParentGuardianDetailsSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDFOSTERCAREDETAILS' && !props.meMyHouseholdFormData.showMemberHouseholdFosterCareDetailsSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDPREGNANT' && !props.meMyHouseholdFormData.showMemberHouseholdPregnantSection) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDAMERICANINDIANALASKANNATIVEDETAILS' && (!props.meMyHouseholdFormData.showMemberHouseholdAmericanIndianAlaskanNativeDetailsSection)) || (sectionGroup.toUpperCase() === 'MEMBERHOUSEHOLDRELATIONSHIPDETAILS' && props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou <= 1)) ? 'hideField' : ''}`} key={`more-section-${index}`}>
							{
								props.page.sections.map((section, key) => {
									const sectionContent = (
										<React.Fragment key={key}>
											{section.config.group === sectionGroup && <Row
												className={`meMyHousehold-section ${((section.config.id.toUpperCase() === 'ELIGIBLEIMMIGRATIONSTATUS' && props.meMyHouseholdFormData.showEligibleImmigrationStatus) || (section.config.id.toUpperCase() === 'HOUSEHOLDMEMBERELIGIBLEIMMIGRATIONSTATUS' && props.meMyHouseholdFormData.showHouseholdMemberEligibleImmigrationStatus)) ? 'showField' : ((section.config.id.toUpperCase() === 'ELIGIBLEIMMIGRATIONSTATUS' && !props.meMyHouseholdFormData.showEligibleImmigrationStatus) || (section.config.id.toUpperCase() === 'HOUSEHOLDMEMBERELIGIBLEIMMIGRATIONSTATUS' && !props.meMyHouseholdFormData.showHouseholdMemberEligibleImmigrationStatus)) ? 'hideField' : ''}`}>
												{section.content.headline ?
													<Col
														lg={12} md={12} sm={12}
														className={`meMyHousehold-sectionHeader text-${section.content.headline.config.align}`}>
														{section.content.headline.content.text || section.content.headline.content.iconDetails.url ? <SectionHeader {...section.content.headline} htmlToReactParser={props.htmlToReactParser} /> : section.content.headline.config.id === 'sectionDivider' ? getSectionDivider() : ''}
													</Col> : ''}
												{section.content.fields ?
													<Col
														lg={11} md={12} sm={12}
														className={`meMyHousehold-sectionContent text-${section.content.headline.config.align}`}>
														<Form>
															<Form.Row>
																{section.content.fields.map((field, key) => {
																	return (
																		< Col id={section.config.id}
																			lg={
																				section.config.columns === 2 ?
																					6 : section.config.columns === 3 ?
																						4 : section.config.columns === 4 ?
																							3 : 12
																			}
																			md={12}
																			sm={12}
																			key={key} >
																			<Col lg={12} md={12} sm={12} >
																				{renderFields(field, section.config.columns, sectionGroup, index)}
																			</Col>
																		</ Col>
																	);
																})}
															</Form.Row>
														</Form>
													</Col> : ''}
											</Row>}
										</React.Fragment>
									);
									return sectionContent;
								})
							}
							{sectionFieldCount === 0 && sectionGroup !== 'memberHouseholdRelationshipDetails' && props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou > 1 &&
								< Button variant="dark" className="btn-section" onClick={() => props.onAddMoreSection(sectionGroup)}>{sectionButtons.addButton}</Button>
							}
							{sectionFieldCount > 0 && sectionGroup !== 'memberHouseholdRelationshipDetails' && props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou > 1 &&
								<Button variant="light" className="btn-section" onClick={() => props.onRemoveMoreSection(sectionGroup, index)}>{sectionButtons.removeButton}</Button>
							}
						</div>
					);

					sectionFieldCount++;

					return sectionGroupContent;
				})
				}
			</React.Fragment >
		);
	};

	// Added for rendering table section
	const renderTable = (section, key) => {
		const rows = [];

		let rowData = {};
		if (section.config.group === 'householdMemberProgramInfo') {
			// Retrieve this from previous page
			// rowData = {
			// 	householdMemberProgramInfo: props.meMyHouseholdFormData.householdMemberList
			// }
			rowData = props.meMyHouseholdFormData.householdMemberListWithOwner;
		}

		for (const index in rowData) {
			const rowItem = {
				id: index
			};

			for (const field of section.content.fields) {
				if (field.fieldType.toUpperCase() === fieldTypes.LABEL) {
					rowItem[field.name] = rowData[index];
				} else if (field.fieldType.toUpperCase() === fieldTypes.CHECKBOX) {
					if (field.options.length === 1) {
						rowItem[field.name] = field.options[0].value;
					} else {
						rowItem[field.name] = [];
						for (const option of field.options) {
							rowItem[field.name].push(option.value);
						}
					}
				}
			}

			rows.push(rowItem);
		}

		let columns = [];

		columns = section.content.fields.map((field, i) => {
			switch (field.fieldType.toUpperCase()) {
			case fieldTypes.LABEL:
				return {
					accessor: field.name,
					label: field.fieldLabel,
					priorityLevel: (i + 1),
					position: (i + 1),
					minWidth: (i < 2) ? 240 : ((i === 2) ? 270 : 180),
					sortable: false
				};
			case fieldTypes.CHECKBOX:
				return {
					accessor: field.name,
					label: field.fieldLabel,
					priorityLevel: (i + 1),
					position: (i + 1),
					minWidth: (i < 2) ? 240 : ((i === 2) ? 270 : 180),
					sortable: false,
					CustomComponent: ({ row, accessor }) => {
						return getCheckboxField(field, section.config.group, row);
					}
				};
			default:
				return '';
			}

		});

		const icons = {
			openRow: <img src="/src/resources/images/accordion_plus.png" alt="expand" className="mr-2" />
			,
			closeRow: <img src="/src/resources/images/accordion_minus.png" alt="expand" className="mr-2" />
		};

		return (
			<Row className='meMyHousehold-table-section'>
				<Col lg={
					section.config.columns === 2 ?
						6 : section.config.columns === 3 ?
							4 : section.config.columns === 4 ?
								3 : 12
				} md={12} sm={12}>
					<ReactCollapsingTable
						rows={rows}
						columns={columns}
						icons={icons}
						rowSize={(props.meMyHouseholdFormData && props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou) ? props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou : 30}
						minRows={0} />

					{props.groupingTableError !== '' &&
						<FormHelperText className="d-flex justify-content-between Mui-error">
							<span>
								{props.groupingTableError}
							</span>
							<span>
								<img src="/src/resources/images/error_icon.png" alt={''} />
							</span>
						</FormHelperText>
					}
				</Col>
			</Row>
		);
	};

	const renderNotResolvableModal = () => {
		return (
			<CustomModal
				title=""
				paragraph={ERROR_MESSAGES[(Storage.getItem('defaultLangCode')) ? Storage.getItem('defaultLangCode') : CONFIG.defaultLang]}
				iconDetails={{
					url: '/src/resources/images/error_icon_lg.png',
					altText: 'error'
				}}
				size={'md'}
				closeLink={{
					image_url: '/src/resources/images/modal_close.png',
					altText: 'close',
					title: ''
				}}
				primaryButton={null}
				secondaryButton={null}
				show={props.notResolableModal}
				onHide={props.onHandleClose}
				onModalButtonClick={props.onHandleClose} />
		);
	};

	// Modified for add more section
	return (
		<Container id={`${props.config.id}`}
			className={`meMyHousehold ${(props.config.theme || 'theme-background-light')}
${props.className} ${props.config.height || 'tall'}
text-${props.config.align}`}>
			<React.Fragment>
				{props.notResolableModal && renderNotResolvableModal()}
				<Row>
					{props.page.instructions ?
						<Col
							lg={12} md={12} sm={12}
							className={`meMyHousehold-instructions text-${props.page.instructions.config.align}`}>
							{props.htmlToReactParser.parse(
								props.page.instructions.content.text
							)}
						</Col> : ''}
				</Row>
				{
					props.page.sections.map((section, key) => {
						const sectionContent = (
							<React.Fragment key={key}>
								{section.config.id.toUpperCase() === fieldTypes.ADD_MORE_SECTION && section.config.group !== sectionName &&
									<React.Fragment>
										{renderMoreSection(section.config.group)}
									</React.Fragment>
								}

								{section.config.id.toUpperCase() === fieldTypes.TABLE &&
									<React.Fragment>
										<Row
											className='meMyHousehold-section'>
											{section.content.headline ?
												<Col
													lg={12} md={12} sm={12}
													className={`meMyHousehold-sectionHeader text-${section.content.headline.config.align}`}>
												</Col> : ''}
											{section.content.fields ?
												<Col
													lg={11} md={12} sm={12}
													className={`meMyHousehold-sectionContent text-${section.content.headline.config.align}`}>
													{renderTable(section, key)}
												</Col> : ''}
										</Row>
									</React.Fragment>
								}

								{section.config.id.toUpperCase() !== fieldTypes.ADD_MORE_SECTION && section.config.id.toUpperCase() !== fieldTypes.TABLE && <Row
									className={`meMyHousehold-section ${((section.config.id.toUpperCase() === 'ELIGIBLEIMMIGRATIONSTATUS' && props.meMyHouseholdFormData.showEligibleImmigrationStatus) || (section.config.id.toUpperCase() === 'HOUSEHOLDMEMBERELIGIBLEIMMIGRATIONSTATUS' && props.meMyHouseholdFormData.showHouseholdMemberEligibleImmigrationStatus) || (section.config.id.toUpperCase() === 'MEMBERHOUSEHOLDLIVINGOUTSIDESECTIONHEADER' && props.meMyHouseholdFormData.showMemberHouseholdLivingOutsideHomeSection) || (section.config.id.toUpperCase() === 'PARENTGUARDIANDETAILSSECTIONHEADER' && props.meMyHouseholdFormData.showMemberHouseholdParentGuardianDetailsSection) || (section.config.id.toUpperCase() === 'MEMBERHOUSEHOLDRELATIONSHIPDETAILS' && props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou > 1)) ? 'showField' : ((section.config.id.toUpperCase() === 'ELIGIBLEIMMIGRATIONSTATUS' && !props.meMyHouseholdFormData.showEligibleImmigrationStatus) || (section.config.id.toUpperCase() === 'HOUSEHOLDMEMBERELIGIBLEIMMIGRATIONSTATUS' && !props.meMyHouseholdFormData.showHouseholdMemberEligibleImmigrationStatus) || (section.config.id.toUpperCase() === 'MEMBERHOUSEHOLDLIVINGOUTSIDESECTIONHEADER' && !props.meMyHouseholdFormData.showMemberHouseholdLivingOutsideHomeSection) || (section.config.id.toUpperCase() === 'PARENTGUARDIANDETAILSSECTIONHEADER' && !props.meMyHouseholdFormData.showMemberHouseholdParentGuardianDetailsSection) || (section.config.id.toUpperCase() === 'MEMBERHOUSEHOLDRELATIONSHIPDETAILS' && props.meMyHouseholdFormData.sizeOfHouseholdExcludingYou <= 1)) ? 'hideField' : ''}`}>
									{section.content.headline ?
										<Col
											lg={12} md={12} sm={12}
											className={`meMyHousehold-sectionHeader text-${section.content.headline.config.align}`}>
											{section.content.headline.content.text || section.content.headline.content.iconDetails.url ? <SectionHeader {...section.content.headline} htmlToReactParser={props.htmlToReactParser} /> : section.content.headline.config.id.toUpperCase() === fieldTypes.SECTION_DIVIDER ? getSectionDivider() : ''}
										</Col> : ''}
									{section.content.fields ?
										<Col
											lg={11} md={12} sm={12}
											className={`meMyHousehold-sectionContent text-${section.content.headline.config.align} `}>
											<Form>
												<Form.Row>
													{section.content.fields.map((field, key) => {
														return (
															< Col id={section.config.id}
																lg={
																	section.config.columns === 2 ?
																		6 : section.config.columns === 3 ?
																			4 : section.config.columns === 4 ?
																				3 : 12
																} md={12} sm={12}
																key={key} >
																<Col lg={12} md={12} sm={12} >{renderFields(field, section.config.columns)}
																</Col>
															</ Col>
														);
													})}
												</Form.Row>
											</Form>
										</Col> : ''}
								</Row>}
							</React.Fragment>
						);

						if (section.config.id === fieldTypes.ADD_MORE_SECTION) {
							sectionName = section.config.group;
						}
						return sectionContent;
					})
				}
				{
					props.controls.length ?
						<div className='meMyHousehold-controls row'>
							{props.controls.map((control, key) => {
								return (
									<div key={key} className={`${control.className === 'saveAsDraftButton' ?
										'col-auto mr-auto' : 'col-md-3'} btn-${control.className} mb-3 mb-md-0`}>
										{/* 'col-auto mr-auto' : control.className === 'backButton' ? 'col-md-3' : 'col-md-3'} btn-${control.className} mb-3 mb-md-0`}> */}
										<div className="img-overlay text-center">
											<Button
												onClick={control.className === 'saveAsDraftButton'
													? () => props.onClickSaveAsDraftButton()
													: control.className === 'backButton'
														? () => props.onClickBackButton()
														: control.className === 'nextButton'
															? () => props.onClickNextButton()
															: {}}
												variant={control.config.theme}
												className={(control.className === 'backButton' && props.currentPageIndex < 1) ? `btn-disabled ${control.className} btn-block btn-wrap-text` : `${control.className} btn-block btn-wrap-text`}
											// disabled={(control.className === 'backButton' && props.currentPageIndex < 1) ? true : false}
											>
												{control.content.text.toUpperCase()}
											</Button>
										</div>
										{control.content.hatchText && props.lastSavedDate
											? <div className='meMyHousehold-controls-hatchText'>
												{control.content.hatchText}{getFormattedDate(props.lastSavedDate)}
											</div>
											: ''}
									</div>
								);
							})}
						</div> : ''
				}
				{props.addressSuggestionsModal ? renderAddressSuggestionsModal() : ''}
				{props.applicationDataSavedSuccessfulModal ? renderApplicationDataSavedSuccessfulModal() : ''}
				{props.applicationDataSavedFailureModal ? renderApplicationDataSavedFailureModal() : ''}
				{props.expediteSnapSuccessfulModal && renderExpediteSnapSuccessfulModal()}
				{props.expediteSnapFailureModal && renderExpediteSnapFailureModal()}
				{props.expediteSnapDisclaimerModal ? renderExpediteSnapDisclaimerModal() : null}
			</React.Fragment>
		</Container >
	);
};

MeMyHouseholdForm.propTypes = {
	addressDataForRadio: PropTypes.shape({
		options: PropTypes.arrayOf(PropTypes.any)
	}),
	addressSuggestionsModal: PropTypes.shape({
		closeLink: PropTypes.shape({
			altText: PropTypes.string,
			id: PropTypes.string,
			image_url: PropTypes.string,
			title: PropTypes.string,
			url: PropTypes.string
		}),
		id: PropTypes.string,
		paragraph: PropTypes.any,
		primaryButton: PropTypes.shape({
			href: PropTypes.string,
			id: PropTypes.string,
			target: PropTypes.string,
			text: PropTypes.string
		}),
		title: PropTypes.string
	}),
	applicationDataSavedSuccessfulModal: PropTypes.shape({
		closeLink: PropTypes.shape({
			altText: PropTypes.string,
			id: PropTypes.string,
			image_url: PropTypes.string,
			title: PropTypes.string,
			url: PropTypes.string
		}),
		id: PropTypes.string,
		paragraph: PropTypes.any,
		primaryButton: PropTypes.shape({
			href: PropTypes.string,
			id: PropTypes.string,
			target: PropTypes.string,
			text: PropTypes.string
		}),
		title: PropTypes.string
	}),
	applicationDataSavedFailureModal: PropTypes.shape({
		closeLink: PropTypes.shape({
			altText: PropTypes.string,
			id: PropTypes.string,
			image_url: PropTypes.string,
			title: PropTypes.string,
			url: PropTypes.string
		}),
		id: PropTypes.string,
		paragraph: PropTypes.any,
		primaryButton: PropTypes.shape({
			href: PropTypes.string,
			id: PropTypes.string,
			target: PropTypes.string,
			text: PropTypes.string
		}),
		title: PropTypes.string
	}),
	authToken: PropTypes.string,
	className: PropTypes.string,
	config: PropTypes.shape({
		align: PropTypes.string,
		height: PropTypes.string,
		id: PropTypes.string,
		theme: PropTypes.string
	}),
	content: PropTypes.shape({
		pages: PropTypes.arrayOf(PropTypes.shape({
			id: PropTypes.string,
			instructions: PropTypes.shape({
				config: PropTypes.shape({
					align: PropTypes.string,
					id: PropTypes.string,
					theme: PropTypes.string
				}),
				content: PropTypes.shape({
					text: PropTypes.string
				})
			}),
			sections: PropTypes.arrayOf(PropTypes.shape({
				config: PropTypes.shape({
					align: PropTypes.string,
					id: PropTypes.string,
					theme: PropTypes.string
				}),
				content: PropTypes.shape({
					text: PropTypes.string
				})
			}))
		}))
	}),
	controls: PropTypes.arrayOf(PropTypes.shape({
		className: PropTypes.string,
		config: PropTypes.shape({
			theme: PropTypes.string
		}),
		content: PropTypes.shape({
			hatchText: PropTypes.string,
			text: PropTypes.string
		})
	})),
	currentHouseholdMembersPageIndex: PropTypes.number,
	currentPageIndex: PropTypes.number,
	disableAddressFields: PropTypes.func,
	fetchAddressSuggestions: PropTypes.func,
	fieldErrors: PropTypes.any,
	isFormSubmited: PropTypes.bool,
	isSubmitFormSubmited: PropTypes.bool,
	handleChangeDates: PropTypes.func,
	handleBlurDates: PropTypes.func,
	handleChangeInputValues: PropTypes.func,
	handleBlurInputValues: PropTypes.func,
	handleChangeModesOfContact: PropTypes.func,
	handleBlurModesOfContact: PropTypes.func,
	handleChangeMultiSelectValues: PropTypes.func,
	handleChangeTableCheckbox: PropTypes.func,
	hideAddressSuggestionsModal: PropTypes.func,
	handleSelectedAddress: PropTypes.func,
	htmlToReactParser: PropTypes.func,
	meMyHouseholdFormData: PropTypes.shape({
		agentEmailAddress: PropTypes.string,
		agentFirstName: PropTypes.string,
		agentHomeAddressLine1: PropTypes.string,
		agentHomeAddressLine2: PropTypes.string,
		agentHomeCity: PropTypes.string,
		agentHomeCounty: PropTypes.string,
		agentHomeState: PropTypes.string,
		agentHomeZipCode: PropTypes.string,
		agentLastName: PropTypes.string,
		agentLicenseNumber: PropTypes.string,
		agentMiddleName: PropTypes.string,
		agentMobileNumber: PropTypes.string,
		agentOrganizationName: PropTypes.string,
		alienNumber: PropTypes.string,
		anyoneInHouseholdMigrantOrSeasonalFarmWorker: PropTypes.string,
		applicationCouncilorAddressLine1: PropTypes.string,
		applicationCouncilorAddressLine2: PropTypes.string,
		applicationCouncilorCertificationNumber: PropTypes.string,
		applicationCouncilorCity: PropTypes.string,
		applicationCouncilorCounty: PropTypes.string,
		applicationCouncilorEmailAddress: PropTypes.string,
		applicationCouncilorFirstName: PropTypes.string,
		applicationCouncilorLastName: PropTypes.string,
		applicationCouncilorMiddleName: PropTypes.string,
		applicationCouncilorOrganizationName: PropTypes.string,
		applicationCouncilorPhoneNumber: PropTypes.string,
		applicationCouncilorState: PropTypes.string,
		applicationCouncilorZipCode: PropTypes.string,
		assistantEmail: PropTypes.string,
		assistantFirstName: PropTypes.string,
		assistantLastName: PropTypes.string,
		assistantMiddleName: PropTypes.string,
		assistantPhoneNumber: PropTypes.string,
		authorizedRepresentativeAction: PropTypes.string,
		authorizedRepresentativeAddressLine1: PropTypes.string,
		authorizedRepresentativeAddressLine2: PropTypes.string,
		authorizedRepresentativeCity: PropTypes.string,
		authorizedRepresentativeCounty: PropTypes.string,
		authorizedRepresentativeESignature: PropTypes.string,
		authorizedRepresentativeEmail: PropTypes.string,
		authorizedRepresentativeFirstName: PropTypes.string,
		authorizedRepresentativeLastName: PropTypes.string,
		authorizedRepresentativeLocation: PropTypes.string,
		authorizedRepresentativeMiddleName: PropTypes.string,
		authorizedRepresentativeOrganizationName: PropTypes.string,
		authorizedRepresentativePhoneNumber: PropTypes.string,
		authorizedRepresentativeState: PropTypes.string,
		authorizedRepresentativeSuffix: PropTypes.string,
		authorizedRepresentativeType: PropTypes.string,
		authorizedRepresentativeZipCode: PropTypes.string,
		continuousResidentInUS: PropTypes.string,
		countryYouWereBorn: PropTypes.string,
		cubanOrHaitianEntrant: PropTypes.string,
		currentImmigrationStatusForAtleast5Years: PropTypes.string,
		dateApplicationCreated: PropTypes.string,
		dateOfBirth: PropTypes.string,
		disableHomeAddressFields: PropTypes.bool,
		disableMailingAddressFields: PropTypes.bool,
		documentId: PropTypes.string,
		emailAddress: PropTypes.string,
		ethinicity: PropTypes.string,
		firstName: PropTypes.string,
		gender: PropTypes.string,
		haveAnAuthorizedRepresentative: PropTypes.string,
		homeAddressLine1: PropTypes.string,
		homeAddressLine2: PropTypes.string,
		homeAndMailingAddressesSame: PropTypes.string,
		homeCity: PropTypes.string,
		homeCounty: PropTypes.string,
		homePhoneNumber: PropTypes.string,
		homeState: PropTypes.string,
		homeZipCode: PropTypes.string,
		homeless: PropTypes.string,
		honorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: PropTypes.string,
		householdHaveLessThen100DollersCash: PropTypes.string,
		householdMemberList: PropTypes.arrayOf(PropTypes.any),
		householdMemberListWithOwner: PropTypes.arrayOf(PropTypes.any),
		memberHouseholdPregnantList: PropTypes.arrayOf(PropTypes.shape({
			name: PropTypes.string,
			gender: PropTypes.string,
			dob: PropTypes.string
		})),
		householdMemberProgramInfo: PropTypes.arrayOf(PropTypes.shape({
			healthcareInd: PropTypes.string,
			householdMemberName: PropTypes.string,
			snapInd: PropTypes.string,
			tanfInd: PropTypes.string
		})),
		householdMembersData: PropTypes.arrayOf(PropTypes.shape({
			ethinicity: PropTypes.string,
			householdmemberAlienNumber: PropTypes.string,
			householdmemberCitizenshipDisclaimer: PropTypes.string,
			householdmemberContinuousResidentInUS: PropTypes.string,
			householdmemberCountryYouWereBorn: PropTypes.string,
			householdmemberCubanOrHaitianEntrant: PropTypes.string,
			householdmemberCurrentImmigrationStatusForAtleast5Years: PropTypes.string,
			householdmemberDateOfBirth: PropTypes.string,
			householdmemberDateOfEntry: PropTypes.string,
			householdmemberDateOfResidency: PropTypes.string,
			householdmemberDocumentId: PropTypes.string,
			householdmemberDocumentType: PropTypes.string,
			householdmemberGender: PropTypes.string,
			householdmemberHonorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: PropTypes.string,
			householdmemberImmigrationStatus: PropTypes.string,
			householdmemberLastName: PropTypes.string,
			householdmemberLivingArrangements: PropTypes.string,
			householdmemberMaritalStatus: PropTypes.string,
			householdmemberMiddleName: PropTypes.string,
			householdmemberNameOnApplicationMatchNameOnImmigrationDocument: PropTypes.string,
			householdmemberNameOnApplicationMatchNameOnSocialSecurityCard: PropTypes.string,
			householdmemberNameOnDocument: PropTypes.string,
			householdmemberNonCitizenDocument: PropTypes.string,
			householdmemberOtherNames: PropTypes.string,
			householdmemberRaceDisclaimer: PropTypes.string,
			householdmemberReasonForNotProvideSSN: PropTypes.string,
			householdmemberSSN: PropTypes.string,
			householdmemberSSNDisclaimer: PropTypes.string,
			householdmemberSSNStatus: PropTypes.string,
			householdmemberSponsorAddressLine1: PropTypes.string,
			householdmemberSponsorCounty: PropTypes.string,
			householdmemberSponsorAddressLine2: PropTypes.string,
			householdmemberSponsorCity: PropTypes.string,
			householdmemberSponsorCompanyName: PropTypes.string,
			householdmemberSponsorForYourImmigration: PropTypes.string,
			householdmemberSponsorPhoneNumber: PropTypes.string,
			householdmemberSponsorState: PropTypes.string,
			householdmemberSponsorZipCode: PropTypes.string,
			householdmemberSuffix: PropTypes.string,
			householdmemberUnitedStatesCitizen: PropTypes.string,
			householdmemberVictimOfHumanTrafficking: PropTypes.string,
			householdmemberViolenceAgainstWomenAct: PropTypes.string,
			householdmemberfirstName: PropTypes.string,
			householdmembernameOnSocialSecurityCard: PropTypes.string,
			race: PropTypes.string,
			showHouseholdMemberCountryYouWereBorn: PropTypes.bool,
			showHouseholdMemberEligibleImmigrationStatus: PropTypes.bool,
			showHouseholdMemberImmigrationDocumentationFields: PropTypes.bool,
			showHouseholdMemberNameOnApplicationMatchNameOnSocialSecurityCard: PropTypes.bool,
			showHouseholdMemberReasonForNotProvideSSN: PropTypes.bool,
			showHouseholdMemberSSNField: PropTypes.bool,
			showHouseholdMemberSponsorForYourImmigrationFields: PropTypes.bool
		})),
		householdMembersWithSSN: PropTypes.arrayOf(PropTypes.any),
		householdMembersWithSSNArray: PropTypes.arrayOf(PropTypes.any),
		householdMonthlyRentAndPaymentsMoreThenIncome: PropTypes.string,
		householdmemberAlienNumber: PropTypes.string,
		householdmemberCitizenshipDisclaimer: PropTypes.string,
		householdmemberContinuousResidentInUS: PropTypes.string,
		householdmemberCountryYouWereBorn: PropTypes.string,
		householdmemberCubanOrHaitianEntrant: PropTypes.string,
		householdmemberCurrentImmigrationStatusForAtleast5Years: PropTypes.string,
		householdmemberDateOfBirth: PropTypes.string,
		householdmemberDateOfEntry: PropTypes.string,
		householdmemberDateOfResidency: PropTypes.string,
		householdmemberDocumentId: PropTypes.string,
		householdmemberDocumentType: PropTypes.string,
		householdmemberGender: PropTypes.string,
		householdmemberHonorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: PropTypes.string,
		householdmemberImmigrationStatus: PropTypes.string,
		householdmemberLastName: PropTypes.string,
		householdmemberLivingArrangements: PropTypes.string,
		householdmemberMaritalStatus: PropTypes.string,
		householdmemberMiddleName: PropTypes.string,
		householdmemberNameOnApplicationMatchNameOnImmigrationDocument: PropTypes.string,
		householdmemberNameOnApplicationMatchNameOnSocialSecurityCard: PropTypes.string,
		householdmemberNameOnDocument: PropTypes.string,
		householdmemberNonCitizenDocument: PropTypes.string,
		householdmemberOtherNames: PropTypes.string,
		householdmemberRaceDisclaimer: PropTypes.string,
		householdmemberReasonForNotProvideSSN: PropTypes.string,
		householdmemberSSN: PropTypes.string,
		householdmemberSSNDisclaimer: PropTypes.string,
		householdmemberSSNStatus: PropTypes.string,
		householdmemberSponsorAddressLine1: PropTypes.string,
		householdmemberSponsorCounty: PropTypes.string,
		householdmemberSponsorAddressLine2: PropTypes.string,
		householdmemberSponsorCity: PropTypes.string,
		householdmemberSponsorCompanyName: PropTypes.string,
		householdmemberSponsorForYourImmigration: PropTypes.string,
		householdmemberSponsorPhoneNumber: PropTypes.string,
		householdmemberSponsorState: PropTypes.string,
		householdmemberSponsorZipCode: PropTypes.string,
		householdmemberSuffix: PropTypes.string,
		householdmemberUnitedStatesCitizen: PropTypes.string,
		householdmemberVictimOfHumanTrafficking: PropTypes.string,
		householdmemberViolenceAgainstWomenAct: PropTypes.string,
		householdmemberfirstName: PropTypes.string,
		householdmembernameOnSocialSecurityCard: PropTypes.string,
		immigrationStatus: PropTypes.string,
		lastName: PropTypes.string,
		lastSaved: PropTypes.string,
		mailingAddressLine1: PropTypes.string,
		mailingAddressLine2: PropTypes.string,
		mailingCity: PropTypes.string,
		mailingCounty: PropTypes.string,
		mailingState: PropTypes.string,
		mailingZipCode: PropTypes.string,
		maritalStatus: PropTypes.string,
		memberHouseholdAmericanIndianAlaskanNative: PropTypes.string,
		memberHouseholdAmericanIndianAlaskanNativeDetails: PropTypes.arrayOf(PropTypes.shape({
			memberHouseholdAmericanIndianAlaskanNativeMember: PropTypes.string,
			memberHouseholdAmericanIndianAlaskanNativeTribe: PropTypes.string,
			memberHouseholdAmericanIndianAlaskanNativeTribeNumber: PropTypes.string
		})),
		memberHouseholdBlind: PropTypes.string,
		memberHouseholdBlindDisabledmembers: PropTypes.string,
		memberHouseholdFosterCare: PropTypes.string,
		memberHouseholdFosterCareDetails: PropTypes.arrayOf(PropTypes.shape({
			memberHouseholdFosterCareEnteredDate: PropTypes.string,
			memberHouseholdFosterCareGroupMember: PropTypes.string,
			memberHouseholdFosterCareLeftDate: PropTypes.string,
			memberHouseholdMemberStillInFosterCare: PropTypes.string,
			memberHouseholdReceivingMedicaid: PropTypes.string
		})),
		memberHouseholdGroupingHasParentalControl: PropTypes.string,
		memberHouseholdHasParentalControl: PropTypes.string,
		memberHouseholdLiveOutsideHome: PropTypes.string,
		memberHouseholdLivingOutside: PropTypes.arrayOf(PropTypes.shape({
			memberHouseholdAddressLine1: PropTypes.string,
			memberHouseholdAddressLine2: PropTypes.string,
			memberHouseholdCity: PropTypes.string,
			memberHouseholdCounty: PropTypes.string,
			memberHouseholdCurrentStateName: PropTypes.string,
			memberHouseholdFullName: PropTypes.string,
			memberHouseholdZipCode: PropTypes.string
		})),
		memberHouseholdParentGuardianDetails: PropTypes.arrayOf(PropTypes.shape({
			memberHouseholdGender: PropTypes.string,
			memberHouseholdMinorDependentFullName: PropTypes.string,
			memberHouseholdParentGuardianFullName: PropTypes.string,
			memberHouseholdRetaltionshipType: PropTypes.string
		})),
		memberHouseholdParentLivingOutside: PropTypes.string,
		memberHouseholdPregnant: PropTypes.arrayOf(PropTypes.shape({
			memberHouseholdPregnantBabiesExpected: PropTypes.string,
			memberHouseholdPregnantDueDate: PropTypes.string,
			memberHouseholdPregnantMember: PropTypes.string
		})),
		memberHouseholdPrepareMealTogether: PropTypes.string,
		memberHouseholdRelationshipDetails: PropTypes.arrayOf(PropTypes.shape({
			memberHouseholdRelationshipMemberName: PropTypes.string,
			memberHouseholdRelationshipOtherMemberName: PropTypes.string,
			memberHouseholdRelationshipType: PropTypes.string
		})),
		memberHouseholdRequireWaiver: PropTypes.string,
		memberHouseholdRequireWaiverIsPregnant: PropTypes.string,
		memberHouseholdRequireWaiverMembers: PropTypes.string,
		memberHouseholdSeperteSnapUnit: PropTypes.string,
		memberHouseholdStateOfCompletion: PropTypes.string,
		middleName: PropTypes.string,
		mobileNumber: PropTypes.string,
		modesOfContact: PropTypes.shape({
			email: PropTypes.bool,
			mobileNo: PropTypes.bool
		}),
		nameOnApplicationMatchNameOnImmigrationDocument: PropTypes.string,
		nameOnApplicationMatchNameOnSocialSecurityCard: PropTypes.string,
		nameOnDocument: PropTypes.string,
		nameOnSocialSecurityCard: PropTypes.string,
		nonCitizenDocumentation: PropTypes.string,
		otherNames: PropTypes.arrayOf(PropTypes.string),
		prefSpokenLang: PropTypes.string,
		prefWrittenLang: PropTypes.string,
		race: PropTypes.string,
		reasonForNotProvideSSN: PropTypes.string,
		showCountryYouWereBorn: PropTypes.bool,
		showEligibleImmigrationStatus: PropTypes.bool,
		showImmigrationDocumentationFields: PropTypes.bool,
		showMemberHouseholdAmericanIndianAlaskanNativeDetailsSection: PropTypes.bool,
		showMemberHouseholdBlindDisabledMembers: PropTypes.bool,
		showMemberHouseholdFosterCareDetailsSection: PropTypes.bool,
		showMemberHouseholdGroupingHasParentalControl: PropTypes.bool,
		showMemberHouseholdGroupingNotFullTimeResident: PropTypes.bool,
		showMemberHouseholdLivingOutsideHomeSection: PropTypes.bool,
		showMemberHouseholdParentGuardianDetailsSection: PropTypes.bool,
		showMemberHouseholdPregnantSection: PropTypes.bool,
		showMemberHouseholdRequireWaiverMembers: PropTypes.bool,
		showSnapESignatureDate: PropTypes.bool,
		showAddressSuggestionsModal: PropTypes.bool,
		showNameOnApplicationMatchNameOnSocialSecurityCard: PropTypes.bool,
		showReasonForNotProvideSSN: PropTypes.bool,
		showSSNField: PropTypes.bool,
		showSponsorForYourImmigrationFields: PropTypes.bool,
		showTypeOfPersonHelpingYouCompleteTheApplication: PropTypes.bool,
		sizeOfHouseholdExcludingYou: PropTypes.string,
		snapAgreeTermsAndConditions: PropTypes.arrayOf(PropTypes.shape({
			agree: PropTypes.bool
		})),
		snapESignature: PropTypes.string,
		snapLocation: PropTypes.string,
		someoneElseCompletingApplicationOnYourBehalf: PropTypes.string,
		sponsorAddressLine1: PropTypes.string,
		sponsorAddressLine2: PropTypes.string,
		sponsorCity: PropTypes.string,
		sponsorCompanyName: PropTypes.string,
		sponsorForYourImmigration: PropTypes.string,
		sponsorPhoneNumber: PropTypes.string,
		sponsorState: PropTypes.string,
		sponsorZipCode: PropTypes.string,
		ssn: PropTypes.string,
		ssnStatus: PropTypes.string,
		suffix: PropTypes.string,
		typeOfAddress: PropTypes.string,
		typeOfPersonHelpingYouCompleteTheApplication: PropTypes.string,
		unitedStatesCitizen: PropTypes.string,
		victimOfHumanTrafficking: PropTypes.string,
		violenceAgainstWomenAct: PropTypes.string
	}),
	onAddMoreSection: PropTypes.func,
	onClickBackButton: PropTypes.func,
	onClickNextButton: PropTypes.func,
	onClickSaveAsDraftButton: PropTypes.func,
	onClickSubmit: PropTypes.func,
	onModalButtonClick: PropTypes.func,
	onRemoveMoreSection: PropTypes.func,
	page: PropTypes.shape({
		banner: PropTypes.shape({
			paragraph: PropTypes.shape({
				text: PropTypes.string
			}),
			url: PropTypes.string
		}),
		id: PropTypes.string,
		instructions: PropTypes.shape({
			config: PropTypes.shape({
				align: PropTypes.string,
				id: PropTypes.string,
				theme: PropTypes.string
			}),
			content: PropTypes.shape({
				text: PropTypes.string
			})
		}),
		sections: PropTypes.arrayOf(PropTypes.shape({
			config: PropTypes.shape({
				align: PropTypes.string,
				id: PropTypes.string,
				theme: PropTypes.string
			}),
			content: PropTypes.shape({
				text: PropTypes.string
			})
		}))
	}),
	trackingId: PropTypes.string,
	userSelectedAddress: PropTypes.number
};

MeMyHouseholdForm.defaultProps = {
	config: {
		theme: 'theme-background-light',
		id: '',
		align: 'left',
		height: 'tall'
	},
	content: {
		pages: [
			{
				id: '',
				instructions: {
					config: {
						theme: 'theme-background-light',
						id: '',
						align: 'right'
					},
					content: {
						text: 'All fields with * are mandatory'
					}
				},
				sections: [
					{
						config: {
							theme: 'theme-background-light',
							id: '',
							align: 'left',
							height: 'tall',
							columns: 2
						},
						content: {
							headline: {
								config: {
									theme: 'theme-background-light-grey',
									id: '',
									align: 'left'
								},
								content: {
									text: 'Head of household Information',
									iconDetails: {
										alt: '',
										title: '',
										url: ''
									}
								}
							},
							fields: [
								{
									fieldType: 'input',
									dataType: 'text',
									fieldLabel: '',
									validations: [
										{
											type: 'empty',
											validationRule: '',
											errorMessage: 'Field can not be left blank'
										}
									],
									placeHolder: 'First Name',
									textAlign: 'left',
									defaultValue: '',
									hint: '',
									name: 'userId',
									isRequired: 1,
									prefix: '',
									suffix: '',
									options: [
										{
											id: '0',
											value: 'Jr.'
										},
										{
											id: '1',
											value: 'Sr.'
										},
										{
											id: '2',
											value: 'II'
										},
										{
											id: '3',
											value: 'III'
										}
									],
									minLength: '',
									maxLength: '',
									minValue: '',
									maxValue: ''
								},
								{
									fieldType: 'input',
									dataType: 'text',
									fieldLabel: '',
									validations: [
										{
											type: 'empty',
											validationRule: '',
											errorMessage: 'Field can not be left blank'
										}
									],
									placeHolder: 'Middle Name',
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
								},
								{
									fieldType: 'input',
									dataType: 'text',
									fieldLabel: '',
									validations: [
										{
											type: 'empty',
											validationRule: '',
											errorMessage: 'Field can not be left blank'
										}
									],
									placeHolder: 'Last Name',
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
								},
								{
									fieldType: 'select',
									dataType: 'text',
									fieldLabel: '',
									validations: [
										{}
									],
									placeHolder: 'Suffix',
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
							]
						}
					}
				]
			}
		]
	},
	className: ''
};
