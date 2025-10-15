/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the PersonalInfoUpdate and form field data
 */

import CONFIG from '../../config/index';
import { personalInfoUpdateService, personalInfoUpdateSave } from './personalInfoUpdateService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'
import Storage from '../../utils/storage';

// Start fetching the data.
export const fetchPersonalInfoUpdateDataBegin = () => ({
	type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_BEGIN
});

// Data fetching the successful.
export const fetchPersonalInfoUpdateDataSuccess = data => ({
	type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchPersonalInfoUpdateDataFailure = error => ({
	type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_FAILURE,
	payload: { error }
});

// Start saving the data.
export const savePersonalInfoUpdateDataBegin = () => ({
	type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_BEGIN
});

// Data saving the successful.
export const savePersonalInfoUpdateDataSuccess = data => ({
	type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const savePersonalInfoUpdateDataFailure = error => ({
	type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const validatePersonalInfoUpdateDataInvalid = data => ({
	type: types.VALIDATE_PERSONAL_INFO_UPDATE_DATA_INVALID,
	payload: { data }
});


let attempt = 0;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
export const fetchPersonalInfoUpdateData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchPersonalInfoUpdateDataBegin());
		return new Promise(resolve => {
		// added below condition for refresh sceario after new token get update only service call will trigger
		/* istanbul ignore next */
		var interval = setIntervalPolyFill(() => {
			if (Storage.getItem('isFirstTime') === "false") {
			personalInfoUpdateService(languageId, stateId)
				.then(personalInfoUpdateData => {
					dispatch(
						fetchPersonalInfoUpdateDataSuccess(
							personalInfoUpdateData.data
						)
					);
					resolve();
					return personalInfoUpdateData.data;
				})
				.catch(err => {
					/* istanbul ignore next */
					attempt++;
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchPersonalInfoUpdateData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchPersonalInfoUpdateDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
				clearIntervalPolyFill(interval);
				}
			}, 1000);
		});
	};
};

export const savePersonalInfoUpdateData = function (languageId, personalInfoUpdateData) {
	return dispatch => {
		dispatch(savePersonalInfoUpdateDataBegin());
		return new Promise(resolve => {
			personalInfoUpdateSave(personalInfoUpdateData)
				.then(resData => {
					if(resData.statusCode === 200){
						dispatch(
							savePersonalInfoUpdateDataSuccess(
								resData
							)
						);
					}else{
						dispatch(
							validatePersonalInfoUpdateDataInvalid(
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
						savePersonalInfoUpdateDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};
