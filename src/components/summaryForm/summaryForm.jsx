
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Prompt } from 'react-router-dom';
import { Button, Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import './summaryForm.less';
import QuestionGenerator from '../questionGenerator/questionGenerator';
import Headline from '../headline/headline';
import CustomModal from '../modal/customModal';
import {
	setErrorData
} from '../../actions/eligibilityQuestions/eligibilityQuestionsActions';

export class SummaryForm extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			submitted: false,
			nextLocation: '',
			showSubmitModal: false,
			showWarningModal: false
		};
		this.handleShowSubmitModal = this.handleShowSubmitModal.bind(this);
		this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
		this.htmlToReactParser = new htmlToReact.Parser();
	}

	componentDidMount() {
		this.setFocusOnField();
	}
	/* istanbul ignore next */
	scrollToErrorField = () => {
		setImmediate(() => {
			const { questionsErrorJson } = this.props;
			const availableFieldsNames = this.getFieldNames();

			for (const field in availableFieldsNames) {
				if (questionsErrorJson[field]) {
					Element.prototype.documentOffsetTop = function () {
						return this.offsetTop +
						( this.offsetParent ? this.offsetParent
							.documentOffsetTop() : 0 );
					};

					const top =
					document.querySelector(`#${field}`)
						.documentOffsetTop() - ( window.innerHeight / 2 );
					window.scrollTo( 0, top );
					if (document.getElementById(field)) {
						document.getElementById(field).focus();
					}
					if (document.getElementById(`${field}-radio-0`)) {
						document.getElementById(`${field}-radio-0`).focus();
					}
					break;
				}
			}
		});
	}
	/* istanbul ignore next */
	setFocusOnField = () => {
		setImmediate(() => {
			const availableFieldsNames = this.getFieldNames();

			for (const field in availableFieldsNames) {
				if (document.getElementById(field)) {
					document.getElementById(field).focus();
				}
				if (document.getElementById(`${field}-radio-0`)) {
					document.getElementById(`${field}-radio-0`).focus();
				}
				break;
			}
		});
	}

	handleClose = () => {
		this.setState({ showSubmitModal: false, showWarningModal: false });
	}

	handleShowSubmitModal = (e) => {
		if (e) {
			e.preventDefault();
		}
		const count = this.resetCurrentError();
		if (!count) {
			this.setState({ showSubmitModal: true });
		} else {
			this.scrollToErrorField();
		}
	}

	handleShowWarningModal = (nextLocation) => {
		this.setState({ showWarningModal: true,
			nextLocation: nextLocation.pathname });
	}

	onSubmitModalButtonClick = () => {
		this.setState({ submitted: true },
			() => this.props.onSubmitModalButtonClick());
	}

	onWarningModalButtonClick = () => {
		this.setState({ submitted: true },
			() => this.props
				.onWarningModalButtonClick(this.state.nextLocation));
	}
/* istanbul ignore next */
	renderSubmitModal() {
		return (
			<CustomModal
				{...this.props.modal[0].submitModal}
				show={this.state.showSubmitModal}
				onHide={this.handleClose}
				onModalButtonClick={this.onSubmitModalButtonClick} />
		);
	}
