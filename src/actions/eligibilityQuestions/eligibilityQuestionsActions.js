

/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the questions and form field data
 */

import CONFIG from '../../config/index';
import { eligibilityQuestionsService } from './eligibilityQuestionsService';
import { 
	FETCH_ELIGIBILITY_QUESTIONS_DATA_BEGIN,
	FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS,
	FETCH_ELIGIBILITY_QUESTIONS_DATA_FAILURE,
	SET_ANSWER_DATA,
	SET_ERROR_DATA,
	SET_CURRENT_PAGE_POSITION_DATA,
	SET_PROGRESS_DATA,
	SET_CURRENT_PAGE_SIZE_DATA,
	SET_IS_INIT_ANSWER_DATA,
	SET_BANNER_TEXT_DATA,
	RESET_ALL_QUESTION_DATA
} from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchEligibilityQuestionsDataBegin = () => ({
	type: FETCH_ELIGIBILITY_QUESTIONS_DATA_BEGIN
});

// Data fetching the successful.
export const fetchEligibilityQuestionsDataSuccess = data => ({
	type: FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchEligibilityQuestionsDataFailure = error => ({
	type: FETCH_ELIGIBILITY_QUESTIONS_DATA_FAILURE,
	payload: { error }
});

// Set the answers.
export const setAnswerData = data => ({
	type: SET_ANSWER_DATA,
	payload: { ...data }
});

// Set the validation errors.
export const setErrorData = data => ({
	type: SET_ERROR_DATA,
	payload: { ...data }
});

// Set the user current page position.
export const setCurPagePositionData = data => ({
	type: SET_CURRENT_PAGE_POSITION_DATA,
	payload: { ...data }
});

// Set the user progress.
export const setProgressData = data => ({
	type: SET_PROGRESS_DATA,
	payload: { ...data }
});

// Set the current page question size.
export const setCurPageSizeData = data => ({
	type: SET_CURRENT_PAGE_SIZE_DATA,
	payload: { ...data }
});

// Marks the start of questionaire section.
/* istanbul ignore next */
export const setIsInitAnswerData = data => ({
	type: SET_IS_INIT_ANSWER_DATA,
	payload: { ...data }
});

// Set the banner text per page.
export const setBannerTextData = data => ({
	type: SET_BANNER_TEXT_DATA,
	payload: { ...data }
});

// Resets all the store data a the end
// of the screening result or if the
// leaves the questionaire screen.
export const resetAllQuestionData = () => ({
	type: RESET_ALL_QUESTION_DATA,
	payload: {}
});

let attempt = 0;
export const fetchEligibilityQuestionsData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchEligibilityQuestionsDataBegin());
		return new Promise(resolve => {
			eligibilityQuestionsService(languageId, stateId)
				.then(eligibilityQuestionsData => {
					dispatch(
						fetchEligibilityQuestionsDataSuccess(
							eligibilityQuestionsData.data
						)
					);
					resolve();
					return eligibilityQuestionsData.data;
				})
				.catch(err => {
					attempt++;
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchEligibilityQuestionsData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchEligibilityQuestionsDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};

export const resetAllEligibilityQuestionData = function () {
/* istanbul ignore next */
	return dispatch => {
		dispatch(
			resetAllQuestionData()
		);
	};
};
