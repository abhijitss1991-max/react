/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the voter registration data
 */

import CONFIG from '../../config/index';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { voterRegistrationService } from './voterRegistrationService';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchVoterRegistrationDataBegin = () => ({
	type: types.FETCH_VOTER_REGISTRATION_DATA_BEGIN
});

// Data fetching the successful.
export const fetchVoterRegistrationDataSuccess = data => ({
	type: types.FETCH_VOTER_REGISTRATION_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchVoterRegistrationDataFailure = error => ({
	type: types.FETCH_VOTER_REGISTRATION_DATA_FAILURE,
	payload: { error }
});


let attempt = 0;
export const fetchVoterRegistrationData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchVoterRegistrationDataBegin());
		return new Promise(resolve => {
			voterRegistrationService(languageId, stateId)
				.then(resData => {
					dispatch(
						fetchVoterRegistrationDataSuccess(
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
								fetchVoterRegistrationData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchVoterRegistrationDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};