/* istanbul ignore next */
	renderWarningModal() {
		return (
			<CustomModal
				{...this.props.modal[1].warningModal}
				show={this.state.showWarningModal}
				onHide={this.handleClose}
				onModalButtonClick={this.onWarningModalButtonClick} />
		);
	}

	handleBlockedNavigation = (nextLocation) => {
		if (!this.state.submitted) {
			this.handleShowWarningModal(nextLocation);
			return false;
		}
		return true;
	}

	getFieldNames = () => {
		const { pages } = this.props;
		const pageFieldsErrJson = {};
		pages.forEach(page => {
			page.questions.forEach(question => {
				if (question.answer.questionType === 'formField') {
					pageFieldsErrJson[question.answer.name] = {
						validations: question.answer.validations,
						isRequired: question.answer.isRequired,
						dataType: question.answer.dataType,
						minValue: question.answer.minValue
					};
					question.answer.subQuestions.forEach(subQuestion => {
						pageFieldsErrJson[subQuestion.answer.name] = {
							validations: subQuestion.answer.validations,
							isRequired: subQuestion.answer.isRequired,
							dataType: subQuestion.answer.dataType,
							minValue: subQuestion.answer.minValue
						};
					});
				} else {
					question.answer.subQuestions.forEach(subQuestion => {
						pageFieldsErrJson[subQuestion.answer.name] = {
							validations: subQuestion.answer.validations,
							isRequired: subQuestion.answer.isRequired,
							dataType: subQuestion.answer.dataType,
							minValue: subQuestion.answer.minValue
						};
					});
				}
			});
		});
		return pageFieldsErrJson;
	}
	/* istanbul ignore next */
	resetCurrentError = () => {
		const {
			questionsAnsJson,
			questionsErrorJson,
			setErrorData
		} = this.props;
		const pageFieldsErrJson = this.getFieldNames();
		const errorJson = {
			...questionsErrorJson
		};
		Object.keys(errorJson)
			.forEach((fieldName) => errorJson[fieldName] = null);
		const validationTypes = ['empty', 'integer', 'decimal'];
		let errcount = 0;
		let activeValidator = null;
		Object.keys(pageFieldsErrJson).forEach(fieldName => {
			errorJson[fieldName] = null;
			if (+pageFieldsErrJson[fieldName].isRequired === 1) {
				validationTypes.forEach(validationType => {
					activeValidator =
					pageFieldsErrJson[fieldName].validations
						.filter(validation =>
							validation.type === validationType);
					if (activeValidator.length) {
						if (validationType === 'empty') {
							if (!questionsAnsJson[fieldName]) {
								errcount++;
								if (!errorJson[fieldName]) {
									errorJson[fieldName] = activeValidator[0];
								}
							}
						} else {
							if (!new RegExp(activeValidator[0].validationRule)
								.test(questionsAnsJson[fieldName])) {
								errcount++;
								if (!errorJson[fieldName]) {
									errorJson[fieldName] = activeValidator[0];
								}
							} else if (pageFieldsErrJson[fieldName].minValue &&
								+questionsAnsJson[fieldName] <=
								pageFieldsErrJson[fieldName].minValue) {
								errcount++;
								if (!errorJson[fieldName]) {
									errorJson[fieldName] = activeValidator[0];
								}
							}
						}
					}
				});
			}
			if (questionsAnsJson[fieldName]) {
				validationTypes.slice().splice(1, validationTypes.length)
					.forEach(validationType => {
						activeValidator =
						pageFieldsErrJson[fieldName].validations
							.filter(validation =>
								validation.type === validationType);
						if (activeValidator.length) {
							if (!new RegExp(activeValidator[0].validationRule)
								.test(questionsAnsJson[fieldName])) {
								errcount++;
								if (!errorJson[fieldName]) {
									errorJson[fieldName] = activeValidator[0];
								}
							} else if (pageFieldsErrJson[fieldName].minValue &&
								+questionsAnsJson[fieldName] <
								pageFieldsErrJson[fieldName].minValue) {
								errcount++;
								if (!errorJson[fieldName]) {
									errorJson[fieldName] = activeValidator[0];
								}
							}
						}
					});
			}
		});
		setErrorData(errorJson);
		if (!errcount) {
			if (pageFieldsErrJson.sizeOfHousehold) {
				const sizeOfHousehold = questionsAnsJson.sizeOfHousehold;
				const numberOfPeopleAgeBelow18 =
				questionsAnsJson.numberOfPeopleAgeBelow18
					.toString() === '' ? 0 : +questionsAnsJson
						.numberOfPeopleAgeBelow18;
				const numberOfPeopleAgeBetween19and59 =
				questionsAnsJson.numberOfPeopleAgeBetween19and59
					.toString() === '' ? 0 : +questionsAnsJson
						.numberOfPeopleAgeBetween19and59;
				const numberOfPeopleAgeBetween60and64 =
				questionsAnsJson.numberOfPeopleAgeBetween60and64
					.toString() === '' ? 0 : +questionsAnsJson
						.numberOfPeopleAgeBetween60and64;
				const numberOfPeopleAgeAbove64 =
				questionsAnsJson.numberOfPeopleAgeAbove64
					.toString() === '' ? 0 : +questionsAnsJson
						.numberOfPeopleAgeAbove64;

				if (parseInt(sizeOfHousehold) !== parseInt(
					(numberOfPeopleAgeBelow18 +
						numberOfPeopleAgeBetween19and59 +
						numberOfPeopleAgeBetween60and64 +
						numberOfPeopleAgeAbove64))) {
					errcount++;
					activeValidator = pageFieldsErrJson.sizeOfHousehold
						.validations.filter(validation =>
							validation.type === 'countMismatch');
					setErrorData({
						sizeOfHousehold: activeValidator[0]
					});
				}
			}

			if (pageFieldsErrJson.anyonePregnantInHousehold) {
				const numberOfBabiesExcepted =
				questionsAnsJson.numberOfBabiesExcepted
					.toString() === '' ? 0 : +questionsAnsJson
						.numberOfBabiesExcepted;
				if (questionsAnsJson.anyonePregnantInHousehold === 'yes') {
					if (numberOfBabiesExcepted <= 0) {
						errcount++;
						activeValidator =
						pageFieldsErrJson.numberOfBabiesExcepted.validations
							.filter(validation =>
								validation.type === 'integer');
						setErrorData({
							numberOfBabiesExcepted: activeValidator[0]
						});
					}
				}
			}
		}
		return errcount;
	}

	render() {
		return (
			<div
				className={`${this.props
					.config.theme || 'theme-background-light'}
			summary-form-container
			container py-3 ${this.props.className || ''}`}
				id={this.props.config.id || ''} >
				<Prompt
					when={!this.state.submitted}
					message={this.handleBlockedNavigation} />
				<Row className="mb-3 justify-content-center">
					<Col md={10} className="justify-content-left">
						{this.props.summary &&
						this.props.summary.content.headline.text ?
							<Headline
								text={this.props.summary
									.content.banner.paragraph.text}
								textAlign={this.props.summary
									.content.banner.paragraph.textAlign}
								secondary={true} /> : ''
						}
						<form id="summaryFormFormId" onSubmit={this.handleShowSubmitModal}>
							<Row className="mb-3 justify-content-center
						questions-card-wrap summary-question">
								<Col md={11} className="question-form">
									{this.props.pages && this.props.pages.length
									&& this.props.pages.map(page => (
										page.questions.map(question => (
											<div className="card-body"
												key={question.id}>
												<QuestionGenerator
													{...question}
													getAvailableFieldNames=
														{this.getFieldNames} />
											</div>
										)
										)
									)
									)
									}
								</Col>
							</Row>
							<Row className="mb-3 justify-content-center
						summary-submit">
								<Col md={10} >
									{(this.props.summary.content.primaryButton
									&& this.props.summary.content
										.primaryButton.text) ? <Button
											className="ripple"
											type="submit"
											variant="dark"
											target={`${this.props
												.summary.content
												.primaryButton.target}`}
											id={this.props.summary
												.content.primaryButton.id}

											onClick={
												this.handleShowSubmitModal
											} >
											{`${this.props.summary
												.content.primaryButton.text}`}
										</Button> : ''}
									{this.props.modal[0] &&
									this.props.modal[0].submitModal ?
										this.renderSubmitModal() : ''}
									{this.props.modal[1] &&
									this.props.modal[1].warningModal ?
										this.renderWarningModal() : ''}
								</Col>
							</Row>
						</form>
					</Col>
				</Row>
			</div>
		);
	}
}
const mapStateToProps = state => {
	return {
		questionsErrorJson: state.eligibilityQuestionsReducer
			.questionsErrorJson,
		questionsAnsJson: state.eligibilityQuestionsReducer.questionsAnsJson
	};
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		setErrorData
	},
	dispatch
);

