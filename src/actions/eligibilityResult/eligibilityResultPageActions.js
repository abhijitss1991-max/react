

/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * screening result page.
 */

import CONFIG from '../../config/index';
import {
	eligibilityResultPageService
} from './eligibilityResultPageService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchEligibilityResultPageDataBegin = () => ({
	type: types.FETCH_ELIGIBILITY_RESULT_PAGE_DATA_BEGIN
});

// Data fetching the successful.
export const fetchEligibilityResultPageDataSuccess =
	eligibilityResultPageData => ({
		type: types.FETCH_ELIGIBILITY_RESULT_PAGE_DATA_SUCCESS,
		payload: { eligibilityResultPageData }
	});

// Data fetching the failed.
export const fetchEligibilityResultPageDataFailure = error => ({
	type: types.FETCH_ELIGIBILITY_RESULT_PAGE_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
export const fetchEligibilityResultPageData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchEligibilityResultPageDataBegin());
		return eligibilityResultPageService(languageId, stateId)
			.then(eligibilityResultPageData => {
				attempt++;
				if (eligibilityResultPageData.statusCode !== 200) {
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchEligibilityResultPageData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchEligibilityResultPageDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
					}
				} else {
					attempt = 0;
					dispatch(
						fetchEligibilityResultPageDataSuccess(
							eligibilityResultPageData.data
						)
					);
					return eligibilityResultPageData.data;
				}
			})
			.catch(err => {
				attempt++;
				if (attempt < CONFIG.api.attemptAllowed) {
					createSetTimeoutPolyFill(() => {
						dispatch(
							fetchEligibilityResultPageData(
								languageId,
								stateId
							)
						);
					}, CONFIG.api.attemptInterval);
				} else {
					attempt = 0;
					dispatch(
						fetchEligibilityResultPageDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				}
			});
	};
};
