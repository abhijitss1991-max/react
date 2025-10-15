
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import { Field } from 'redux-form';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Form, Col } from 'react-bootstrap';
import { bindActionCreators } from 'redux';

import './questionGenerator.less';

import Select from '../FormElements/Select/select';
import Input from '../FormElements/Input/input';
import Radio from '../FormElements/Radio/radio';
import {
	setAnswerData,
	setProgressData,
	setErrorData
} from '../../actions/eligibilityQuestions/eligibilityQuestionsActions';
import Checkbox from '../FormElements/Checkbox/checkbox';

const stringToComponentMapper = {
	input: Input,
	select: Select,
	radio: Radio,
	checkbox: Checkbox
};

class QuestionGenerator extends Component {
	constructor(props) {
		super(props);

		this.handleChange = this.handleChange.bind(this);
		this.handleBlur = this.handleBlur.bind(this);
	}

	handleBlur = (e) => {
		const {
			questionsAnsJson,
			getAvailableFieldNames,
			getNumberOfQuestionsAttemped,
			setAnswerData
		} = this.props;
		const pageFieldsErrJson = getAvailableFieldNames();
		const decimalValidator =
			pageFieldsErrJson[e.target.name]
				.validations.filter(validation => validation.type === 'decimal');
		if (decimalValidator.length) {
			if (new RegExp(decimalValidator[0].validationRule)
				.test(questionsAnsJson[e.target.name])) {
				const ansJson = {
					...questionsAnsJson,
					[e.target.name]: parseFloat(
						questionsAnsJson[e.target.name]
					).toFixed(2)
				};
				setAnswerData(ansJson);
			}
		}
		if(getNumberOfQuestionsAttemped){
			getNumberOfQuestionsAttemped();
		}
	}
/* istanbul ignore next */
	handleChange = (e) => {
		const { questionsErrorJson, setErrorData, setAnswerData } = this.props;
		const fields = {};
		const currTarget = e.currentTarget;
		if (currTarget.type === 'checkbox') {
			fields[e.target.name] = currTarget.checked;
		} else if (currTarget.type === 'number') {
			if (this.props.answer && this.props.answer.maxLength) {
				const maxLength = this.props.answer.maxLength;
				const patternString =
				'^(\\d{0,' + maxLength + '})(\\.\\d{1,2})?$';
				const pattern = new RegExp(patternString);
				if (pattern.test(e.target.value)) {
					fields[e.target.name] = e.target.value;
				}
			} else {
				fields[e.target.name] = e.target.value;
			}
		} else {
			fields[e.target.name] = e.target.value;
		}
		const errorJson = {
			...questionsErrorJson,
			[e.target.name]: null
		};
		setErrorData(errorJson);
		setAnswerData(fields);
	}
/* istanbul ignore next */
	getSelectedQuestion = () => {
		const {
			answer,
			question,
			id,
			questionsAnsJson,
			questionsErrorJson,
			descriptiveText
		} = this.props;
		if (answer.questionType === 'formField') {
			const subQuestionJson = {};
			for (let i = 0; i < answer.subQuestions.length; i++) {
				for (
					let j = 0; j < answer.subQuestions[i].dependency.length; j++
				) {
					if (subQuestionJson[answer.subQuestions[i]
						.dependency[j].trigger_values]) {
						subQuestionJson[answer.subQuestions[i]
							.dependency[j].trigger_values]
							.push(answer.subQuestions[i]);
					} else {
						subQuestionJson[answer.subQuestions[i]
							.dependency[j].trigger_values] =
							[answer.subQuestions[i]];
					}
				}
			}
			return (
				<React.Fragment>
					<Field
						cols="1"
						controlId={id}
						name={answer.name}
						prefix={answer.prefix}
						suffix={answer.suffix}
						hint={answer.hint}
						minLength={answer.minLength}
						maxLength={answer.maxLength}
						descriptiveText={descriptiveText}
						dataType={answer.dataType}
						type={answer.fieldType || undefined}
						options={answer.options || undefined}
						component={stringToComponentMapper[answer.fieldType]}
						label={question}
						defaultValue={questionsAnsJson[answer.name]}
						error=
							{(questionsErrorJson[answer.name] !== undefined &&
							questionsErrorJson[answer.name] !== '' &&
							questionsErrorJson[answer.name] !== null) ?
								questionsErrorJson[answer.name].errorMessage
								: ''}
						onChange={this.handleChange}
						onBlur={this.handleBlur}
					/>
					{questionsAnsJson[answer.name] &&
						subQuestionJson[questionsAnsJson[answer.name]] ?
						subQuestionJson[questionsAnsJson[answer.name]]
							.map((elem) => {
								return (
									<Field
										key={elem.id}
										cols="1"
										controlId={elem.id}
										name={elem.answer.name}
										prefix={answer.prefix}
										suffix={answer.suffix}
										hint={elem.answer.hint}
										minLength={elem.answer.minLength}
										maxLength={elem.answer.maxLength}
										dataType={elem.answer.dataType}
										type=
											{elem.answer.fieldType || undefined}
										options=
											{elem.answer.options || undefined}
										component=
											{stringToComponentMapper[
												elem.answer.fieldType
											]}
										label={elem.question}
										defaultValue={questionsAnsJson[
											elem.answer.name
										]}
										error=
											{(questionsErrorJson[
												elem.answer.name
											] !== undefined &&
											questionsErrorJson[
												elem.answer.name
											] !== '' &&
											questionsErrorJson[
												elem.answer.name
											] !== null) ?
												questionsErrorJson[
													elem.answer.name
												].errorMessage : ''}
										onChange={this.handleChange}
										onBlur={this.handleBlur}
									/>
								);
							}) : null}
				</React.Fragment>
			);
		} else if (answer.questionType === 'multipleOptions') {
			let liClassName = '';
			switch (answer.subQuestionsStructure.cols) {
			case 1:
				liClassName = 'col-12';
				break;
			case 2:
				liClassName = 'col-6';
				break;
			case 3:
				liClassName = 'col-4';
				break;
			case 4:
				liClassName = 'col-3';
				break;
			default:
				liClassName = 'col-12';
			}
			if (answer.subQuestions.length) {
				return (
					<Form.Group as={Col} md={12} controlId={`question-${id}`} >
						<Form.Label>{question}</Form.Label>
						<ul className="row list-unstyled question-sub-form">
							{answer.subQuestions.map((subElem) => {
								return (<li
									key={subElem.id}
									className={liClassName}>
									<Field
										cols="2"
										controlId={subElem.id}
										name={subElem.answer.name}
										prefix={subElem.answer.prefix}
										suffix={subElem.answer.suffix}
										hint={subElem.answer.hint}
										minLength={subElem.answer.minLength}
										maxLength={subElem.answer.maxLength}
										dataType={subElem.answer.dataType}
										type=
											{subElem
												.answer.fieldType || undefined}
										options=
											{subElem
												.answer.options || undefined}
										component={stringToComponentMapper[
											subElem.answer.fieldType
										]}
										label={subElem.question}
										defaultValue={questionsAnsJson[
											subElem.answer.name
										]}
										error={(questionsErrorJson[
											subElem.answer.name
										] !== undefined &&
											questionsErrorJson[
												subElem.answer.name
											] !== '' && questionsErrorJson[
											subElem.answer.name
										] !== null) ?
											questionsErrorJson[
												subElem.answer.name
											].errorMessage : ''}
										onChange={this.handleChange}
										onBlur={this.handleBlur}
									/>
								</li>);
							})}
						</ul>
					</Form.Group>
				);
			}
			return null;
		}
	}