SummaryForm.propTypes = {
	config: PropTypes.shape({
		id: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		]),
		height: PropTypes.oneOf(['short', 'tall']),
		align: PropTypes.oneOf(['right', 'left', 'center'])
	}),
	summary: PropTypes.shape({
		content: PropTypes.shape({
			headline: PropTypes.shape({
				text: PropTypes.string.isRequired,
				textAlign: PropTypes.oneOf(['right', 'left', 'center'])
			}),
			banner: PropTypes.shape({
				paragraph: PropTypes.shape({
					text: PropTypes.string.isRequired,
					textAlign: PropTypes.oneOf(['right', 'left', 'center'])
				})
			}),
			primaryButton: PropTypes.shape({
				href: PropTypes.string.isRequired,
				text: PropTypes.string.isRequired,
				id: PropTypes.string,
				target: PropTypes.oneOf(['_self', '_blank', ''])
			}).isRequired
		})
	}).isRequired,
	pages: PropTypes.arrayOf(
		PropTypes.shape({
			id: PropTypes.string.isRequired,
			questions: PropTypes.arrayOf(
				PropTypes.shape({
					id: PropTypes.string.isRequired,
					question: PropTypes.string.isRequired,
					refId: PropTypes.string,
					descriptiveText: PropTypes.arrayOf(
						PropTypes.shape({
							word: PropTypes.string,
							description: PropTypes.string
						})
					),
					answer: PropTypes.shape({
						subQuestionsStructure: PropTypes.shape({
							rows: PropTypes.number,
							cols: PropTypes.number
						}),
						questionType: PropTypes.string.isRequired,
						fieldType: PropTypes.string,
						dataType: PropTypes.string,
						defaultValue: PropTypes.string,
						name: PropTypes.string,
						minLength: PropTypes.string,
						maxLength: PropTypes.string,
						minValue: PropTypes.string,
						maxValue: PropTypes.string,
						isRequired: PropTypes.number.isRequired,
						validationRule: PropTypes.string,
						errorMessage: PropTypes.string,
						options: PropTypes.arrayOf(
							PropTypes.shape({
								value: PropTypes.string.isRequired,
								title: PropTypes.string.isRequired
							})
						),
						subQuestions: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string,
								question: PropTypes.string,
								refId: PropTypes.string,
								dependency: PropTypes.arrayOf(
									PropTypes.shape({
										state: PropTypes.string,
										trigger_values: PropTypes.string
									})
								),
								descriptiveText: PropTypes.arrayOf(
									PropTypes.shape({
										word: PropTypes.string,
										description: PropTypes.string
									})
								),
								answer: PropTypes.shape({
									fieldType: PropTypes.string,
									dataType: PropTypes.string,
									defaultValue: PropTypes.string,
									name: PropTypes.string,
									minLength: PropTypes.string,
									maxLength: PropTypes.string,
									minValue: PropTypes.string,
									maxValue: PropTypes.string,
									isRequired: PropTypes.number.isRequired,
									validationRule: PropTypes.string,
									errorMessage: PropTypes.string,
									options: PropTypes.arrayOf(
										PropTypes.shape({
											value: PropTypes.string.isRequired,
											title: PropTypes.string.isRequired
										})
									)
								})
							})
						)
					})
				})
			)
		})
	).isRequired,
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
				})
			}),
			warningModal: PropTypes.shape({
				id: PropTypes.string,
				title: PropTypes.string.isRequired,
				paragraph: PropTypes.string.isRequired,
				primaryButton: PropTypes.shape({
					href: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					id: PropTypes.string,
					target: PropTypes.oneOf(['_self', '_blank', ''])
				}),
				secondaryButton: PropTypes.shape({
					href: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					id: PropTypes.string,
					target: PropTypes.oneOf(['_self', '_blank', ''])
				}),
				closeLink: PropTypes.shape({
					image_url: PropTypes.string,
					altText: PropTypes.string,
					title: PropTypes.string
				})
			})
		})
	),
	questionsAnsJson: PropTypes.shape({
		anyoneDisabledInHousehold: PropTypes.string,
		anyoneEnrolledInCollege: PropTypes.string,
		anyonePregnantInHousehold: PropTypes.string,
		anyoneUSCitizenInHousehold: PropTypes.string,
		doMembersPurchaseAndPrepareMeals: PropTypes.string,
		monthlyIncomeFromOtherSources: PropTypes.string,
		monthlyIncomeOfHousehold: PropTypes.string,
		monthlySpentOnHeatingAndCooling: PropTypes.string,
		monthlySpentOnRentOrMortage: PropTypes.string,
		numberOfBabiesExcepted: PropTypes.string,
		numberOfPeopleAgeAbove64: PropTypes.string,
		numberOfPeopleAgeBelow18: PropTypes.string,
		numberOfPeopleAgeBetween19and59: PropTypes.string,
		numberOfPeopleAgeBetween60and64: PropTypes.string,
		sizeOfHousehold: PropTypes.string
	}),
	questionsErrorJson: PropTypes.shape({
		anyoneDisabledInHousehold: PropTypes.any,
		anyoneEnrolledInCollege: PropTypes.any,
		anyonePregnantInHousehold: PropTypes.any,
		anyoneUSCitizenInHousehold: PropTypes.any,
		doMembersPurchaseAndPrepareMeals: PropTypes.any,
		monthlyIncomeFromOtherSources: PropTypes.any,
		monthlyIncomeOfHousehold: PropTypes.any,
		monthlySpentOnHeatingAndCooling: PropTypes.any,
		monthlySpentOnRentOrMortage: PropTypes.any,
		numberOfBabiesExcepted: PropTypes.any,
		numberOfPeopleAgeAbove64: PropTypes.any,
		numberOfPeopleAgeBelow18: PropTypes.any,
		numberOfPeopleAgeBetween19and59: PropTypes.any,
		numberOfPeopleAgeBetween60and64: PropTypes.any,
		sizeOfHousehold: PropTypes.any
	}),
	className: PropTypes.string,
	setErrorData: PropTypes.func,
	onSubmitModalButtonClick: PropTypes.func,
	onWarningModalButtonClick: PropTypes.func
};

