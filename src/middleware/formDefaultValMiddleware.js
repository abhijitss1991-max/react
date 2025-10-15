
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Sets the page wise question, user answers,
 * validation error messages and eligibility
 * question progress.
 */

import {
	setAnswerData,
	setErrorData,
	setCurPageSizeData,
	setCurPagePositionData,
	setIsInitAnswerData
} from '../actions/eligibilityQuestions/eligibilityQuestionsActions';
import * as types from '../actions/actionTypes';

export const eligibilityQuestionsDataMiddleware =
	function ({ dispatch, getState }) {
		return next => {
			return action => {
				const {
					isInitAnswer,
					questionsErrorJson
				} = getState().eligibilityQuestionsReducer;

				// do your stuff
				if (
					action.type === types
						.FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS
				) {
					const questionsJson = {};
					let errorJson = {};
					const pagesJsonArr =
						action.payload.data
							.content.eligibilityQuestions.content.pages.slice();
					const pageSizeJson = {
						curPageSize: pagesJsonArr.length
					};
					const curPagePositionJson = {
						curPagePosition: 1
					};
					let count = 1;
					pagesJsonArr.forEach((page, pageIndex) => {
						if (pageIndex === 0) {
							action.payload.data
								.content.banner.content.paragraph.text =
								page.banner.paragraph.text;
						}

						let pageJson = null;
						pageJson = { ...page };
						page.questions.forEach((question, index) => {
							const questionJson = { ...question };
							questionJson.question =
								count + '. ' + questionJson.question;
							count++;
							if (question.answer.questionType === 'formField') {
								questionsJson[question.answer.name] =
									question.answer.defaultValue;
								if (isInitAnswer === 0) {
									errorJson[question.answer.name] = null;
								} else {
									errorJson = getValidation(question
										.answer.validations, question.answer.name, questionsErrorJson, errorJson);
								}
								question.answer.subQuestions
									.forEach(subQuestion => {
										questionsJson[subQuestion.answer.name] =
											subQuestion.answer.defaultValue;
										if (isInitAnswer === 0) {
											errorJson[
												subQuestion.answer.name
											] = null;
										} else {
											errorJson = getValidation(subQuestion
												.answer.validations, subQuestion.answer.name, questionsErrorJson, errorJson);
										}
									});
							} else {
								question.answer.subQuestions
									.forEach(subQuestion => {
										questionsJson[subQuestion.answer.name] =
											subQuestion.answer.defaultValue;
										if (isInitAnswer === 0) {
											errorJson[
												subQuestion.answer.name
											] = null;
										} else {
											errorJson = getValidation(subQuestion
												.answer.validations, subQuestion.answer.name, questionsErrorJson, errorJson);
										}
									});
							}
							pageJson.questions.splice(index, 1, questionJson);
						});
						pagesJsonArr.push(pageJson);
					});

					if (isInitAnswer === 0) {
						dispatch(setAnswerData(questionsJson));
						dispatch(setIsInitAnswerData({
							isInitAnswer: 1
						}));
						dispatch(setCurPageSizeData(pageSizeJson));
						dispatch(setCurPagePositionData(curPagePositionJson));
					}
					dispatch(setErrorData(errorJson));
				}
				return next(action);
			};
		};
	};

function getValidation(question_answer_validations, question_answer_name, questionsErrorJson, errorJson) {
	for (let validation of question_answer_validations) {
		if (validation &&
			questionsErrorJson[
			question_answer_name
			] !== null &&
			questionsErrorJson[
				question_answer_name
			].type === validation.type
		) {
			errorJson[question_answer_name] = {
				type: validation.type,
				errorMessage: validation
					.errorMessage
			};
		}
	}
	return errorJson;
}
