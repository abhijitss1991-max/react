/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Row, Col, Card } from 'react-bootstrap';
import htmlToReact from 'html-to-react';

import './infoTable.less';
import CustomDataTable from '../customDataTable/customDataTable';

const InfoTable = (props) => {
	const {
		elem,
		componentState,
		country
	} = props;
	const htmlToReactParser = new htmlToReact.Parser();
	const retrieveData = componentState.retrieveData ? componentState.retrieveData[elem.name] : null;
	const getFieldValue = (elemName, fieldName) => {
		let fieldValue = '';
		switch (elemName) {
			case 'headOfhouseholdInfo':
				if (fieldName === 'name') {
					if (retrieveData) {
						const firstName = retrieveData.firstName ? retrieveData.firstName : '';
						const middleName = retrieveData.middleName ? retrieveData.middleName : '';
						const lastName = retrieveData.lastName ? retrieveData.lastName : '';
						const suffix = retrieveData.suffix ? retrieveData.suffix : ((props.householdSaveData && props.householdSaveData && props.householdSaveData.meMyHouseholdFormData && props.householdSaveData.meMyHouseholdFormData.suffix) ? props.householdSaveData.meMyHouseholdFormData.suffix : '');
						fieldValue = firstName + ' ' + (middleName ? middleName + ' ' : '') + lastName + (suffix ? ' ' + suffix : '');
					} else {
						fieldValue = '';
					}
				} else if (fieldName === 'otherNames') {
					if (retrieveData) {
						fieldValue = retrieveData[fieldName].length ? retrieveData[fieldName].join(', ') : retrieveData[fieldName];
					} else {
						fieldValue = '';
					}
				} else if (fieldName === 'dateOfBirth' || fieldName === 'applicationStartDate') {
					if (retrieveData) {
						fieldValue = retrieveData[fieldName] ? formatDate(retrieveData[fieldName]) : '';
					} else {
						fieldValue = '';
					}
				} else if (fieldName === 'homeAddress') {
					if (componentState.retrieveData && componentState.retrieveData[fieldName]) {
						const homeAddress = componentState.retrieveData[fieldName];
						const addressLine1 = homeAddress.addressLine1 ? homeAddress.addressLine1 : '';
						const addressLine2 = homeAddress.addressLine2 ? homeAddress.addressLine2 : '';
						const city = homeAddress.city ? homeAddress.city : '';
						const state = homeAddress.state ? homeAddress.state : '';
						const county = homeAddress.county ? homeAddress.county : '';
						const zipCode = homeAddress.zipCode ? homeAddress.zipCode : '';
						fieldValue = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
					} else {
						fieldValue = '';
					}
				} else if (fieldName === 'mailingAddress') {
					if (componentState.retrieveData && componentState.retrieveData[fieldName]) {
						const mailingAddress = componentState.retrieveData[fieldName];
						const addressLine1 = mailingAddress.addressLine1 ? mailingAddress.addressLine1 : '';
						const addressLine2 = mailingAddress.addressLine2 ? mailingAddress.addressLine2 : '';
						const city = mailingAddress.city ? mailingAddress.city : '';
						const state = mailingAddress.state ? mailingAddress.state : '';
						const county = mailingAddress.county ? mailingAddress.county : '';
						const zipCode = mailingAddress.zipCode ? mailingAddress.zipCode : '';
						fieldValue = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
					} else {
						fieldValue = '';
					}
				} else if (fieldName === 'modesOfContact') {
					let modesOfContact = ''
					if (retrieveData.contactYouThroughMobilePhone === 'YES') {
						modesOfContact += 'Mobile Phone,'
					}
					if (retrieveData.contactYouThroughEmail === 'YES') {
						modesOfContact += 'Email,'
					}
					fieldValue = modesOfContact.slice(0, -1);;
				} else {
					if (retrieveData) {
						fieldValue = retrieveData[fieldName] ? retrieveData[fieldName] : '';
					} else {
						fieldValue = '';
					}
				}
				break;
			case 'citizenshipInfo':
				if (componentState.retrieveData) {
					fieldValue = componentState.retrieveData.unitedStatesCitizen;
				} else {
					fieldValue = '';
				}
				break;
			case 'eligibleImmigrationStatusInfo':
				if (retrieveData) {
					if (fieldName === 'sponsorAddress') {
						const addressLine1 = retrieveData.addressLine1 ? retrieveData.addressLine1 : '';
						const addressLine2 = retrieveData.addressLine2 ? retrieveData.addressLine2 : '';
						const city = retrieveData.city ? retrieveData.city : '';
						const state = retrieveData.state ? retrieveData.state : '';
						const county = retrieveData.county ? retrieveData.county : '';
						const zipCode = retrieveData.zipCode ? retrieveData.zipCode : '';
						fieldValue = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
					} else if (fieldName === 'dateOfEntry' || fieldName === 'dateOfResidency') {
						if (retrieveData) {
							fieldValue = retrieveData[fieldName] ? formatDate(retrieveData[fieldName]) : '';
						} else {
							fieldValue = '';
						}
					} else if (fieldName === 'countryYouWereBorn') {
						const fieldVal = retrieveData[fieldName] ? retrieveData[fieldName] : '';
						const countryObj = country && country.length ? country.filter(countryElem => countryElem.value === fieldVal) : null;
						fieldValue = countryObj && countryObj.length && countryObj[0].title ? countryObj[0].title : '';
					} else {
						fieldValue = retrieveData[fieldName] ? retrieveData[fieldName] : '';
					}
				} else {
					fieldValue = '';
				}
				break;
			case 'agentsAndBrokersInfo':
				if (retrieveData) {
					if (fieldName === 'agentName') {
						const firstName = retrieveData.firstName ? retrieveData.firstName : '';
						const middleName = retrieveData.middleName ? retrieveData.middleName : '';
						const lastName = retrieveData.lastName ? retrieveData.lastName : '';
						fieldValue = firstName + ' ' + (middleName ? middleName + ' ' : '') + lastName;
					} else if (fieldName === 'agentAddress') {
						const addressLine1 = retrieveData.addressLine1 ? retrieveData.addressLine1 : '';
						const addressLine2 = retrieveData.addressLine2 ? retrieveData.addressLine2 : '';
						const city = retrieveData.city ? retrieveData.city : '';
						const state = retrieveData.state ? retrieveData.state : '';
						const county = retrieveData.county ? retrieveData.county : '';
						const zipCode = retrieveData.zipCode ? retrieveData.zipCode : '';
						fieldValue = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
					} else {
						fieldValue = retrieveData[fieldName] ? retrieveData[fieldName] : '';
					}
				} else {
					fieldValue = '';
				}
				break;
			case 'assistantInfo':
				if (retrieveData) {
					if (fieldName === 'assistantName') {
						const firstName = retrieveData.firstName ? retrieveData.firstName : '';
						const middleName = retrieveData.middleName ? retrieveData.middleName : '';
						const lastName = retrieveData.lastName ? retrieveData.lastName : '';
						fieldValue = firstName + ' ' + (middleName ? middleName + ' ' : '') + lastName;
					} else {
						fieldValue = retrieveData[fieldName] ? retrieveData[fieldName] : '';
					}
				} else {
					fieldValue = '';
				}
				break;
			case 'certifiedAppCounsillorInfo':
				if (retrieveData) {
					if (fieldName === 'counsillorName') {
						const firstName = retrieveData.firstName ? retrieveData.firstName : '';
						const middleName = retrieveData.middleName ? retrieveData.middleName : '';
						const lastName = retrieveData.lastName ? retrieveData.lastName : '';
						fieldValue = firstName + ' ' + (middleName ? middleName + ' ' : '') + lastName;
					} else if (fieldName === 'counsillorAddress') {
						const addressLine1 = retrieveData.addressLine1 ? retrieveData.addressLine1 : '';
						const addressLine2 = retrieveData.addressLine2 ? retrieveData.addressLine2 : '';
						const city = retrieveData.city ? retrieveData.city : '';
						const state = retrieveData.state ? retrieveData.state : '';
						const county = retrieveData.county ? retrieveData.county : '';
						const zipCode = retrieveData.zipCode ? retrieveData.zipCode : '';
						fieldValue = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
					} else {
						fieldValue = retrieveData[fieldName] ? retrieveData[fieldName] : '';
					}
				} else {
					fieldValue = '';
				}
				break;
			case 'authorizedRepresentative':
				if (retrieveData) {
					if (fieldName === 'representativeName') {
						const firstName = retrieveData.firstName ? retrieveData.firstName : '';
						const middleName = retrieveData.middleName ? retrieveData.middleName : '';
						const lastName = retrieveData.lastName ? retrieveData.lastName : '';
						const suffix = retrieveData.suffix ? retrieveData.suffix : '';
						fieldValue = firstName + ' ' + (middleName ? middleName + ' ' : '') + lastName + (suffix ? ' ' + suffix : '');
					} else if (fieldName === 'representativeAddress') {
						const addressLine1 = retrieveData.addressLine1 ? retrieveData.addressLine1 : '';
						const addressLine2 = retrieveData.addressLine2 ? retrieveData.addressLine2 : '';
						const city = retrieveData.city ? retrieveData.city : '';
						const state = retrieveData.state ? retrieveData.state : '';
						const county = retrieveData.county ? retrieveData.county : '';
						const zipCode = retrieveData.zipCode ? retrieveData.zipCode : '';
						fieldValue = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
					} else if (fieldName === 'date') {
						if (retrieveData) {
							fieldValue = retrieveData[fieldName] ? formatDate(retrieveData[fieldName]) : '';
						} else {
							fieldValue = '';
						}
					} else {
						fieldValue = retrieveData[fieldName] ? retrieveData[fieldName] : '';
					}
				} else {
					fieldValue = '';
				}
				break;
			default:
				if (retrieveData) {
					fieldValue = retrieveData[fieldName] ? retrieveData[fieldName] : '';
				} else {
					fieldValue = '';
				}
		}
		return fieldValue;
	};

	const getHouseholdMemberInfo = () => {
		if (retrieveData) {
			return retrieveData.map((nodeDataObj, index) => {
				const headlineTextArr = elem.headline.text ? elem.headline.text.split('*#') : [];
				const headlineText = headlineTextArr[0] + (index + 1) + headlineTextArr[1];
				return (
					<React.Fragment key={index}>
						{elem.headline.text ? (
							<Row className="subsection-header">
								<Col md={12} >
									<div className={'page-section-head d-flex justify-content-between'}>
										<span className="head-label">
											{headlineText}
										</span>
										<span>
											<span className="custom-link d-flex"
												tabIndex={0}
												onKeyUp={(e) => {
													const keyCode = e.keyCode || e.which;
													if (keyCode === 13) {
														props.onClickRedirection(e, elem.name, index);
													}
												}}
												onClick={(e) => props.onClickRedirection(e, elem.name, index)}>
												<figure>
													<img
														src={elem.headline.link.iconDetails.url}
														alt={elem.headline.link.iconDetails.altText}
													/>
												</figure>
												<span>
													{elem.headline.link.text}
												</span>
											</span>
										</span>
									</div>
								</Col>
							</Row>
						) : null}
						<Row>
							<ul className="section-list col-12 mb-0">
								{elem.fields.map((field, fieldIndex) => {
									let fieldValue = '';
									if (field.fieldName === 'name') {
										const firstName = nodeDataObj.firstName ? nodeDataObj.firstName : '';
										const middleName = nodeDataObj.middleName ? nodeDataObj.middleName : '';
										const lastName = nodeDataObj.lastName ? nodeDataObj.lastName : '';
										const suffix = nodeDataObj.suffix ? nodeDataObj.suffix : '';
										fieldValue = firstName + ' ' + (middleName ? middleName + ' ' : '') + lastName + (suffix ? ' ' + suffix : '');
									} else if (field.fieldName === 'dateOfBirth' || field.fieldName === 'dateOfEntry' || field.fieldName === 'dateOfResidency') {
										fieldValue = nodeDataObj[field.fieldName] ? formatDate(nodeDataObj[field.fieldName]) : '';
									} else if (field.fieldName === 'sponsorAddress') {
										const addressLine1 = nodeDataObj.sponsorAddressLine1 ? nodeDataObj.sponsorAddressLine1 : '';
										const addressLine2 = nodeDataObj.sponsorAddressLine2 ? nodeDataObj.sponsorAddressLine2 : '';
										const city = nodeDataObj.sponsorCity ? nodeDataObj.sponsorCity : '';
										const state = nodeDataObj.sponsorState ? nodeDataObj.sponsorState : '';
										const county = nodeDataObj.sponsorCounty ? nodeDataObj.sponsorCounty : '';
										const zipCode = nodeDataObj.sponsorZipCode ? nodeDataObj.sponsorZipCode : '';
										fieldValue = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
									} else if (field.fieldName === 'countryBornIn') {
										const fieldVal = nodeDataObj[field.fieldName] ? nodeDataObj[field.fieldName] : '';
										const countryObj = country && country.length ? country.filter(countryElem => countryElem.value === fieldVal) : null;
										fieldValue = countryObj && countryObj.length && countryObj[0].title ? countryObj[0].title : '';
									} else if (field.fieldName === 'nameOnSocialSecurityCard') {
										if (nodeDataObj.nameOnApplicationMatchNameOnSocialSecurityCard && nodeDataObj.nameOnApplicationMatchNameOnSocialSecurityCard.toUpperCase() === 'NO') {
											fieldValue = nodeDataObj[field.fieldName] ? nodeDataObj[field.fieldName] : ((props.householdSaveData && props.householdSaveData && props.householdSaveData.meMyHouseholdFormData && props.householdSaveData.meMyHouseholdFormData.householdMembersData && props.householdSaveData.meMyHouseholdFormData.householdMembersData[index] && props.householdSaveData.meMyHouseholdFormData.householdMemberNameOnSocialSecurityCard) ? props.householdSaveData.meMyHouseholdFormData.householdMemberNameOnSocialSecurityCard : '');
										}
									} else {
										fieldValue = nodeDataObj[field.fieldName] ? nodeDataObj[field.fieldName] : '';
									}
									if (field.fieldType.toLowerCase() === 'label') {
										const excludeFileds = ['immigrationStatus', 'immigrationNonCitizenDoc', 'immigrationDocId', 'nameOnAppMatchNameOnImmigrationDoc', 'nameOnDoc', 'dateOfEntry', 'dateOfResidency', 'alienNumber', 'sponsorForYourImmigration', 'sponsorCompanyName', 'sponsorPhoneNumber', 'sponsorAddressLine1', 'sponsorAddressLine2', 'sponsorCity', 'sponsorState', 'sponsorZipCode', 'sponsorCounty', 'continuousResidentInUS', 'countryBornIn', 'currentImmigrationStatusForAtleast5Years', 'honorblyDischargedVeteranOrActiveMemberOfMilitary', 'cubanOrHaitianEntrant', 'victimOfHumanTraffcking', 'violenceAgainstWomenAct', 'sponsorAddress'];
										const naturalBornOrNaturalizedUsCitizen = nodeDataObj.naturalBornOrNaturalizedUsCitizen ? nodeDataObj.naturalBornOrNaturalizedUsCitizen : '';
										if (!fieldValue.toString() || (naturalBornOrNaturalizedUsCitizen.toUpperCase() === 'YES' && excludeFileds.includes(field.fieldName))) return null;
										return (
											<li className="row no-gutters" key={fieldIndex}>
												<Col className="fieldLabel pr-3" md={6}>{htmlToReactParser.parse(field.fieldLabel)}</Col>
												<Col className="fieldValue" md={6}>{htmlToReactParser.parse(fieldValue)}</Col>
											</li>
										);
									}
								})}
							</ul>
						</Row>
					</React.Fragment>
				);
			});
		}
		return null;
	};

	const getNonHouseholdMemberInfo = () => {
		return elem.fields.map((field, fieldIndex) => {
			if (field.fieldType.toLowerCase() === 'label') {
				const fieldValue = getFieldValue(elem.name, field.fieldName);
				if (!fieldValue) return null;
				return (
					<li className="row no-gutters" key={fieldIndex}>
						<Col className="fieldLabel pr-3" md={6}>{htmlToReactParser.parse(field.fieldLabel)}</Col>
						<Col className="fieldValue" md={6}>{htmlToReactParser.parse(fieldValue)}</Col>
					</li>
				);
			} else if (field.fieldType.toLowerCase() === 'table') {
				return <CustomDataTable key={fieldIndex} {...field} componentState={componentState} elem={elem} />;
			} else if (field.fieldType.toLowerCase() === 'disclaimer') {
				const { fieldName, fieldLabel, disclaimerFields } = field;
				let isValue = 0;
				if (retrieveData && retrieveData[fieldName]) {
					retrieveData[fieldName].forEach(data => {
						if (typeof data === 'string') {
							if (data) isValue++;
						} else if (typeof data === 'object') {
							Object.keys(data).forEach(key => {
								if (data[key]) isValue++;
							});
						}
					});
				}
				if (!disclaimerFields.length || !retrieveData || retrieveData[fieldName] && !retrieveData[fieldName].length || !isValue) return null;
				if (retrieveData && retrieveData[fieldName]) {
					return (
						<li key={fieldIndex} className="row no-gutters">
							<Card
								className="details-card col-md-12"
							>
								<Card.Header>
									<Card.Title className="mb-0">
										{fieldLabel}
									</Card.Title>
								</Card.Header>
								<Card.Body>
									{disclaimerFields.map((subField, subFieldIndex) => {
										if (subField.name === 'memberName' || subField.name === 'personName') {
											return (
												<ul key={`${fieldIndex}-${subFieldIndex}`} className="section-list col-12">
													{retrieveData[fieldName].map((nodeVal, nextFieldIndex) => {
														const nextField = subField.fields[0];
														let memberName = '';
														let fullName = '';
														let fullAddress = '';
														if (nextField.fieldName === 'memberName') {

																const fieldLabelArr = nextField.fieldLabel.split('*#');
																memberName = fieldLabelArr[0] + (nextFieldIndex + 1) + fieldLabelArr[1] + ' ' + nodeVal.personFullName;

														} else {
															if (typeof nodeVal === 'object') {
																fullName = nodeVal.outsideLivingHouseholdMembersFullName ? nodeVal.outsideLivingHouseholdMembersFullName : '';
																const addressLine1 = nodeVal.householdMemberAddressLine1 ? nodeVal.householdMemberAddressLine1 : '';
																const addressLine2 = nodeVal.householdMemberAddressLine2 ? nodeVal.householdMemberAddressLine2 : '';
																const city = nodeVal.householdMemberCity ? nodeVal.householdMemberCity : '';
																const state = nodeVal.householdMemberState ? nodeVal.householdMemberState : '';
																const county = nodeVal.householdMemberCounty ? nodeVal.householdMemberCounty : '';
																const zipCode = nodeVal.householdMemberZipCode ? nodeVal.householdMemberZipCode : '';
																fullAddress = addressLine1 + (addressLine2 ? ', ' + addressLine2 : '') + (city ? ', ' + city : '') + (state ? ', ' + state : '') + (county ? ', ' + county : '') + (zipCode ? ', ' + zipCode : '');
															}
														}
														return (
															<li className="row no-gutters" key={`${fieldIndex}-${subFieldIndex}-${nextFieldIndex}`}>
																{nextField.fieldName === 'memberName' ? (
																	<Col className={`fieldValue text-${nextField.textAlign ? nextField.textAlign : 'left'}`} md={12}>{htmlToReactParser.parse(memberName)}</Col>
																) : (
																		<Col className={`fieldValue text-${nextField.textAlign ? nextField.textAlign : 'left'}`} md={12}>
																			<span className="details-label"> {htmlToReactParser.parse(fullName)} - </span> {htmlToReactParser.parse(fullAddress)}
																		</Col>
																	)}
															</li>
														);
													})}
												</ul>
											);
										} else {
											return (
												<ul key={`${fieldIndex}-${subFieldIndex}`} className="section-list col-12">
													{retrieveData[fieldName].map((nodeVal, nextFieldIndex) => {
														return subField.fields.map((field, fieldIndex) => {
															let fieldValue = '';

															if (nodeVal && typeof nodeVal === 'object') {
																if (field.fieldName === 'dueDate' || field.fieldName === 'leftDate' || field.fieldName === 'enteredDate') {
																	fieldValue = nodeVal[field.fieldName] ? formatDate(nodeVal[field.fieldName]) : '';
																} else {
																	fieldValue = nodeVal[field.fieldName];
																}
															}
															if (!fieldValue) return null;
															return (
																<li className="row no-gutters" key={`${fieldIndex}-${subFieldIndex}-${nextFieldIndex}-${fieldIndex}`}>
																	<Col className="fieldLabel pr-3" md={6}>{htmlToReactParser.parse(field.fieldLabel)}</Col>
																	<Col className="fieldValue" md={6}>{htmlToReactParser.parse(fieldValue)}</Col>
																</li>
															);
														});
													})}
												</ul>
											);
										}
									})}
								</Card.Body>
							</Card>
						</li>
					);
				}
			}
		});
	};

	const getHeadHouseholdMemberInfo = () => {
		const householdMemberTableInfoArr = ['householdMemberRelationshipInfo', 'householdMemberProgramInfo'];
		let householdMemberTableInfo = [];
		if (componentState.retrieveData && householdMemberTableInfoArr.includes(elem.name)) {
			const householdMembersGroupQuestionaireInfo = componentState.retrieveData.householdMembersGroupQuestionaireInfo;
			householdMemberTableInfo = householdMembersGroupQuestionaireInfo ? householdMembersGroupQuestionaireInfo[elem.name] : [];
		}
		let isValue = 0;
		const expeditedSnapProgram = props.householdSaveData.expeditedSnapProgram.toUpperCase();
		if (householdMemberTableInfo.length === 1) {
			householdMemberTableInfo.forEach(data => {
				if (typeof data === 'string') {
					if (data) isValue++;
				} else if (typeof data === 'object') {
					Object.keys(data).forEach(key => {
						if (data[key]) isValue++;
					});
				}
			});
		}
		if (householdMemberTableInfoArr.includes(elem.name) && ((householdMemberTableInfo.length === 1 && !isValue) || (householdMemberTableInfo.length < 1))) return null;
		return (
			<React.Fragment>
				{elem.headline.text ? (
					<Row className="subsection-header">
						<Col md={12} >
							<div className={'page-section-head d-flex justify-content-between'}>
								<span className="head-label">
									{elem.headline.text}
								</span>
								<span>
									<span className={`custom-link d-flex
										${(expeditedSnapProgram === 'YES' && elem.name === 'expeditedSnapAppInfo') ? 'esnap-disabled' : ''}`}
										tabIndex={0}
										onKeyUp={(e) => {
											const keyCode = e.keyCode || e.which;
											if (keyCode === 13) {
												if (expeditedSnapProgram !== 'YES' || elem.name !== 'expeditedSnapAppInfo') {
													props.onClickRedirection(e, elem.name);
												}
											}
										}}
										onClick={(e) => {
											if (expeditedSnapProgram !== 'YES' || elem.name !== 'expeditedSnapAppInfo') {
												props.onClickRedirection(e, elem.name);
											}
										}}>
										<figure>
											<img
												src={elem.headline.link.iconDetails.url}
												alt={elem.headline.link.iconDetails.altText}
											/>
										</figure>
										<span>
											{elem.headline.link.text}
										</span>
									</span>
								</span>
							</div>
						</Col>
					</Row>
				) : null}
				<Row>
					<ul className="section-list col-12 mb-0">
						{getNonHouseholdMemberInfo()}
					</ul>
				</Row>
			</React.Fragment>
		);
	};

	const getHouseholdDetails = () => {
		const authorizedRepresentativeArr = ['agentsAndBrokersInfo', 'assistantInfo', 'authorizedRepresentative', 'certifiedAppCounsillorInfo'];
		const headOfHouseholdOtherInfo = componentState.retrieveData ? componentState.retrieveData.headOfHouseholdOtherInfo : null;
		if (authorizedRepresentativeArr.includes(elem.name)) {
			const fieldNamesObj = {
				agentsAndBrokersInfo: 'Agent/Broker',
				assistantInfo: 'Friend/Relative',
				authorizedRepresentative: 'Authorized Representitive',
				certifiedAppCounsillorInfo: 'Certified Application Counselor/Navigator/In-Person Assistor'
			};
			if (headOfHouseholdOtherInfo
				&& headOfHouseholdOtherInfo.haveAnAuthorizedRepresentative.toUpperCase() === 'YES'
				&& headOfHouseholdOtherInfo.someoneElseCompletingApplicationOnYourBehalf.toUpperCase() === 'YES'
				&& (
					fieldNamesObj[elem.name] === headOfHouseholdOtherInfo.typeOfPersonHelpingYouCompleteTheApplication
					|| fieldNamesObj[elem.name] === 'Authorized Representitive'
				)
			) {
				return getHeadHouseholdMemberInfo();
			} else if (headOfHouseholdOtherInfo
				&& headOfHouseholdOtherInfo.haveAnAuthorizedRepresentative.toUpperCase() === 'NO'
				&& headOfHouseholdOtherInfo.someoneElseCompletingApplicationOnYourBehalf.toUpperCase() === 'YES'
				&& fieldNamesObj[elem.name] === headOfHouseholdOtherInfo.typeOfPersonHelpingYouCompleteTheApplication
			) {
				return getHeadHouseholdMemberInfo();
			} else {
				if (headOfHouseholdOtherInfo
					&& headOfHouseholdOtherInfo.haveAnAuthorizedRepresentative.toUpperCase() === 'YES'
					&& headOfHouseholdOtherInfo.someoneElseCompletingApplicationOnYourBehalf.toUpperCase() === 'NO'
					&& fieldNamesObj[elem.name] === 'Authorized Representitive'
				) {
					return getHeadHouseholdMemberInfo();
				}
			}
			return null;
		} else if (elem.name === 'expeditedSnapAppInfo') {
			if (!componentState.snapProgram) return null;
			return getHeadHouseholdMemberInfo();
		} else if (elem.name === 'eligibleImmigrationStatusInfo') {
			const unitedStatesCitizen = componentState.retrieveData ? componentState.retrieveData.unitedStatesCitizen : '';
			if (!unitedStatesCitizen || unitedStatesCitizen.toUpperCase() === 'YES') return null;
			return getHeadHouseholdMemberInfo();
		} else {
			return getHeadHouseholdMemberInfo();
		}
	};

	const formatDate = (dateString) => {
		if (dateString === '') {
			return '';
		} else {
			const dateObj = new Date(dateString);
			let month = dateObj.getMonth() + 1;
			month = month < 10 ? `0${month}` : month;

			let date = dateObj.getDate();
			date = date < 10 ? `0${date}` : date;

			const year = dateObj.getFullYear();

			return [month, date, year].join('/');
		}
	};

	return (
		<React.Fragment>
			{elem.name === 'householdMemberInfo' ? getHouseholdMemberInfo() : getHouseholdDetails()}
		</React.Fragment>
	);
};
InfoTable.propTypes = {
	componentState: PropTypes.object.isRequired,
	onClickRedirection: PropTypes.func.isRequired,
	elem: PropTypes.shape({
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
	}),
	country: PropTypes.arrayOf(
		PropTypes.shape({
			title: PropTypes.string,
			value: PropTypes.string
		})
	)
};
export default InfoTable;
