/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the dashboard my account and form field data
 */

import CONFIG from '../../config/index';
import { myAccountService, myAccountAPIService } from './dashboardMyAccountService';
import {
	FETCH_MY_ACCOUNT_DATA_BEGIN,
	FETCH_MY_ACCOUNT_DATA_SUCCESS,
	FETCH_MY_ACCOUNT_DATA_FAILURE,
	FETCH_MY_ACCOUNT_API_DATA_BEGIN,
	FETCH_MY_ACCOUNT_API_DATA_SUCCESS,
	FETCH_MY_ACCOUNT_API_DATA_FAILURE,
	FETCH_MY_ACCOUNT_API_DATA_INVALID
} from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { reject } from 'q';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill"
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'
import Storage from '../../utils/storage';

// Start fetching the data.
export const fetchMyAccountDataBegin = () => ({
	type: FETCH_MY_ACCOUNT_DATA_BEGIN
});

// Data fetching the successful.
export const fetchMyAccountDataSuccess = data => ({
	type: FETCH_MY_ACCOUNT_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchMyAccountDataFailure = error => ({
	type: FETCH_MY_ACCOUNT_DATA_FAILURE,
	payload: { error }
});

// Start fetching the data.
export const fetchMyAccountAPIDataBegin = () => ({
	type: FETCH_MY_ACCOUNT_API_DATA_BEGIN
});

// Data fetching the successful.
export const fetchMyAccountAPIDataSuccess = data => ({
	type: FETCH_MY_ACCOUNT_API_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchMyAccountAPIDataFailure = error => ({
	type: FETCH_MY_ACCOUNT_API_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const fetchMyAccountAPIDataInvalid = data => ({
	type: FETCH_MY_ACCOUNT_API_DATA_INVALID,
	payload: { data }
});

let attempt = 0;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();

export const fetchMyAccountData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchMyAccountDataBegin());
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
			myAccountService(languageId, stateId)
				.then(resData => {
					attempt++;
				/* istanbul ignore if */
					if (resData.statusCode !== 200) {
						if (attempt < CONFIG.api.attemptAllowed) {
							createSetTimeoutPolyFill(() => {
								dispatch(
									fetchMyAccountData(
										languageId,
										stateId
									)
								);
							}, CONFIG.api.attemptInterval);
						} else {
							attempt = 0;
							dispatch(
								fetchMyAccountDataFailure(
									ERROR_MESSAGES[languageId]
								)
							);
						}
					} else {
						attempt = 0;
						dispatch(
							fetchMyAccountDataSuccess(
								resData.data
							)
						);
						resolve();
						return resData.data;
					}
				})
				.catch(err => {
					attempt++;
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchMyAccountData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchMyAccountDataFailure(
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
/* istanbul ignore next */
export const fetchMyAccountAPIData = function (authToken, consumerAccountId, languageId) {
	return dispatch => {
		dispatch(fetchMyAccountAPIDataBegin());
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
			myAccountAPIService(authToken, consumerAccountId)
				.then(resData => {
					/* istanbul ignore if */
					//Because of authToken , Unable to test this portion
					if (+resData.statusCode === 200 && resData.success) {
						dispatch(
							fetchMyAccountAPIDataSuccess(
								resData
							)
						);
						resolve(resData);
					} else {
						dispatch(
							fetchMyAccountAPIDataInvalid(
								resData
							)
						);
						reject(null);
					}
				})
				.catch(err => {
					dispatch(
						fetchMyAccountAPIDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
					reject(null);
				});
				clearIntervalPolyFill(interval);
				}
			}, 1000);
		});
	};
};