SummaryForm.defaultProps = {
	viewport: 'dedicated',
	config: {
		id: '1',
		textAlign: 'left',
		theme: 'theme-background-light',
		height: 'tall'
	},
	summary: {
		content: {
			headline: {
				textAlign: 'left',
				text: 'Review and update/change any of your responses.'
			},
			banner: {
				paragraph: {
					textAlign: 'left',
					text: 'Review and update/change any of your responses.'
				}
			},
			primaryButton: {
				id: '',
				href: '#',
				text: 'View Results',
				target: '_blank'
			}
		}
	},
	primaryButton: {
		id: '1',
		href: '#',
		text: 'Next',
		target: ''
	},
	pages: [
		{
			id: 'page1',
			questions: [
				{
					id: 'question3',
					question: '',
					refId: '2',
					descriptiveText: [
						{
							word: 'household',
							description: 'some explaination of household'
						}
					],
					answer: {
						fieldType: '',
						dataType: '',
						defaultValue: '',
						isRequired: 1,
						validationRule: '',
						errorMessage: '',
						options: [
							{
								value: '',
								title: ''
							},
							{
								value: '',
								title: ''
							}
						],
						subQuestions: [
							{
								dependency: [
									{
										state: 'visible',
										trigger_values: '1'
									}
								],
								id: 'question3a',
								question: 'Question 3a',
								descriptiveText: [
									{
										word: 'household',
										description: 'some explaination'
									}
								],
								answer: {
									fieldType: '',
									dataType: '',
									defaultValue: '',
									isRequired: 1,
									validationRule: '',
									errorMessage: '',
									options: [
										{
											value: '',
											title: ''
										},
										{
											value: '',
											title: ''
										}
									]
								},
								refId: ''
							}
						]
					}
				}
			]
		}
	],
	className: 'summaryForm',
	eligible: false,
	programs: [],
	onCheckedChanged: () => {
	}
};

export default connect(mapStateToProps, mapDispatchToProps)(SummaryForm);
