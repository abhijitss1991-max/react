/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import { Col, Container, Row, Form, Button } from 'react-bootstrap';
import * as types from '../../constants/inputTypes';

import './voterRegister.less';
import DisclaimerHolder from '../disclaimerHolder/disclaimerHolder';
import FormInput from '../materialUI/formInput/formInput';
import FormCheckbox from '../materialUI/formCheckbox/formCheckbox';
import { Link } from 'react-router-dom';
import FormRadio from '../materialUI/formRadio/formRadio';
import CustomModal from '../modal/customModal';
import FormHelperText from '@material-ui/core/FormHelperText';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import Storage from '../../utils/storage';
import CONFIG from '../../config/index';

const VoterRegister = (props) => {
	const { formDataSet, handleChange, content, meMyHouseholdFormData, errors } = props;
	const { pages, controls } = content;
	const htmlToReactParser = new htmlToReact.Parser();

	const getFormFields = (field, index, fieldLength) => {
		/* istanbul ignore next */
		switch (field.fieldType.toUpperCase()) {
			case types.INPUT:
				return (
					<Form.Group
						key={index}
						as={Col}
						className={'input-root'}
						md={+fieldLength ? Math.round(12 / +fieldLength) : 12}
					>
						<FormInput
							field={field}
							fieldError={false}
							errorMessage={''}
							formData={formDataSet ? formDataSet[field.name] : ''}
							showPassword={false}
							handleChange={handleChange}
						/>
					</Form.Group>
				);
			case types.CHECKBOX:
				return (
					<Form.Group key={index} as={Col} className={'col-12 pl-0'}>
						<FormCheckbox
							field={field}
							fieldError={false}
							isFormSubmited={false}
							formData={formDataSet ? formDataSet[field.name] : ''}
							handleChange={handleChange}
						/>
					</Form.Group>
				);
			case types.RADIO:
				return (
					<Form.Group key={index} as={Col} className={'col-12 radio-root'}>
						<FormRadio
							field={field}
							fieldError={false}
							isFormSubmited={false}
							formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : props[field.name]}
							handleChange={handleChange}
							isRequired={field.isRequired}
						/>
						{
							errors && errors[field.name] ? (
								<FormHelperText className="Mui-error">
									<span className="mr-2">
										{errors[field.name]}
									</span>
									{/* <span>
									<img src="/src/resources/images/error_icon.png" alt={''} />
								</span> */}
								</FormHelperText>
							)
								: ''
						}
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
						<span className="details-label">{field.fieldLabel}</span>
						<Form.Label>{htmlToReactParser.parse(field.defaultValue)}</Form.Label>
					</Form.Group>
				);
			case types.LINK:
				if (field.defaultValue) {
					return (
						<a className="custom-link" href={field.href} target={(field.href !== '' && field.href !== '#') ? '_blank' : ''}>
							{field.defaultValue}
						</a>
					)
				} else {
					return null;
				}
			default:
				return null;
		}
	};

	const getSurveyRadioGroup = (surveyModalFields) => {
		return surveyModalFields.map((Field, FieldIndex) => {
			return (
				<React.Fragment key={FieldIndex}>
					{getFormFields(Field, FieldIndex, surveyModalFields.length)}
				</React.Fragment>
			);
		})
	};

	const renderSurveyModal = () => {
		return (
			<CustomModal
				{...props.content.modal[0]}
				form={() => { return getSurveyRadioGroup(props.content.surveyModalFields); }}
				size={'md'}
				show={props.showSurveyModal}
				onHide={props.onHandleClose}
				onModalButtonClick={props.onSurveyModalButtonClick}
				removeModalButtonFocus={true} />
		);
	}

	const renderWarningModal = () => {
		return (
			<CustomModal
				title=""
				paragraph={ERROR_MESSAGES[(Storage.getItem('defaultLangCode')) ? /* istanbul ignore next */Storage.getItem('defaultLangCode') : CONFIG.defaultLang]}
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
				show={props.showWarningModal}
				onHide={props.onHandleClose}
				onModalButtonClick={props.onHandleClose} />
		);
	}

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
			} else if (field.fieldType.toLowerCase() === 'benefitsinfo') {
				return (
					<ul key={`${subSectionIndex}-${fieldIndex}`} className="benefits-list list-unstyled row my-3">
						{field.benefits.items.map((item, index) => {
							return (
								<React.Fragment key={`benefits-${index}`}>
									{item.id && item.text ? (
										<li className={'benefits-list-item d-flex col-md-6'}>
											<figure>
												<img src={item.iconDetails.url} alt={item.iconDetails.altText} />
											</figure>
											<span>{item.text}</span>
										</li>
									) : (
											''
										)}
								</React.Fragment>
							);
						})}
					</ul>
				);
			} else if (field.fieldType.toLowerCase() === 'formfields') {
				return (
					<Row key={`${subSectionIndex}-${fieldIndex}`} className="mb-0">
						{field.subFields.map((subField, subFieldIndex) => {
							/* istanbul ignore next */
							if (((formDataSet && formDataSet.isRegisteredVote && formDataSet.isRegisteredVote.toLowerCase() === 'yes') || (formDataSet && !formDataSet.isRegisteredVote)) &&
								subField.name === 'goingToRegister') return null;
							return (
								<React.Fragment key={subFieldIndex}>
									{getFormFields(subField, subFieldIndex, field.subFields.length)}
								</React.Fragment>
							);
						})}
					</Row>
				);
			} else if (
				/* istanbul ignore next */
				field.fieldType.toLowerCase() === 'infoparagraph'
				&&
				(formDataSet && formDataSet.goingToRegister && formDataSet.goingToRegister.toLowerCase() === 'yes' && formDataSet.isRegisteredVote && formDataSet.isRegisteredVote.toLowerCase() === 'no')
			) {
				/* istanbul ignore next */
				return (
					<Row key={`${subSectionIndex}-${fieldIndex}`} className="mb-0">
						<Col>
							<div className="infoparagraph">
								{field.subFields.map((subField, subFieldIndex) => {
									const defaultValueArr = subField.defaultValue
										? subField.defaultValue.split('*#')
										: [];
									if (defaultValueArr.length) {
										return (
											<div
												key={subFieldIndex}
												className={`text-md-${subField.textAlign} text-center`}
											>
												<label className="form-label">
													{htmlToReactParser.parse(defaultValueArr[0])}
													{defaultValueArr.length > 1 ? subField.fieldType.toLowerCase() ===
														'link' ? (
															<a className="custom-link" href={subField.href} target={(subField.href !== '' && subField.href !== '#') ? '_blank' : ''}>
																{defaultValueArr[1]}
															</a>
														) : (
															<label className="form-label-phone">{defaultValueArr[1]}</label>
														) : null}
												</label>
											</div>
										);
									}
								})}
							</div>
						</Col>
					</Row>
				);
			}
		});
	};

	const getHatchText = (control) => {
		/* istanbul ignore next */
		return control.content.hatchText && meMyHouseholdFormData.lastSaved ? (
			<div className="meMyHousehold-controls-hatchText">
				{control.content.hatchText}
				{meMyHouseholdFormData.lastSaved}
			</div>
		) : null;
	};

	const getButtonDetails = (control) => {
		if (control.className === 'nextButton') {
			return (
				<Col md={{ span: 12 }} className={`btn-${control.className} my-3 d-flex justify-content-center`}>
					<Button
						/* istanbul ignore next */
						onClick={(e) => props.onClickBackToHomeButton(e)}
						variant={control.config.theme}
						className={control.className}
						disabled={false}
					>
						{control.content.text.toUpperCase()}
					</Button>
					{getHatchText(control)}
				</Col>
			);
		}
		return null;
	};

	return (
		<div className="voter-registration-container">
			<Container fluid="true">
				{pages[0].sections.map((section, sectionIndex) => {
					return (
						<React.Fragment key={`${section.id}-${sectionIndex}`}>
							{section.headline.text ? (
								/* istanbul ignore next */
								<Row className="section-header">
									<Col md={12}>
										<div className={'page-head'}>{section.headline.text}</div>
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
				{controls.length ? (
					<Row className="meMyHousehold-controls my-3 d-flex flex-column-reverse flex-md-row">
						{controls.map((control, key) => {
							return <React.Fragment key={key}>{getButtonDetails(control)}</React.Fragment>;
						})}
					</Row>
				) : (
						''
					)}
				{content.modal[0] ? renderSurveyModal() : ''}
				{renderWarningModal()}
			</Container>
		</div>
	);
};

VoterRegister.propTypes = {
	surveyModalFields: PropTypes.shape({
		options: PropTypes.arrayOf(PropTypes.any)
	}),
	formDataSet: PropTypes.object,
	handleChange: PropTypes.func.isRequired,
	onClickBackToHomeButton: PropTypes.func.isRequired,
	currentPageIndex: PropTypes.number,
	meMyHouseholdFormData: PropTypes.shape({
		lastSaved: PropTypes.string
	}),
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
														value: PropTypes.string.isRequired,
														title: PropTypes.string.isRequired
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
export default VoterRegister;
