
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Prompt } from 'react-router-dom';
import { Row, Col, ProgressBar, Card, Button, Form } from 'react-bootstrap';
import PropTypes from 'prop-types';
import { reduxForm } from 'redux-form';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import QuestionGenerator from '../questionGenerator/questionGenerator';
import CustomModal from '../modal/customModal';
import {
	setErrorData,
	setProgressData,
	setCurPagePositionData,
	setBannerTextData
} from '../../actions/eligibilityQuestions/eligibilityQuestionsActions';
import './questions.less';

class Questions extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			submitted: true,
			nextLocation: '',
			showWarningModal: false,
			numberOfQuestions: 0
		};
		this.onClickPageNavigation = this.onClickPageNavigation.bind(this);
		this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
	}

	componentDidMount() {
		const bannerJson = {
			headline: '',
			text: this.props.content
				.pages[this.props.curPagePosition - 1].banner.paragraph.text
		};
		this.props.setBannerTextData(bannerJson);
		this.setnumberOfQuestions();
		this.setFocusOnField();
	}
/* istanbul ignore next */
	setnumberOfQuestions = () => {
		const { questionsAnsJson } = this.props;
		let numberOfQuestions = 0;
		let isNumberOfPeopleAgeBelow = 0;
		Object.keys(questionsAnsJson).filter((key) => {
			switch (key) {
			case 'numberOfPeopleAgeBelow18':
			case 'numberOfPeopleAgeBetween19and59':
			case 'numberOfPeopleAgeBetween60and64':
			case 'numberOfPeopleAgeAbove64':
				isNumberOfPeopleAgeBelow++;
				if (!isNumberOfPeopleAgeBelow) {
					numberOfQuestions++;
				}
				break;
			default:
				numberOfQuestions++;
			}
		});
		this.setState({
			numberOfQuestions: numberOfQuestions
		});
	}
	/* istanbul ignore next */
	getNumberOfQuestionsAttemped = () => {
		const { questionsAnsJson } = this.props;
		const pageFieldsErrJson = this.getFieldNames();
		let answeredOfQuestions = 0;
		let isNumberOfPeopleAgeBelowAnswered = 0;
		const validationTypes = ['integer', 'decimal'];
		let activeValidator = null;

		Object.keys(questionsAnsJson).forEach(fieldName => {
			if (questionsAnsJson[fieldName]) {
				this.setState({submitted:false})
				if(pageFieldsErrJson[fieldName]){
					activeValidator = pageFieldsErrJson[fieldName].validations
						.filter(validation =>
							validationTypes.includes(validation.type));
					if (activeValidator.length) {
						if (
							(new RegExp(activeValidator[0].validationRule)
								.test(questionsAnsJson[fieldName]))
						|| (
							pageFieldsErrJson[fieldName].minValue &&
							+questionsAnsJson[fieldName] >=
							pageFieldsErrJson[fieldName].minValue
						)
						) {
							switch (fieldName) {
							case 'numberOfPeopleAgeBelow18':
							case 'numberOfPeopleAgeBetween19and59':
							case 'numberOfPeopleAgeBetween60and64':
							case 'numberOfPeopleAgeAbove64':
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
									if (parseInt(sizeOfHousehold, 10) ===
										parseInt((numberOfPeopleAgeBelow18 +
											numberOfPeopleAgeBetween19and59 +
											numberOfPeopleAgeBetween60and64 +
											numberOfPeopleAgeAbove64))) {
										isNumberOfPeopleAgeBelowAnswered++;
										if (isNumberOfPeopleAgeBelowAnswered === 1) {
											answeredOfQuestions++;
										}
									}
								}
								break;
							case 'numberOfBabiesExcepted':
								break;
							default:
								answeredOfQuestions++;
							}
						}
					} else {
						if (pageFieldsErrJson.anyonePregnantInHousehold) {
							if (questionsAnsJson.anyonePregnantInHousehold === 'yes') {
								const numberOfBabiesExcepted =
							questionsAnsJson.numberOfBabiesExcepted
								.toString() === '' ? 0 : +questionsAnsJson
									.numberOfBabiesExcepted;
								if (numberOfBabiesExcepted > 0) {
									answeredOfQuestions++;
								}
							}else{
								answeredOfQuestions++;
							}
						}else{
							answeredOfQuestions++;
						}
					}
				}else{
					switch (fieldName) {
					case 'numberOfPeopleAgeBelow18':
					case 'numberOfPeopleAgeBetween19and59':
					case 'numberOfPeopleAgeBetween60and64':
					case 'numberOfPeopleAgeAbove64':
						isNumberOfPeopleAgeBelowAnswered++;
						if (isNumberOfPeopleAgeBelowAnswered === 1) {
							answeredOfQuestions++;
						}
						break;
					case 'numberOfBabiesExcepted':
						break;
					default:
						answeredOfQuestions++;
					}
				}
			}
		});
		this.changeProgress(answeredOfQuestions);
	}
	changeProgress = (answeredOfQuestions) => {
		const { numberOfQuestions } = this.state;
		this.props.setProgressData({
			progress: this.getProgress(
				answeredOfQuestions, numberOfQuestions
			)
		});			
	}


	handleClose = () => {
		this.setState({ showSubmitModal: false, showWarningModal: false });
	}

	handleShowWarningModal = (nextLocation) => {
		this.setState({ showWarningModal: true,
			nextLocation: nextLocation.pathname });
	}

	onWarningModalButtonClick = () => {
		this.setState({ submitted: true },
			() => this.props
				.onWarningModalButtonClick(this.state.nextLocation));
	}

	renderWarningModal() {
		return (
			<CustomModal {...this.props.modal[1].warningModal}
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

	getProgress = (curPagePosition, totalLength) => {
		return Math.floor(curPagePosition * 100 / totalLength);
	}
	/* istanbul ignore next */
	getFieldNames = () => {
		const { content, curPagePosition } = this.props;
		const pageFieldsErrJson = {};
		content.pages[curPagePosition - 1].questions.forEach(question => {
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
						activeValidator = pageFieldsErrJson[fieldName]
							.validations.filter(validation =>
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

				if (parseInt(sizeOfHousehold) !==
				parseInt((numberOfPeopleAgeBelow18 +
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
						activeValidator = pageFieldsErrJson
							.numberOfBabiesExcepted.validations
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

	onLastNextButtonClick = () => {
		this.setState({ submitted: true },
			() => this.props.onLastNextButtonClick());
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
					this.setFocusOnField();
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
	/* istanbul ignore next */
	onClickPageNavigation(e, type) {
		e.preventDefault();
		const {
			content,
			curPageSize,
			curPagePosition,
			setCurPagePositionData,
			setBannerTextData
		} = this.props;
		if (type === 'back') {
			if (curPagePosition > 1 && curPagePosition <= curPageSize) {
				const pagePositionJson = {
					curPagePosition: curPagePosition - 1
				};
				const bannerJson = {
					headline: '',
					text: content.pages[pagePositionJson.curPagePosition - 1]
						.banner.paragraph.text
				};
				setCurPagePositionData(pagePositionJson);
				setBannerTextData(bannerJson);
				window.scroll({
					top: 0,
					left: 0,
					behavior: 'smooth'
				});
				this.setFocusOnField();
			}
		}

		if (type === 'next') {
			if (curPagePosition <= curPageSize) {
				const count = this.resetCurrentError();
				if (!count) {
					if (curPagePosition < curPageSize) {
						const pagePositionJson = {
							curPagePosition: curPagePosition + 1
						};
						const bannerJson = {
							headline: '',
							text: content
								.pages[pagePositionJson.curPagePosition - 1]
								.banner.paragraph.text
						};
						setCurPagePositionData(pagePositionJson);
						setBannerTextData(bannerJson);
					} else if (curPagePosition === curPageSize) {
						this.onLastNextButtonClick();
					}
					window.scroll({
						top: 0,
						left: 0,
						behavior: 'smooth'
					});
					this.setFocusOnField();
				} else {
					this.scrollToErrorField();
				}
			}
		}
	}

	render() {
		const {
			className,
			config,
			content,
			progress,
			curPagePosition
		} = this.props;
		return (
			<div
				className={`${config.theme ||
					'theme-background-light-grey'} container py-3
					${className || ''}`}
				id={config.id || ''}
			>
				<Prompt
					when={!this.state.submitted}
					message={this.handleBlockedNavigation} />
				<Row className="mb-3 justify-content-center">
					<Col md={11}>
						<form id ="loginNavigation" onSubmit={(e) =>
							this.onClickPageNavigation(
								e,
								'next'
							)}>
							<Card className="questions-card-wrap">
								<Card.Header>
									<Card.Title className="text-center">
										{/* {content.headline.text}
								{curPagePosition} out of {curPageSize} */}
										{(content.pages &&
										content.pages[curPagePosition - 1] &&
										content.pages[curPagePosition - 1].set
										&& content.pages[curPagePosition - 1]
											.set.headline &&
										content.pages[curPagePosition - 1]
											.set.headline.text) ?
											content.pages[curPagePosition - 1]
												.set.headline.text : ''}
									</Card.Title>
									<div className="d-flex align-items-center
								progress-container px-md-5 px-3">
										<ProgressBar
											className="mr-2 flex-grow-1
											progressbar"
											now={progress}
										/>
										<span
											className="progress-status">
											{progress}%
										</span>
									</div>
								</Card.Header>
								<Card.Body>
									<span className="question-form">
										<Form.Row>
											{
												content.pages[
													curPagePosition - 1
												]
											&& content
												.pages[curPagePosition - 1]
												.questions.length
											&& (content
												.pages[curPagePosition - 1]
												.questions.map(elem => {
													return (<QuestionGenerator
														key={elem.id}
														getNumberOfQuestionsAttemped = {this.getNumberOfQuestionsAttemped}
														getAvailableFieldNames=
															{this
																.getFieldNames}
														{...elem} />);
												}))
											}
										</Form.Row>
									</span>
								</Card.Body>
								<Card.Footer className="m-1">
									<div className="btn-grp-hld">
										{content.secondaryButton &&
									content.secondaryButton.text &&
									(<Button
										variant='outline-dark'
										onClick={(e) =>
											this
												.onClickPageNavigation(
													e,
													'back'
												)}
										tabIndex={curPagePosition <= 1 ?
											'-1"' : ''}
										className=
											{curPagePosition <= 1 ?
												'btn-disabled-cst' : 'ripple'}>
										{content.secondaryButton
											.text.toUpperCase()}
									</Button>
									)}
										{content.primaryButton &&
									content.primaryButton.text && (
											<Button type="submit" variant="dark"
												className="ripple"
												onClick={(e) =>
													this.onClickPageNavigation(
														e,
														'next'
													)}>
												{content.primaryButton
													.text.toUpperCase()}
											</Button>
										)}
									</div>
								</Card.Footer>
							</Card>
						</form>
					</Col>
				</Row>
				{this.props.modal[1] &&
					this.props.modal[1].warningModal ?
					this.renderWarningModal() : ''}
			</div>
		);
	}
}

const mapStateToProps = state => {
	return {
		questionsErrorJson: state.eligibilityQuestionsReducer
			.questionsErrorJson,
		questionsAnsJson: state.eligibilityQuestionsReducer.questionsAnsJson,
		curPagePosition: state.eligibilityQuestionsReducer.curPagePosition,
		curPageSize: state.eligibilityQuestionsReducer.curPageSize,
		progress: state.eligibilityQuestionsReducer.progress
	};
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		setErrorData,
		setProgressData,
		setCurPagePositionData,
		setBannerTextData
	},
	dispatch
);

Questions.propTypes = {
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
			curPagePosition: PropTypes.number
		}).isRequired,
		primaryButton: PropTypes.shape({
			id: PropTypes.string,
			name: PropTypes.string,
			href: PropTypes.string,
			text: PropTypes.string.isRequired,
			target: PropTypes.string
		}).isRequired,
		secondaryButton: PropTypes.shape({
			id: PropTypes.string,
			name: PropTypes.string,
			href: PropTypes.string,
			text: PropTypes.string.isRequired,
			target: PropTypes.string
		}).isRequired,
		pages: PropTypes.arrayOf(
			PropTypes.shape({
				id: PropTypes.string.isRequired,
				banner: PropTypes.shape({
					paragraph: PropTypes.shape({
						text: PropTypes.string.isRequired
					})
				}),
				set: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired
					})
				}),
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
												value: PropTypes
													.string.isRequired,
												title: PropTypes
													.string.isRequired
											})
										)
									})
								})
							)
						})
					})
				)
			})
		).isRequired
	}),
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
	curPagePosition: PropTypes.number,
	curPageSize: PropTypes.number,
	progress: PropTypes.number,
	onWarningModalButtonClick: PropTypes.func,
	setBannerTextData: PropTypes.func,
	setErrorData: PropTypes.func,
	onLastNextButtonClick: PropTypes.func,
	setProgressData: PropTypes.func,
	setCurPagePositionData: PropTypes.func
};

Questions.defaultProps = {
	viewport: 'dedicated',
	config: {
		id: '1',
		textAlign: 'center',
		theme: 'theme-background-image-light',
		height: 'tall',
		icon: {
			url: '',
			alt: 'banner image',
			title: 'banner image'
		}
	},
	content: {
		headline: {
			text: 'Question',
			progress: '10',
			curPosText: '1/13',
			curPagePosition: 1
		},
		primaryButton: {
			id: '1',
			href: '#',
			text: 'Next',
			target: ''
		},
		secondaryButton: {
			id: '2',
			href: '#',
			text: 'Back',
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
		]
	},
	className: 'questions'
};

export default reduxForm({
	form: 'questions_form',
	destroyOnUnmount: false,
	forceUnregisterOnUnmount: true
})(connect(mapStateToProps, mapDispatchToProps)(Questions));
