/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import { Col, Container, Row, Card, Form, Button } from 'react-bootstrap';
import * as types from '../../constants/inputTypes';

import './submitApp.less';
import DisclaimerHolder from '../disclaimerHolder/disclaimerHolder';
import CustomModal from '../modal/customModal';
import FormInput from '../materialUI/formInput/formInput';
import FormControl from '@material-ui/core/FormControl';
import { FormControlLabel, Checkbox, FormHelperText } from '@material-ui/core';

const SubmitApp = (props) => {
	const { componentState, handleChange, content, currentPageIndex, handleBlur, signatureDate } = props;
	const { pages, controls } = content;
	const { formDataSet, formErrors, isFormSubmited } = componentState;
	const htmlToReactParser = new htmlToReact.Parser();

	const getFormFields = (field, index, fieldLength) => {
		switch (field.fieldType.toUpperCase()) {
		case types.INPUT:
			return (
				<Form.Group
					key={index}
					as={Col}
					className={'input-root'}
					md={+fieldLength ? Math.round(10 / +fieldLength) : 12}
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
						showPassword={false}
						handleChange={/* istanbul ignore next */(e) => handleChange(e, field)}
						handleBlur={handleBlur}
					/>
				</Form.Group>
			);
		case types.CHECKBOX:
			return (
				<Form.Group
					key={index}
					as={Col}
					className={'col-12 pl-0 checkbox-root'}
				>
					<FormControl
						fullWidth
						key={`${field.name}-${index}`}
						required={field.isRequired ? true : false}
						error={
							formErrors && !formErrors[field.name].isValid && (formErrors[field.name].isTouched || isFormSubmited)
						}
					>
						<FormControlLabel
							className="mb-0 mr-0"
							control={
								<Checkbox
									required={field.isRequired ? true : false}
									color="primary"
									name={field.name}
									value={formDataSet ? formDataSet[field.name] : false}
									checked={formDataSet ? !!formDataSet[field.name] : false}
									onChange={handleChange}
								/>
							}
							label={htmlToReactParser.parse(field.fieldLabel)}
						/>
						{
							formErrors && !formErrors[field.name].isValid && (formErrors[field.name].isTouched || isFormSubmited) ? (
								<FormHelperText className="mb-0 d-flex justify-content-between">
									<span>
										{formErrors && formErrors[field.name].activeValidator.errorMessage}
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
		case types.PARAGRAPH:
			return (
				<Form.Group
					key={index}
					as={Col}
					md={12}
					className={`text-md-${field.textAlign} text-center p-root`}
				>
					<span className="details-label">
						{field.fieldLabel}
					</span>
					<Form.Label>
						{signatureDate ? getFormattedSignatureDate(signatureDate) : ''}
					</Form.Label>
				</Form.Group>
			);
		default:
			/* istanbul ignore next */
			return null;
		}
	};

	const getSubSection = (subSection, subSectionIndex) => {
		return subSection.fields.map((field, fieldIndex) => {
			if (field.fieldType.toLowerCase() === 'disclaimer') {
				return (
					<Row key={`${subSectionIndex}-${fieldIndex}`}>
						<ul className="section-list col-12">
							<DisclaimerHolder {...field} fieldIndex={fieldIndex} />
						</ul>
					</Row>
				);
			} else if (field.fieldType.toLowerCase() === 'formfields') {
				return (
					<Row key={`${subSectionIndex}-${fieldIndex}`} className="mb-0">
						{field.subFields.map((subField, subFieldIndex) => (
							<React.Fragment key={subFieldIndex}>
								{getFormFields(subField, subFieldIndex, field.subFields.length)}
							</React.Fragment>
						))}
					</Row>
				);
			} else if (field.fieldType.toLowerCase() === 'paragraph') {
				return (
					<Row key={`${subSectionIndex}-${fieldIndex}`} className="mb-0">
						{field.subFields.map((subField, subFieldIndex) => (
							<React.Fragment key={subFieldIndex}>
								{getFormFields(subField, subFieldIndex, field.subFields.length)}
							</React.Fragment>
						))}
					</Row>
				);
			} else if (field.fieldType.toLowerCase() === 'scrollbox') {
				return (
					<Row key={`${subSectionIndex}-${fieldIndex}`} className="mb-3">
						<Col
							md={12}
							className="scrollbox-root"
						>
							<Card className="scrollbox-card">
								<Card.Body className="custom-container">
									{field.subFields.map((subField, subFieldIndex) => {
										if (!componentState.isApplicableTANFAndSNAF && componentState.TANFAndSNAF.includes(subField.name))
											return null;
										return (<React.Fragment key={subFieldIndex}>
											{getFormFields(subField, subFieldIndex, field.subFields.length)}
										</React.Fragment>);
									})}
								</Card.Body>
							</Card>
						</Col>
					</Row>
				);
			}
		});
	};

	const getHatchText = (control) => {
		return control.className === 'saveAsDraftButton' && control.content.hatchText && componentState.lastSaved ? (
			<div className='meMyHousehold-controls-hatchText'>
				{control.content.hatchText}{getFormattedDate(componentState.lastSaved)}
			</div>) : null;
	};

	const getButtonDetails = (control) => {
		if (control.className === 'saveAsDraftButton') {
			return (
				<div
					className={`btn-${control.className} my-3 pr-md-3 mr-md-auto`}>
					<Button
						onClick={/* istanbul ignore next */(e) => props.onClicksaveAsDraftButton(e)}
						variant={control.config.theme}
						className={`${control.className} btn-wrap-text`}
						disabled={false}
					>
						{control.content.text.toUpperCase()}
					</Button>
					{getHatchText(control)}
				</div>
			);
		} else if (control.className === 'backButton') {
			return (
				<div
					className={`btn-${control.className} my-3 px-md-3`}>
					<Button
						onClick={/* istanbul ignore next */(e) => props.onClickBackButton(e)}
						variant={control.config.theme}
						className={+currentPageIndex < 1 ? `btn-disabled ${control.className} btn-block btn-wrap-text` : `${control.className} btn-block btn-wrap-text`}
						disabled={+currentPageIndex < 1 ? true : false}
					>
						{control.content.text.toUpperCase()}
					</Button>
					{getHatchText(control)}
				</div>
			);
		} else if (control.className === 'nextButton') {
			return (
				<div
					className={`btn-${control.className} my-3 pl-md-3`}>
					<Button
						onClick={/* istanbul ignore next */(e) => props.onClickNextButton(e)}
						variant={control.config.theme}
						className={`${control.className} btn-block btn-wrap-text`}
						disabled={false}
					>
						{control.content.text.toUpperCase()}
					</Button>
					{getHatchText(control)}
				</div>
			);
		}
	/* istanbul ignore next */
		return null;
	};
/* istanbul ignore next */
	const getFormattedDate = (date) => {
		if (date) {
			const tempDate = date.trim().split(' ');
			const time = tempDate[1];
			let dateOnly = tempDate[0].split('-');
			dateOnly = [dateOnly[2], dateOnly[0], dateOnly[1]].join('-');
			date = dateOnly + ' ' + time;
		}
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
/* istanbul ignore next */
	const getFormattedSignatureDate = (date) => {
		const d = date ? new Date(date) : new Date;
		let tail = '';
		const D = [d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCFullYear()];
		const T = [d.getUTCHours(), d.getUTCMinutes()];
		if (+T[0] > 12) {
			T[0] -= 12;
			tail = ' PM';
		}
		else tail = ' AM';
		let i = 3;
		while (i) {
			--i;
			if (D[i] < 10) D[i] = '0' + D[i];
			if (T[i] < 10) T[i] = '0' + T[i];
		}
		return D.join('/') + ', ' + T.join(':') + tail;
	};
/* istanbul ignore next */
	const renderShowSubmitApplicationShowSaveAsDraftModal = () => {
		return (
			<CustomModal
				{...props.content.applicationDataDrafSavedSuccessfulModal}
				show={props.showSubmitApplicationShowSaveAsDraftModal}
				onHide={props.hideSubmitApplicationShowSaveAsDraftModal}
				onModalButtonClick={() => props.submitApplicationSaveAsDraftModalOnClick()}
				secondaryButton={null} />
		);
	};

	return (
		<div className="submit-app-container">
			<Container fluid="true">
				{pages[0].sections.map((section, sectionIndex) => {
					return (
						<React.Fragment key={`${section.id}-${sectionIndex}`}>
							{section.headline.text ? (
								<Row className="section-header">
									<Col md={12}>
										<div className={'page-head'}>
											{section.headline.text}
										</div>
									</Col>
								</Row>
							) : null}
							{section.subSections.map((subSection, subSectionIndex) => (
								<React.Fragment key={subSectionIndex}>
									{getSubSection(subSection, subSectionIndex)}
								</React.Fragment>
							))}
						</React.Fragment>
					);
				})}
				{controls.length ?
					<Row className='meMyHousehold-controls'>
						<Col md={12}>
							<div className='my-3 d-flex flex-column-reverse flex-md-row align-items-md-center'>
								{controls.map((control, key) => {
									return (
										<React.Fragment key={key}>{getButtonDetails(control)}</React.Fragment>
									);
								})}
							</div>
						</Col>
					</Row> : ''
				}
			</Container>
			{props.showSubmitApplicationShowSaveAsDraftModal && renderShowSubmitApplicationShowSaveAsDraftModal()}
		</div>
	);
};

SubmitApp.propTypes = {
	signatureDate: PropTypes.string,
	componentState: PropTypes.object,
	handleChange: PropTypes.func.isRequired,
	handleBlur: PropTypes.func.isRequired,
	onClicksaveAsDraftButton: PropTypes.func.isRequired,
	onClickBackButton: PropTypes.func.isRequired,
	onClickNextButton: PropTypes.func.isRequired,
	currentPageIndex: PropTypes.number,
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
		),
		controls: PropTypes.arrayOf(
			PropTypes.shape({
				config: PropTypes.shape({
					theme: PropTypes.string
				}),
				content: PropTypes.shape({
					text: PropTypes.string,
					hatchText: PropTypes.string
				}),
				className: PropTypes.string
			})
		)
	})
};
export default SubmitApp;
