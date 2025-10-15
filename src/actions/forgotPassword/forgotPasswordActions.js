import CONFIG from '../../config/index';
import {
	forgotPasswordService, validateUSerIdService,
	validateSecurityQuestionsService, resetUserPasswordDataService
} from './forgotPasswordService';

import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchForgotPasswordDataBegin = () => ({
	type: types.FETCH_FORGOT_PASSWORD_DATA_BEGIN
});

// Data fetching the successful.
export const fetchForgotPasswordDataSuccess = forgotPasswordData => ({
	type: types.FETCH_FORGOT_PASSWORD_DATA_SUCCESS,
	payload: { forgotPasswordData }
});

// Data fetching the failed.
export const fetchForgotPasswordDataFailure = error => ({
	type: types.FETCH_FORGOT_PASSWORD_DATA_FAILURE,
	payload: { error }
});

// Data fetching the successful
export const validatedUserIdSuccess = validatedUserIdData => ({
	type: types.VALIDATE_USER_ID_SUCCESS,
	payload: { validatedUserIdData }
});

// Data fetching the failed
export const validatedUserIdFaliure = error => ({
	type: types.VALIDATE_USER_ID_FALIURE,
	payload: { error }
});

export const validatedSecurityQuestionsSuccess =
	validatedSecurityQuestionsData => ({
		type: types.VALIDATE_SECURITY_QUESTIONS_SUCCESS,
		payload: { validatedSecurityQuestionsData }
	});

export const validatedSecurityQuestionsFaliure = error => ({
	type: types.VALIDATE_SECURITY_QUESTIONS_FALIURE,
	payload: { error }
});

export const resetUserPasswordDataSuccess = resetUserPasswordAllData => ({
	type: types.RESET_USER_PASSWORD_DATA_SUCCESS,
	payload: { resetUserPasswordData: resetUserPasswordAllData }
});

export const resetUserPasswordDataFailure = error => ({
	type: types.RESET_USER_PASSWORD_DATA_FAILURE,
	payload: { error }
});

export const resetUserPasswordData = function (
	authToken,
	password,
	testFlag = false
) {
	return dispatch => {
		return new Promise(resolve => {
			resetUserPasswordDataService(authToken, password)
				.then(resetUserPasswordAllData => {
					dispatch(
						resetUserPasswordDataSuccess(
							resetUserPasswordAllData
						)
					);
					resolve(resetUserPasswordAllData);
				})
				.catch(/* istanbul ignore  next */(error) => {
					dispatch(
						resetUserPasswordDataFailure(
							error
						)
					);
					resolve(error);
				});
		});
	};
};




export const validateSecurityQuestionsData = function (
	userId,
	questionId,
	answer
) {
	return dispatch => {
		return new Promise(resolve => {
			
			validateSecurityQuestionsService(userId, questionId, answer)
				.then(validatedSecurityQuestionsData => {
					dispatch(
						validatedSecurityQuestionsSuccess(
							validatedSecurityQuestionsData
						)
					);
					resolve(validatedSecurityQuestionsData);
				})
				.catch(
					/* istanbul ignore next */
					(error) => {
					dispatch(
						validatedSecurityQuestionsFaliure(
							error
						)
					);
					resolve(error);
				});
		});
	};
};


export const validateUserIdData = function (
	userId
) {
	return dispatch => {
		return new Promise(resolve => {
			validateUSerIdService(userId)
				.then(validatedUserIdData => {
					dispatch(
						validatedUserIdSuccess(
							validatedUserIdData
						)
					);
					resolve(validatedUserIdData);
				})
				.catch((error) => {
					dispatch(
						validatedUserIdFaliure(
							error
						)
					);
					resolve(error);
				});
		});
	};
};

let attempt = 0;
export const fetchForgotPasswordData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchForgotPasswordDataBegin());
		return new Promise(resolve => {
			forgotPasswordService(languageId, stateId)
				.then(forgotPasswordData => {
					dispatch(
						fetchForgotPasswordDataSuccess(
							forgotPasswordData.data
						)
					);
					resolve(forgotPasswordData.data);
					return forgotPasswordData.data;
				})
				.catch(err => {
					attempt++;
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchForgotPasswordData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchForgotPasswordDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};