	render() {
		return (
			<React.Fragment>
				{this.getSelectedQuestion()}
			</React.Fragment>
		);
	}
}

const mapStateToProps = state => {
	return {
		questionsErrorJson: state.eligibilityQuestionsReducer
			.questionsErrorJson,
		questionsAnsJson: state.eligibilityQuestionsReducer.questionsAnsJson,
		questions: state.eligibilityQuestionsReducer.pageData
	};
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		setAnswerData,
		setProgressData,
		setErrorData
	},
	dispatch
);

QuestionGenerator.propTypes = {
	id: PropTypes.string.isRequired,
	question: PropTypes.string.isRequired,
	refId: PropTypes.string,
	questionsAnsJson: PropTypes.any,
	questionsErrorJson: PropTypes.any,
	questions: PropTypes.any,
	descriptiveText: PropTypes.arrayOf(
		PropTypes.shape({
			word: PropTypes.string.isRequired,
			description: PropTypes.string.isRequired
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
		prefix: PropTypes.string,
		suffix: PropTypes.string,
		hint: PropTypes.string,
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
						word: PropTypes.string.isRequired,
						description: PropTypes.string.isRequired
					})
				),
				answer: PropTypes.shape({
					fieldType: PropTypes.string,
					dataType: PropTypes.string,
					defaultValue: PropTypes.string,
					name: PropTypes.string,
					prefix: PropTypes.string,
					suffix: PropTypes.string,
					hint: PropTypes.string,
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
	}),
	getAvailableFieldNames: PropTypes.func,
	setAnswerData: PropTypes.func,
	setErrorData: PropTypes.func,
	getNumberOfQuestionsAttemped: PropTypes.func,
	setProgressData: PropTypes.func

};

export default connect(mapStateToProps, mapDispatchToProps)(QuestionGenerator);
