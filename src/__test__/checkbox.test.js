/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Checkbox from '../components/FormElements/Checkbox/checkbox';
import Select from '../components/FormElements/Select/select';
import Input from '../components/FormElements/Input/input';
import Radio from '../components/FormElements/Radio/radio';
import {
	eligibilityQuestionsService
} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import axios from "axios";
jest.mock("axios");

const data = require("./__mocks__/eligibilityQuestionsMockDataAxios.json");

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

let eligibilityQuestionsPageData = {};
const questionAnsjson = {
	sizeOfHousehold: 0,
	anyoneDisabledInHousehold: 'yes',
	anyoneEnrolledInCollege: 'no',
	anyonePregnantInHousehold: 'yes',
	anyoneUSCitizenInHousehold: 'yes',
	doMembersPurchaseAndPrepareMeals: 'no',
	monthlyIncomeFromOtherSources: 50,
	monthlyIncomeOfHousehold: 20,
	monthlySpentOnHeatingAndCooling: 35,
	monthlySpentOnRentOrMortage: 45,
	numberOfBabiesExcepted: 2,
	numberOfPeopleAgeAbove64: 3,
	numberOfPeopleAgeBelow18: 2,
	numberOfPeopleAgeBetween19and59: 2,
	numberOfPeopleAgeBetween60and64: 3
};
const inputCheckbox = {
	value: '',
	onChange: function () { }
};
const inputSelect = {
	value: '',
	onChange: function () { }
};
const inputRadio = {
	value: '',
	onChange: function () { }
};
const inputInput = {
	value: '',
	onChange: function () { }
};
const questionsErrorJson = {
	anyoneDisabledInHousehold: null,
	anyoneEnrolledInCollege: null,
	anyonePregnantInHousehold: null,
	anyoneUSCitizenInHousehold: null,
	doMembersPurchaseAndPrepareMeals: null,
	monthlyIncomeFromOtherSources: null,
	monthlyIncomeOfHousehold: null,
	monthlySpentOnHeatingAndCooling: null,
	monthlySpentOnRentOrMortage: null,
	numberOfBabiesExcepted: null,
	numberOfPeopleAgeAbove64: null,
	numberOfPeopleAgeBelow18: null,
	numberOfPeopleAgeBetween19and59: null,
	numberOfPeopleAgeBetween60and64: null,
	sizeOfHousehold: null
};

