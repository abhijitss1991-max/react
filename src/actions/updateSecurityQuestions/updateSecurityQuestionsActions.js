/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the updateSecurityQuestions and form field data
 */

import CONFIG from '../../config/index';
import { updateSecurityQuestionsService, updateSecurityQuestionsSave } from './updateSecurityQuestionsService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchUpdateSecurityQuestionsDataBegin = () => ({
	type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_BEGIN
});

// Data fetching the successful.
export const fetchUpdateSecurityQuestionsDataSuccess = data => ({
	type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchUpdateSecurityQuestionsDataFailure = error => ({
	type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_FAILURE,
	payload: { error }
});

// Start saving the data.
export const saveUpdateSecurityQuestionsDataBegin = () => ({
	type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_BEGIN
});

// Data saving the successful.
export const saveUpdateSecurityQuestionsDataSuccess = data => ({
	type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const saveUpdateSecurityQuestionsDataFailure = error => ({
	type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const validateUpdateSecurityQuestionsDataInvalid = data => ({
	type: types.VALIDATE_SECURITY_QUESTION_UPDATE_DATA_INVALID,
	payload: { data }
});


let attempt = 0;
export const fetchUpdateSecurityQuestionsData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchUpdateSecurityQuestionsDataBegin());
		return new Promise(resolve => {
			updateSecurityQuestionsService(languageId, stateId)
				.then(updateSecurityQuestionsData => {

						dispatch(
							fetchUpdateSecurityQuestionsDataSuccess(
								updateSecurityQuestionsData.data
							)
						);
						resolve();
						return updateSecurityQuestionsData.data;

				})
				.catch(err => {
					attempt++;
					/* istanbul ignore next */
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchUpdateSecurityQuestionsData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchUpdateSecurityQuestionsDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						/* istanbul ignore next */
						logErrorService(err)
					}
				});
		});
	};
};

export const saveUpdateSecurityQuestionsData = function (languageId, updateSecurityQuestionsData) {
	return dispatch => {
		dispatch(saveUpdateSecurityQuestionsDataBegin());
		return new Promise(resolve => {
			updateSecurityQuestionsSave(updateSecurityQuestionsData)
				.then(resData => {
					if (+resData.statusCode === 200) {
						dispatch(
							saveUpdateSecurityQuestionsDataSuccess(
								resData
							)
						);
					} else {
						dispatch(
							validateUpdateSecurityQuestionsDataInvalid(
								resData
							)
						);
					}
					resolve(resData);
					return resData;
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(
						saveUpdateSecurityQuestionsDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				});
		});
	};
};
