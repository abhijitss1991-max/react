/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the application summary and form field data
 */

import CONFIG from '../../config/index';
import { appSummaryService, appSummaryAPIService } from './appSummaryService';
import { 
	FETCH_APP_SUMMARY_DATA_BEGIN,
	FETCH_APP_SUMMARY_DATA_SUCCESS,
	FETCH_APP_SUMMARY_DATA_FAILURE,
	FETCH_APP_SUMMARY_API_DATA_BEGIN,
	FETCH_APP_SUMMARY_API_DATA_SUCCESS,
	FETCH_APP_SUMMARY_API_DATA_FAILURE,
	FETCH_APP_SUMMARY_API_DATA_INVALID,
	SET_APP_SUMMARY_ACTION_DATA
} from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { reject } from 'q';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill"

// Start fetching the data.
export const fetchAppSummaryDataBegin = () => ({
	type: FETCH_APP_SUMMARY_DATA_BEGIN
});

// Data fetching the successful.
export const fetchAppSummaryDataSuccess = data => ({
	type: FETCH_APP_SUMMARY_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchAppSummaryDataFailure = error => ({
	type: FETCH_APP_SUMMARY_DATA_FAILURE,
	payload: { error }
});

// Start fetching the data.
export const fetchAppSummaryAPIDataBegin = () => ({
	type: FETCH_APP_SUMMARY_API_DATA_BEGIN
});

// Data fetching the successful.
export const fetchAppSummaryAPIDataSuccess = data => ({
	type: FETCH_APP_SUMMARY_API_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchAppSummaryAPIDataFailure = error => ({
	type: FETCH_APP_SUMMARY_API_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const fetchAppSummaryAPIDataInvalid = data => ({
	type: FETCH_APP_SUMMARY_API_DATA_INVALID,
	payload: { data }
});

// Action data setting.
export const setAppSummaryActionData = data => ({
	type: SET_APP_SUMMARY_ACTION_DATA,
	payload: { data }
});

let attempt = 0;
export const fetchAppSummaryData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchAppSummaryDataBegin());
		return new Promise(resolve => {
			appSummaryService(languageId, stateId)
				.then(resData => {
					dispatch(
						fetchAppSummaryDataSuccess(
							resData.data
						)
					);
					resolve();
					return resData.data;
				})
				.catch(err => {
					attempt++;
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchAppSummaryData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchAppSummaryDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};

export const fetchAppSummaryAPIData = function (authToken, consumerAccountId, trackingId, languageId) {
	return dispatch => {
		dispatch(fetchAppSummaryAPIDataBegin());
		return new Promise(resolve => {
			appSummaryAPIService(authToken, consumerAccountId, trackingId)
				.then(resData => {
					if (+resData.statusCode === 200 && resData.success) {
						dispatch(
							fetchAppSummaryAPIDataSuccess(
								resData
							)
						);
						resolve(resData);
					} else {
						/* istanbul ignore next */
						dispatch(
							fetchAppSummaryAPIDataInvalid(
								resData
							)
						);
						/* istanbul ignore next */
						reject(null);
					}
				})
				.catch(err => {
					dispatch(
						fetchAppSummaryAPIDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
					reject(null);
				});
		});
	};
};

export const retrieveSavedApplicationData = function (authToken, consumerAccountId, trackingId, languageId) {
	return dispatch => {
		dispatch(fetchAppSummaryAPIDataBegin());
		return new Promise(resolve => {
			appSummaryAPIService(authToken, consumerAccountId, trackingId)
				.then(resData => {
					if (+resData.statusCode === 200 && resData.success) {
						resolve(resData);
					} else {
						/* istanbul ignore next */
						dispatch(
							fetchAppSummaryAPIDataInvalid(
								resData
							)
						);
						/* istanbul ignore next */
						reject(null);
					}
				})
				.catch(err => {
					dispatch(
						fetchAppSummaryAPIDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
					reject(null);
				});
		});
	};
};
