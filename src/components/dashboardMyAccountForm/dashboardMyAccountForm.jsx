/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Col, Container, Row, Card } from 'react-bootstrap';
import htmlToReact from 'html-to-react';
import { Link } from 'react-router-dom';
import * as constants from "../../containers/wizard/commonConstant";

import './dashboardMyAccountForm.less';

const DashboardMyAccountForm = (props) => {
	const { config, content, componentState } = props;
	const { pages, securityQuestions } = content;
	const htmlToReactParser = new htmlToReact.Parser();

	const headlineFields = {};
	if (pages && pages.length) {
		pages[0].headline.content.fields.forEach(field => {
			let fieldValue = '';
			if (componentState.retrieveData) {
				if (field.fieldName === 'userName') {
					fieldValue = componentState.retrieveData.firstName + ' ' + componentState.retrieveData.lastName;
				} else {
					fieldValue = componentState.retrieveData[field.fieldName] ? componentState.retrieveData[field.fieldName] : '';
				}
			}
			headlineFields[field.fieldName] = {
				...field,
				fieldValue: fieldValue
			};
		});
		//console.log('headlineFields : ' + JSON.stringify(headlineFields));
	}
	const renderMyAccount = (subSection, index) => {

		return (
			<React.Fragment>
				{subSection && subSection.headline && subSection.headline.text ? (
					<Row className="subsection-header">
						<Col md={12} >
							<div className={'page-section-head d-flex justify-content-between'}>
								<span className="head-label">
									{subSection.headline.text}
								</span>
								<span>
									<Link className="custom-link d-flex"
										to={{
											pathname: subSection.headline.link.href,
											state: {
												myAccountData: componentState.retrieveData
											}
										}}
									>
										<figure>
											<img
												src={subSection.headline.link && subSection.headline.link.iconDetails ? subSection.headline.link.iconDetails.url : ''}
												alt={subSection.headline.link && subSection.headline.link.iconDetails ? subSection.headline.link.iconDetails.altText : ''}
											/>
										</figure>
										<span>
											{subSection.headline.link.text}
										</span>
									</Link>
								</span>
							</div>
						</Col>
					</Row>
				) : null}
				<Row>
					<ul className="section-list col-12 mb-0">
						{getMyAccountInfo(subSection)}
					</ul>
				</Row>
			</React.Fragment>
		);
	};
	//{htmlToReactParser.parse(question.answer)}
	/* istanbul ignore next */
	const getMyAccountInfo = (subSection) => {
		return subSection.fields.map((field, fieldIndex) => {
			if (subSection.name === 'securityQuestionsInfo') {
				if (field.fieldType.toLowerCase() === 'label' && componentState.retrieveData) {
					const questions = componentState.retrieveData[field.fieldName] ? componentState.retrieveData[field.fieldName] : '';
					if (questions && questions.length) {
						/* istanbul ignore next */
						return questions.map((question, questionIndex) => {
							const questionId = typeof question.questionId === 'number' ? 'q' + question.questionId : question.questionId;
							const securityQuestion = securityQuestions ? securityQuestions.filter(securityQuestion => securityQuestion.value === questionId) : [];
							return (
								<li className="row no-gutters" key={`${fieldIndex}-${questionIndex}`}>
									<Col className="fieldLabel pr-3" md={6}>{htmlToReactParser.parse(securityQuestion.length ? securityQuestion[0].title : '')}</Col>
									<Col className="fieldValue" md={6}>********</Col>
								</li>
							);
						});
					}
					return null;
				}
			} else {
				if (field.fieldType.toLowerCase() === 'label') {
					const fieldValue = getFieldValue(subSection.name, field);
					if (!fieldValue) return null;
					return (
						<li className="row no-gutters" key={fieldIndex}>
							<Col className="fieldLabel pr-3" md={6}>{htmlToReactParser.parse(field.fieldLabel)}</Col>
							<Col className="fieldValue" md={6}>{htmlToReactParser.parse(fieldValue)}</Col>
						</li>
					);
				}
			}
		});
	};
/* istanbul ignore next */
	const getFieldValue = (elemName, field) => {
		const fieldName = field.fieldName;
		let fieldValue = '';
		switch (elemName) {
			case 'personalInfo':
				if (fieldName === 'contactMode') {
					if (componentState.retrieveData) {
						const contactMode = componentState.retrieveData[fieldName] ? componentState.retrieveData[fieldName] : '';
						if (contactMode) {
							const subFields = field.subFields ? field.subFields : [];
							const contactModeVal = [];

							Object.keys(contactMode).forEach(key => {
								if (contactMode[key]) {
									if (contactMode[key] === true || contactMode[key].toUpperCase() === 'YES') {
										// if(key === constants.mobileNumber) {
										// 	key = constants.phoneNumber
										// }
										const contactModeLabel = subFields.filter(subField => subField.fieldName === key);
										if (contactModeLabel.length) {
											contactModeVal.push(contactModeLabel[0].fieldValue);
										}
									}
								}
							});
							fieldValue = contactModeVal.join(', ');
						}
					} else {
						/* istanbul ignore next */
						fieldValue = '';
					}
				} else {
					if (componentState.retrieveData) {
						fieldValue = componentState.retrieveData[fieldName] ? componentState.retrieveData[fieldName] : '';
					} else {
						/* istanbul ignore next */
						fieldValue = '';
					}
				}
				break;
			/* istanbul ignore next */
			case 'securityQuestionsInfo':
				break;
			/* istanbul ignore next */
			default:
				if (componentState.retrieveData) {
					fieldValue = componentState.retrieveData[fieldName] ? componentState.retrieveData[fieldName] : '';
				} else {
					fieldValue = '';
				}
		}
		return fieldValue;
	};

	/* istanbul ignore next */
	const getFormattedDate = (date) => {
		if (date) {
			const tempDate = date.trim().split(' ');
			const time = tempDate[1];
			let dateOnly = tempDate[0].split('-');
			dateOnly = [dateOnly[0], dateOnly[1], dateOnly[2]].join('-');
			date = dateOnly + 'T' + time;
		}
		const d = date ? new Date(date) : new Date;
		Number.prototype.padLeft = function (base, chr) {
			const len = (String(base || 10).length - String(this).length) + 1;
			return len > 0 ? new Array(len).join(chr || '0') + this : this;
		};
		const dformat = [(d.getMonth() + 1).padLeft(),
		d.getDate().padLeft(),
		d.getFullYear()].join('/') +
			' ' +
			[d.getHours().padLeft() > 12 ? d.getHours().padLeft() - 12 : d.getHours().padLeft(),
			d.getMinutes().padLeft()].join(':')
			+ [d.getHours().padLeft() > 12 ? ' PM' : ' AM'];
		return dformat;
	};

	return (
		<section className={`${config.theme ||
			'theme-background-light-grey'} py-3 py-md-5`}
		>
			<Container
				className="pb-3"
				id={config.id || ''}
			>
				<Row className="mb-3 justify-content-center">
					<Col md={{ span: 10 }}>
						<Card className="my-account-wrap section-style">
							<Card.Header>
								<Card.Title
									className="mb-0 d-flex justify-content-md-between flex-column flex-md-row"
								>
									<div className="d-flex flex-column userInfo">
										<div className="userName header-row">{headlineFields && headlineFields.userName ? headlineFields.userName.fieldValue : ''}</div>
										<div className="header-row">{headlineFields && headlineFields.userId ? headlineFields.userId.fieldLabel : ''} : <span className="userId">{headlineFields.userId.fieldValue}</span></div>
									</div>
									<div className="d-flex flex-column text-md-right">
										{
											(headlineFields.lastUpdatedDate && headlineFields.lastUpdatedDate.fieldValue && headlineFields.lastUpdatedDate.fieldValue !== '') ? <div className="header-row">{headlineFields.lastUpdatedDate.fieldLabel} : <span>{getFormattedDate(headlineFields.lastUpdatedDate.fieldValue)}</span></div> : ''
										}
										<Link className={'forgot-link custom-link header-row'} to={headlineFields.updatePasswordLink.link.href}>{headlineFields.updatePasswordLink.link.text}</Link>
									</div>
								</Card.Title>
							</Card.Header>
							<Card.Body>
								{pages && pages.length && pages[0].sections ? pages[0].sections.map((section, index) => {
									return (
										<React.Fragment key={`${section.id}-${index}`}>
											{section.subSections.map((subSection, index) => {
												return (
													<React.Fragment key={`${subSection.id}-${index}`}>
														{renderMyAccount(subSection, index)}
													</React.Fragment>
												);
											})}
										</React.Fragment>
									);
								}) : ''}
							</Card.Body>
						</Card>
					</Col>
				</Row>
			</Container>
		</section>
	);
};

DashboardMyAccountForm.propTypes = {
	componentState: PropTypes.object, config: PropTypes.shape({
		id: PropTypes.string,
		align: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		]),
		height: PropTypes.oneOf(['short', 'tall', 'medium'])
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
				headline: PropTypes.shape({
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
						height: PropTypes.oneOf(['short', 'tall', 'medium'])
					}),
					content: PropTypes.shape({
						text: PropTypes.string,
						fields: PropTypes.arrayOf(
							PropTypes.shape({
								fieldType: PropTypes.string,
								fieldName: PropTypes.string,
								fieldLabel: PropTypes.string,
								fieldValue: PropTypes.string,
								align: PropTypes.string,
								link: PropTypes.shape({
									id: PropTypes.string,
									href: PropTypes.string,
									name: PropTypes.string,
									text: PropTypes.string,
									target: PropTypes.string
								})
							})
						)
					})
				}),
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
										subFields: PropTypes.arrayOf(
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
		securityQuestions: PropTypes.arrayOf(
			PropTypes.shape({
				title: PropTypes.string,
				value: PropTypes.string
			})
		)
	})
};
export default DashboardMyAccountForm;
