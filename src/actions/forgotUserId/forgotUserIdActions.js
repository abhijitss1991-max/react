import CONFIG from '../../config/index';
import { forgotUserIdService } from './forgotUserIdService';
import { validateUserInfoService } from './forgotUserIdService';
import { validateUserIdSecurityQuestionsService } from './forgotUserIdService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchForgotUserIdDataBegin = () => ({
	type: types.FETCH_FORGOT_USERID_DATA_BEGIN
});

// Data fetching the successful.
export const fetchForgotUserIdDataSuccess = forgotUserIdData => ({
	type: types.FETCH_FORGOT_USERID_DATA_SUCCESS,
	payload: { forgotUserIdData }
});

// Data fetching the failed.
export const fetchForgotUSerIdDataFailure = error => ({
	type: types.FETCH_FORGOT_USERID_DATA_FAILURE,
	payload: { error }
});
//https://conduent-middleware.oitsystems.com/nodebackend/user/forgotuserid

// Data fetching the successful.
export const validatedUserInfoSuccess = validatedUserInfoData => ({
	type: types.VALIDATE_USER_INFO_SUCCESS,
	payload: { validatedUserInfoData }
});

// Data fetching the failed
export const validatedUserInfoFaliure = error => ({
	type: types.VALIDATE_USER_INFO_FAILURE,
	payload: { error }
});

export const validatedUserIdSecurityQuestionsSuccess =
validatedUserIdSecurityQuestionsData => ({
	type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_SUCCESS,
	payload: { validatedUserIdSecurityQuestionsData }
});

export const validatedUserIdSecurityQuestionsFailure = error =>({
	type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_FAILURE,
	payload: { error }

});

export const validateUserIdSecurityQuestionsData = function (
	firstName,
	lastName,
	emailId,
	questionId,
	answer
) {
	return dispatch => {
		return new Promise(resolve => {
			validateUserIdSecurityQuestionsService(
				firstName,
				lastName,
				emailId,
				questionId,
				answer
			)
				.then(validatedUserIdSecurityQuestionsData => {
					dispatch(
						validatedUserIdSecurityQuestionsSuccess(
							validatedUserIdSecurityQuestionsData
						)
					);
					resolve(validatedUserIdSecurityQuestionsData);
				})
				.catch(/* istanbul ignore  next */(error) => {
					dispatch(
						validatedUserIdSecurityQuestionsFailure(
							error
						)
					);
					resolve(error);
				});
		});
	};
};


export const validateUserInfoData = function (
	firstName,
	lastName,
	emailId
) {
	return dispatch => {
		return new Promise(resolve => {
			validateUserInfoService(firstName,lastName,emailId)
				.then(validatedUserInfoData => {
					dispatch(
						validatedUserInfoSuccess(
							validatedUserInfoData
						)
					);
					resolve(validatedUserInfoData);
				})
				.catch(/* istanbul ignore  next */(error) => {
					dispatch(
						validatedUserInfoFaliure(
							error
						)
					);
					resolve(error);
				});
		});
	};
};

let attempt = 0;
export const fetchForgotUserIdData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchForgotUserIdDataBegin());
		return new Promise(resolve => {
			forgotUserIdService(languageId, stateId)
				.then(forgotUserIdData => {
					dispatch(
						fetchForgotUserIdDataSuccess(
							forgotUserIdData.data
						)
					);
					resolve(forgotUserIdData.data);
					return forgotUserIdData.data;
				})
				.catch(err => {
					attempt++;
					/* istanbul ignore next */
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchForgotUserIdData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchForgotUSerIdDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};
