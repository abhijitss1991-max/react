/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the create account and form field data
 */

import CONFIG from '../../config/index';
import { signUpService, signUpSave } from './signUpService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchSignUpDataBegin = () => ({
	type: types.FETCH_SIGN_UP_DATA_BEGIN
});

// Data fetching the successful.
export const fetchSignUpDataSuccess = data => ({
	type: types.FETCH_SIGN_UP_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchSignUpDataFailure = error => ({
	type: types.FETCH_SIGN_UP_DATA_FAILURE,
	payload: { error }
});

// Start saving the data.
export const saveSignUpDataBegin = () => ({
	type: types.SAVE_SIGN_UP_DATA_BEGIN
});

// Data saving the successful.
export const saveSignUpDataSuccess = data => ({
	type: types.SAVE_SIGN_UP_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const saveSignUpDataFailure = error => ({
	type: types.SAVE_SIGN_UP_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const validateSignUpDataInvalid = data => ({
	type: types.VALIDATE_SIGN_UP_DATA_INVALID,
	payload: { data }
});


let attempt = 0;
export const fetchSignUpData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchSignUpDataBegin());
		return new Promise(resolve => {
			signUpService(languageId, stateId)
				.then(signupData => {
					dispatch(
						fetchSignUpDataSuccess(
							signupData.data
						)
					);
					resolve();
					return signupData.data;
				})
				.catch(err => {
					attempt++;
					/* istanbul ignore next */
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchSignUpData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchSignUpDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};

export const saveSignUpData = function (languageId, signUpData) {
	return dispatch => {
		dispatch(saveSignUpDataBegin());
		return new Promise(resolve => {
			signUpSave(signUpData)
				.then(resData => {
					if(+resData.statusCode === 200){
						/* istanbul ignore  next */
						dispatch(
							saveSignUpDataSuccess(
								resData
							)
						);
					}else{
						dispatch(
							validateSignUpDataInvalid(
								resData
							)
						);
					}
					resolve(resData.data);
					return resData.data;
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(
						saveSignUpDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				});
		});
	};
};
