/*
 * Gets the configuration json for the
 * Renewals Welcome page.
 */

import CONFIG from '../../config/index';
import { renewalIntroductionService } from './renewalProgramService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchRenewalDataBegin = () => ({
	type: types.FETCH_RENEWAL_INTRODUCTION_DATA_BEGIN
});

// Data fetching the successful.
export const fetchRenewalDataSuccess =
	renewalIntroductionData => ({
		type: types.FETCH_RENEWAL_INTRODUCTION_DATA_SUCCESS,
		payload: { renewalIntroductionData }
	});

// Data fetching the failed.
export const fetchRenewalDataFailure = error => ({
	type: types.FETCH_RENEWAL_INTRODUCTION_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
export const fetchRenewalIntroductionData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchRenewalDataBegin());
		return renewalIntroductionService(languageId, stateId)
			.then(renewalIntroductionData => {
				dispatch(
					fetchRenewalDataSuccess(
						renewalIntroductionData.data
					)
				);
				return renewalIntroductionData.data;
			})
			.catch(err => {
				attempt++;
				if (attempt < CONFIG.api.attemptAllowed) {
					createSetTimeoutPolyFill(() => {
						dispatch(
							fetchRenewalIntroductionData(
								languageId,
								stateId
							)
						);
					}, CONFIG.api.attemptInterval);
				} else {
					attempt = 0;
					dispatch(
						fetchRenewalDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				}
			});
	};
};
