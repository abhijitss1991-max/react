/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import { Col, Container, Row, Button, Form } from 'react-bootstrap';

import './whatNextComponent.less';
import Video from '../video/video';
import CustomModal from '../modal/customModal';
import * as types from '../../constants/inputTypes';
import FormRadio from '../materialUI/formRadio/formRadio';
import FormHelperText from '@material-ui/core/FormHelperText';
import Storage from '../../utils/storage';

const WhatNextComponent = (props) => {
	const { content, meMyHouseholdFormData, handleChange } = props;
	const { pages, controls } = content;
	const htmlToReactParser = new htmlToReact.Parser();

	const getSubSectionContent = (subSection, subSectionIndex) => {
		return subSection.fields.map((field, fieldIndex) => {
			if (field.fieldType.toLowerCase() === 'image') {
				return (
					<img
						key={`${subSectionIndex}-${fieldIndex}`}
						src={field.iconDetails.url}
						className="align-self-start mb-3 mr-md-3"
						alt={field.iconDetails.altText}
					/>
				);
			} else if (field.fieldType.toLowerCase() === 'video') {
				return (
					<Row key={`${subSectionIndex}-${fieldIndex}`} className="ml-md-3 mt-3 mt-md-0">
						<Col md={{ span: 12 }} className="thumbnail">
							{field.thumbnail && field.thumbnail.url &&
								field.iconDetails.url &&
								<React.Fragment>
									<img
										src={field.thumbnail.url || ''}
										alt={field.thumbnail.altText || ''}
									/>

									<a
										className="play-button"
										href={field.iconDetails.url}
										target="_blank"
									><span className="d-none">play</span></a>
								</React.Fragment>
							}
						</Col>
					</Row>
				);
			} else if (field.fieldType.toLowerCase() === 'paragraph') {
				return (
					<div key={`${subSectionIndex}-${fieldIndex}`} className="media-body">
						{htmlToReactParser.parse(field.fieldValue)}
					</div>
				);
			}
		});
	};
	const getSubSectionSuccessInfo = (subSection, subSectionIndex) => {
		return subSection.fields.map((field, fieldIndex) => {
			if (field.fieldType.toLowerCase() === 'image') {
				return (
					<img
						key={`${subSectionIndex}-${fieldIndex}`}
						src={field.iconDetails.url}
						className="align-self-center mr-3"
						alt={field.iconDetails.altText}
					/>
				);
			} else if (field.fieldType.toLowerCase() === 'header') {
				return (
					<span key={`${subSectionIndex}-${fieldIndex}`} className="header-style">
						{htmlToReactParser.parse(field.fieldValue)}
					</span>
				);
			} else if (field.fieldType.toLowerCase() === 'paragraph') {
				return (
					<span key={`${subSectionIndex}-${fieldIndex}`} className="content-style">
						{htmlToReactParser.parse(field.fieldValue)}
					</span>
				);
			} else if (field.fieldType.toLowerCase() === 'description') {
				return (
					<span key={`${subSectionIndex}-${fieldIndex}`} className="desc-style">
						{htmlToReactParser.parse(field.fieldValue)}
					</span>
				);
			}
		});
	};

	const getHatchText = (control) => {
		return control.content.hatchText && meMyHouseholdFormData.lastSaved ? (
			<div className="meMyHousehold-controls-hatchText">
				{control.content.hatchText}
				{meMyHouseholdFormData.lastSaved}
			</div>
		) : null;
	};

	const calculateMonths = () => {
		let voterRegdate = Storage.getItem('voterRegistrationDate');
		voterRegdate = new Date(voterRegdate);
		const currentDate = new Date();
		const diffInTime = currentDate.getTime() - voterRegdate.getTime();
		const diffInMonths = diffInTime / (1000 * 3600 * 24 * 30);
		return diffInMonths;
	}

	const getFormFields = (field, index, fieldLength) => {
		switch (field.fieldType.toUpperCase()) {
			case types.RADIO:
				return (
					<Form.Group key={index} as={Col} className={'col-12 radio-root'}>
						<FormRadio
							field={field}
							fieldError={false}
							isFormSubmited={false}
							formData={props[field.name]}
							handleChange={handleChange}
						/>
					</Form.Group>
				);
			case types.LINK:
				if (field.defaultValue) {
					return (
						<a className="custom-link" href={field.href} target={(field.href !== '' && field.href !== '#') ? '_blank' : ''}>
							{field.defaultValue}
						</a>
					);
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

	const getButtonDetails = (control) => {

		const diffInMonths = calculateMonths();

		if (control.className === 'backToHome' && (Storage.getItem('voterRegistrationInd') && Storage.getItem('voterRegistrationInd').toUpperCase() === 'YES' && diffInMonths <= 24)) {
			return (
				<Col
					md={{ span: 12 }}
					className={`btn-${control.className} my-3 d-flex justify-content-center justify-content-md-end`}
				>

					<Button className="ripple"
						variant={'dark'}
						onClick={(e) => props.onClickBackToHomeButton(e)}
						className={control.className}
						disabled={false}>
						{control.content.text.toUpperCase()}
					</Button>

					{getHatchText(control)}
				</Col>
			);
		}

		if (control.className === 'nextButton' && (Storage.getItem('voterRegistrationInd').toUpperCase() !== 'YES' || (Storage.getItem('voterRegistrationInd').toUpperCase() === 'YES' && diffInMonths > 24))) {
			return (
				<Col
					md={{ span: 12 }}
					className={`btn-${control.className} my-3 d-flex justify-content-center justify-content-md-end`}
				>
					<Button className="ripple"
						onClick={(e) => props.onClickNextButton(e)}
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
		<div className="what-next-container">
			<Container fluid="true">
				{pages[0].sections.map((section, sectionIndex) => {
					return (
						<React.Fragment key={`${section.id}-${sectionIndex}`}>
							{section.headline.text ? (
								<Row className="section-header">
									<Col md={12}>
										<div className={'page-head'}>{section.headline.text}</div>
									</Col>
								</Row>
							) : null}
							{section.subSections.map((subSection, subSectionIndex) => (
								<React.Fragment key={subSectionIndex}>
									<Row className="sub-section-header">
										<Col md={12}>
											<div className={'page-head'}>
												{subSection.headline.text &&
													<a className="custom-section-head-link" href={subSection.headline.href} target={(subSection.href !== '' && subSection.href !== '#') ? '_blank' : ''}>
														{subSection.headline.text}
													</a>
												}
											</div>
										</Col>
									</Row>
									{subSection.sectionType.toLowerCase() === 'content' ? (
										<Row className="sub-section-body">
											<Col md={12}>
												<div className="media page-body">
													{getSubSectionContent(subSection, subSectionIndex)}
												</div>
											</Col>
										</Row>
									) : null}
									{subSection.sectionType.toLowerCase() === 'successinfo' ? (
										<Row className="sub-section-body">
											<Col md={12}>
												<div className="d-flex flex-column align-items-center successinfo-container py-4">
													{getSubSectionSuccessInfo(subSection, subSectionIndex)}
												</div>
											</Col>
										</Row>
									) : null}
								</React.Fragment>
							))}
						</React.Fragment>
					);
				})}
				{controls.length ? (
					<Row className="meMyHousehold-controls my-3">
						{controls.map((control, key) => {
							return <React.Fragment key={key}>{getButtonDetails(control)}</React.Fragment>;
						})}
					</Row>
				) : (
						''
					)}
				{content.modal[0] ? renderSurveyModal() : ''}
			</Container>
		</div>
	);
};

WhatNextComponent.propTypes = {
	onClickNextButton: PropTypes.func.isRequired,
	onClickBackToHomeButton: PropTypes.func.isRequired,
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
export default WhatNextComponent;