describe('Form element Checkbox Component Testing: ', () => {
	test('EligibilityQuestionsService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		eligibilityQuestionsPageData =
			await eligibilityQuestionsService(languageId, stateId);
		expect(eligibilityQuestionsPageData.statusCode).toBe(200);
		eligibilityQuestionsPageData = eligibilityQuestionsPageData.data;
		expect(eligibilityQuestionsPageData.errno).toBeUndefined();
		expect(eligibilityQuestionsPageData.config).not.toBeNull();
		expect(eligibilityQuestionsPageData.content).not.toBeNull();
	}, 60000);

	test('Form element Checkbox Component should have all the required props',
		() => {
			eligibilityQuestionsPageData.content.eligibilityQuestions
				.content.pages.map(function (page) {
					page.questions.map(function (question) {
						expect(question.id).toBeDefined();
						expect(question.id).not.toBeNull();
						expect(question.question).toBeDefined();
						expect(question.question).not.toBeNull();
						expect(question.descriptiveText).toBeDefined();
						if (question.descriptiveText.length > 0) {
							question.descriptiveText.map(function (text) {
								expect(text.word).toBeDefined();
								expect(text.word).not.toBeNull();
								expect(text.description).toBeDefined();
								expect(text.description).not.toBeNull();
							});
						}
						expect(question.answer).not.toBeNull();
						expect(question.answer).toBeDefined();
						expect(question.answer.fieldType).toBeDefined();
						expect(question.answer.fieldType).not.toBeNull();
						if (question.answer.fieldType === 'checkbox') {
							expect(question.answer.dataType).toBeDefined();
							expect(question.answer.dataType).not.toBeNull();
							expect(question.answer.options).toBeDefined();
							if (question.answer.options.length > 0) {
								question.answer.options.map(function (option) {
									expect(option.value).toBeDefined();
									expect(option.value).not.toBeNull();
									expect(option.title).toBeDefined();
									expect(option.title).not.toBeNull();
								});
							}
							render(
								<Router>
									<Checkbox
										input={inputCheckbox}
										cols="1"
										controlId={question.id}
										name={question.answer.name}
										prefix={question.answer.prefix}
										suffix={question.answer.suffix}
										hint={question.answer.hint}
										minLength={question.answer.minLength}
										maxLength={question
											.answer.maxLength}
										descriptiveText={question
											.descriptiveText}
										dataType={question.answer.dataType}
										type={question.answer.fieldType}
										options={question.answer.options}
										component={question.answer.fieldType}
										label={question.question}
										defaultValue={questionAnsjson[question
											.answer.name]}
										error={(questionsErrorJson[question
											.answer.name] !== undefined &&
											questionsErrorJson[
												question.answer.name
											] !== ''
											&& questionsErrorJson[
												question.answer.name
											] !== null)
											? questionsErrorJson[question
												.answer.name].errorMessage : ''}
										onChange={() => { }}
										onBlur={() => { }}
									/>
								</Router>
							);
						}
						if (question.answer.subQuestions.length > 0) {
							question.answer
								.subQuestions.map(function (subQuestion) {
									expect(subQuestion.id).toBeDefined();
									expect(subQuestion.id).not.toBeNull();
									expect(subQuestion.question).toBeDefined();
									expect(subQuestion.question).not.toBeNull();
									expect(subQuestion.descriptiveText)
										.toBeDefined();
									if (
										subQuestion.descriptiveText.length > 0
									) {
										subQuestion.descriptiveText.map(
											function (text) {
												expect(text.word).toBeDefined();
												expect(text.word).not
													.toBeNull();
												expect(text.description)
													.toBeDefined();
												expect(text.description)
													.not.toBeNull();
											});
									}
									expect(subQuestion.answer).not.toBeNull();
									expect(subQuestion.answer).toBeDefined();
									expect(subQuestion.answer.fieldType)
										.toBeDefined();
									expect(subQuestion.answer.fieldType)
										.not.toBeNull();
									if (
										subQuestion
											.answer.fieldType === 'checkbox'
									) {
										expect(subQuestion.answer.dataType)
											.toBeDefined();
										expect(subQuestion.answer.dataType)
											.not.toBeNull();
										expect(subQuestion.answer.options)
											.toBeDefined();
										if (
											subQuestion
												.answer.options.length > 0
										) {
											subQuestion.answer.options.map(
												function (option) {
													expect(option.value)
														.toBeDefined();
													expect(option.value)
														.not.toBeNull();
													expect(option.title)
														.toBeDefined();
													expect(option.title)
														.not.toBeNull();
												});
										}
										render(
											<Router>
												<Checkbox
													input={inputCheckbox}
													cols="1"
													controlId={subQuestion.id}
													name={subQuestion
														.answer.name}
													prefix={subQuestion
														.answer.prefix}
													suffix={subQuestion
														.answer.suffix}
													hint={subQuestion
														.answer.hint}
													minLength={subQuestion
														.answer.minLength}
													maxLength={subQuestion
														.answer.maxLength}
													descriptiveText={subQuestion
														.descriptiveText}
													dataType={subQuestion
														.answer.dataType}
													type={subQuestion
														.answer.fieldType}
													options={subQuestion
														.answer.options}
													component={subQuestion
														.answer.fieldType}
													label={subQuestion.question}
													defaultValue=
														{questionAnsjson[
															subQuestion
																.answer.name
														]}
													error=
														{(questionsErrorJson[
															subQuestion
																.answer.name
														] !== undefined &&
														questionsErrorJson[
															subQuestion
																.answer.name
														] !== '' &&
														questionsErrorJson[
															subQuestion
																.answer.name
														] !== null)
															?
															questionsErrorJson[
																subQuestion
																	.answer.name
															].errorMessage : ''}
													onChange={() => { }}
													onBlur={() => { }}
												/>
											</Router>
										);
									}
								});
						}
					});
				});
		}, 60000);

	it('Rendering checkbox without crashing', () => {

		eligibilityQuestionsPageData.content.eligibilityQuestions
			.content.pages.map(function (page) {
				page.questions.map(function (question) {
					expect(question.id).toBeDefined();
					expect(question.id).not.toBeNull();
					expect(question.question).toBeDefined();
					expect(question.question).not.toBeNull();
					expect(question.descriptiveText).toBeDefined();
					if (question.descriptiveText.length > 0) {
						question.descriptiveText.map(function (text) {
							expect(text.word).toBeDefined();
							expect(text.word).not.toBeNull();
							expect(text.description).toBeDefined();
							expect(text.description).not.toBeNull();
						});
					}
					expect(question.answer).not.toBeNull();
					expect(question.answer).toBeDefined();
					expect(question.answer.fieldType).toBeDefined();
					expect(question.answer.fieldType).not.toBeNull();
					expect(question.answer.dataType).toBeDefined();
					expect(question.answer.dataType).not.toBeNull();
					expect(question.answer.options).toBeDefined();
					if (question.answer.options.length > 0) {
						question.answer.options.map(function (option) {
							expect(option.value).toBeDefined();
							expect(option.value).not.toBeNull();
							expect(option.title).toBeDefined();
							expect(option.title).not.toBeNull();
						});
					}

					const checkbox = mount(
						<Router>
							<Checkbox
								input={inputCheckbox}
								cols="1"
								controlId={question.id}
								name={question.answer.name}
								prefix={question.answer.prefix}
								suffix={question.answer.suffix}
								hint={question.answer.hint}
								minLength={question.answer.minLength}
								maxLength={question.answer.maxLength}
								descriptiveText={question.descriptiveText}
								dataType={question.answer.dataType}
								type={question.answer.fieldType}
								options={question.answer.options}
								component={question.answer.fieldType}
								label={question.question}
								defaultValue={questionAnsjson[
									question.answer.name
								]}
								error=
									{(questionsErrorJson[
										question
											.answer.name
									] !== undefined &&
									questionsErrorJson[
										question
											.answer.name
									] !== '' &&
									questionsErrorJson[
										question
											.answer.name
									] !== null) ?
										questionsErrorJson[
											question
												.answer.name
										].errorMessage : ''}
								onChange={() => { }}
								onBlur={() => { }}
							/>
						</Router>
					);
					expect(checkbox.debug()).toMatchSnapshot();
				});
			});
	}, 60000);

	it('Rendering select without crashing', () => {

		eligibilityQuestionsPageData.content.eligibilityQuestions
			.content.pages.map(function (page) {
				page.questions.map(function (question) {
					expect(question.id).toBeDefined();
					expect(question.id).not.toBeNull();
					expect(question.question).toBeDefined();
					expect(question.question).not.toBeNull();
					expect(question.descriptiveText).toBeDefined();
					if (question.descriptiveText.length > 0) {
						question.descriptiveText.map(function (text) {
							expect(text.word).toBeDefined();
							expect(text.word).not.toBeNull();
							expect(text.description).toBeDefined();
							expect(text.description).not.toBeNull();
						});
					}
					expect(question.answer).not.toBeNull();
					expect(question.answer).toBeDefined();
					expect(question.answer.fieldType).toBeDefined();
					expect(question.answer.fieldType).not.toBeNull();
					expect(question.answer.dataType).toBeDefined();
					expect(question.answer.dataType).not.toBeNull();
					expect(question.answer.options).toBeDefined();
					if (question.answer.options.length > 0) {
						question.answer.options.map(function (option) {
							expect(option.value).toBeDefined();
							expect(option.value).not.toBeNull();
							expect(option.title).toBeDefined();
							expect(option.title).not.toBeNull();
						});
					}

					const select = mount(
						<Router>
							<Select
								input={inputSelect}
								cols="1"
								controlId={question.id}
								name={question.answer.name}
								descriptiveText={question.descriptiveText}
								dataType={question.answer.dataType}
								type={question.answer.fieldType}
								options={question.answer.options}
								component={question.answer.fieldType}
								label={question.question}
								defaultValue={questionAnsjson[
									question.answer.name
								]}
								error={(questionsErrorJson[question.answer.name] !== undefined && 
										questionsErrorJson[question.answer.name] !== '' &&
										questionsErrorJson[question.answer.name] !== null) ?
										questionsErrorJson[question.answer.name].errorMessage : ''}
								onChange={() => { }}
								onBlur={() => { }}
							/>
						</Router>
					);
					expect(select.debug()).toMatchSnapshot();
				});
			});
	}, 60000);

	it('Rendering Input without crashing', () => {

		eligibilityQuestionsPageData.content.eligibilityQuestions
			.content.pages.map(function (page) {
				page.questions.map(function (question) {
					expect(question.id).toBeDefined();
					expect(question.id).not.toBeNull();
					expect(question.question).toBeDefined();
					expect(question.question).not.toBeNull();
					expect(question.descriptiveText).toBeDefined();
					if (question.descriptiveText.length > 0) {
						question.descriptiveText.map(function (text) {
							expect(text.word).toBeDefined();
							expect(text.word).not.toBeNull();
							expect(text.description).toBeDefined();
							expect(text.description).not.toBeNull();
						});
					}
					expect(question.answer).not.toBeNull();
					expect(question.answer).toBeDefined();
					expect(question.answer.fieldType).toBeDefined();
					expect(question.answer.fieldType).not.toBeNull();
					expect(question.answer.dataType).toBeDefined();
					expect(question.answer.dataType).not.toBeNull();
					expect(question.answer.options).toBeDefined();
					if (question.answer.options.length > 0) {
						question.answer.options.map(function (option) {
							expect(option.value).toBeDefined();
							expect(option.value).not.toBeNull();
							expect(option.title).toBeDefined();
							expect(option.title).not.toBeNull();
						});
					}

					const input = mount(
						<Router>
							<Input
								input={inputInput}
								cols="1"
								controlId={question.id}
								name={question.answer.name}
								prefix={question.answer.prefix}
								suffix={question.answer.suffix}
								hint={question.answer.hint}
								minLength={question.answer.minLength}
								maxLength={question.answer.maxLength}
								descriptiveText={question.descriptiveText}
								dataType={question.answer.dataType}
								type={question.answer.fieldType}
								component={question.answer.fieldType}
								label={question.question}
								defaultValue={questionAnsjson[
									question.answer.name
								]}
								error={(questionsErrorJson[question.answer.name] !== undefined && 
										questionsErrorJson[question.answer.name] !== '' &&
										questionsErrorJson[question.answer.name] !== null) ?
										questionsErrorJson[question.answer.name].errorMessage : ''}
								onChange={() => { }}
								onBlur={() => { }}
							/>
						</Router>
					);
					expect(input.debug()).toMatchSnapshot();
				});
			});
	}, 60000);

	it('Rendering Radio without crashing', () => {

		eligibilityQuestionsPageData.content.eligibilityQuestions
			.content.pages.map(function (page) {
				page.questions.map(function (question) {
					expect(question.id).toBeDefined();
					expect(question.id).not.toBeNull();
					expect(question.question).toBeDefined();
					expect(question.question).not.toBeNull();
					expect(question.descriptiveText).toBeDefined();
					if (question.descriptiveText.length > 0) {
						question.descriptiveText.map(function (text) {
							expect(text.word).toBeDefined();
							expect(text.word).not.toBeNull();
							expect(text.description).toBeDefined();
							expect(text.description).not.toBeNull();
						});
					}
					expect(question.answer).not.toBeNull();
					expect(question.answer).toBeDefined();
					expect(question.answer.fieldType).toBeDefined();
					expect(question.answer.fieldType).not.toBeNull();
					expect(question.answer.dataType).toBeDefined();
					expect(question.answer.dataType).not.toBeNull();
					expect(question.answer.options).toBeDefined();
					if (question.answer.options.length > 0) {
						question.answer.options.map(function (option) {
							expect(option.value).toBeDefined();
							expect(option.value).not.toBeNull();
							expect(option.title).toBeDefined();
							expect(option.title).not.toBeNull();
						});
					}
					const radio = mount(
						<Router>
							<Radio
								input={inputRadio}
								cols="1"
								controlId={question.id}
								name={question.answer.name}
								descriptiveText={question.descriptiveText}
								dataType={question.answer.dataType}
								type={question.answer.fieldType}
								options={question.answer.options}
								component={question.answer.fieldType}
								label={question.question}
								defaultValue={questionAnsjson[
									question.answer.name
								]}
								error={(questionsErrorJson[question.answer.name] !== undefined && 
										questionsErrorJson[question.answer.name] !== '' &&
										questionsErrorJson[question.answer.name] !== null) ?
										questionsErrorJson[question.answer.name].errorMessage : ''}
								onChange={() => { }}
								onBlur={() => { }}
							/>
						</Router>
					);
					expect(radio.debug()).toMatchSnapshot();
				});
			});
	}, 60000);
});
