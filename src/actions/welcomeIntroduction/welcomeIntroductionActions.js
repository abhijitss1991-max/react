/*
 * Gets the configuration json for the
 * Welcome & Introduction page.
 */

import CONFIG from '../../config/index';
import {
	welcomeIntroductionService
} from './welcomeIntroductionService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchWelcomeIntroductionDataBegin = () => ({
	type: types.FETCH_WELCOME_INTRODUCTION_DATA_BEGIN
});

// Data fetching the successful.
export const fetchWelcomeIntroductionDataSuccess =
	welcomeIntroductionData => ({
		type: types.FETCH_WELCOME_INTRODUCTION_DATA_SUCCESS,
		payload: { welcomeIntroductionData }
	});

// Data fetching the failed.
export const fetchWelcomeIntroductionDataFailure = error => ({
	type: types.FETCH_WELCOME_INTRODUCTION_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
export const fetchWelcomeIntroductionData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchWelcomeIntroductionDataBegin());
		return welcomeIntroductionService(languageId, stateId)
			.then(welcomeIntroductionData => {
				dispatch(
					fetchWelcomeIntroductionDataSuccess(
						welcomeIntroductionData.data
					)
				);
				return welcomeIntroductionData.data;
			})
			.catch(err => {
				/* istanbul ignore next */
				attempt++;
				/* istanbul ignore next */
				if (attempt < CONFIG.api.attemptAllowed) {
					createSetTimeoutPolyFill(() => {
						dispatch(
							fetchWelcomeIntroductionData(
								languageId,
								stateId
							)
						);
					}, CONFIG.api.attemptInterval);
				} else {
					attempt = 0;
					/* istanbul ignore next */
					dispatch(
						fetchWelcomeIntroductionDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				}
			});
	};
};
