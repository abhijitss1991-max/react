/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the what next data
 */

import CONFIG from '../../config/index';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { whatNextService } from './whatNextService';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchWhatNextDataBegin = () => ({
	type: types.FETCH_WHAT_NEXT_DATA_BEGIN
});

// Data fetching the successful.
export const fetchWhatNextDataSuccess = data => ({
	type: types.FETCH_WHAT_NEXT_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchWhatNextDataFailure = error => ({
	type: types.FETCH_WHAT_NEXT_DATA_FAILURE,
	payload: { error }
});


let attempt = 0;
export const fetchWhatNextData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchWhatNextDataBegin());
		return new Promise(resolve => {
			whatNextService(languageId, stateId)
				.then(resData => {
					dispatch(
						fetchWhatNextDataSuccess(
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
								fetchWhatNextData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchWhatNextDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};
