

/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the screening result based
 * on the payload
 */

import {
	eligibilityResultService
} from './eligibilityResultService';
import * as types from '../actionTypes';
import CONFIG from '../../config/index';
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill"

// Start fetching the data.
export const fetchEligibilityResultDataBegin = () => ({
	type: types.FETCH_ELIGIBILITY_RESULT_DATA_BEGIN
});

// Data fetching the successful.
export const fetchEligibilityResultDataSuccess = eligibilityResultData => ({
	type: types.FETCH_ELIGIBILITY_RESULT_DATA_SUCCESS,
	payload: { eligibilityResultData }
});

// Data fetching the failed.
export const fetchEligibilityResultDataFailure = error => ({
	type: types.FETCH_ELIGIBILITY_RESULT_DATA_FAILURE,
	payload: { error }
});

// Sets the eligible program by user interaction
export const setEligibilityProgramData = (checked, id) => ({
	type: types.SET_ELIGIBILITY_PROGRAM_DATA,
	payload: { checked, id }
});

// Sets all the eligible program by user interaction
export const setAllEligibilityProgramData = (programs, eligible) => ({
	type: types.SET_ALL_ELIGIBILITY_PROGRAM_DATA,
	payload: {
		programs,
		eligible
	}
});

// Resets all the eligible program by user interaction
export const resetEligibilityProgramData = () => ({
	type: types.RESET_ELIGIBILITY_PROGRAM_DATA,
	payload: {}
});

let attempt = 0;
export const fetchEligibilityResultData = function (questionsAnsJson = {}) {
	return dispatch => {
		dispatch(fetchEligibilityResultDataBegin());
		return eligibilityResultService(questionsAnsJson)
			.then(eligibilityResultData => {
				dispatch(
					fetchEligibilityResultDataSuccess(
						eligibilityResultData
					)
				);
				return eligibilityResultData;
			})
			.catch(() => {
				attempt++;
				if (attempt < CONFIG.api.attemptAllowed) {
					createSetTimeoutPolyFill(() => {
						dispatch(
							fetchEligibilityResultData(
								questionsAnsJson
							)
						);
					}, CONFIG.api.attemptInterval);
				} else {
					attempt = 0;
					dispatch(
						fetchEligibilityResultDataFailure(null)
					);
				}
			});
	};
};

export const setEligibilityPrograms = function (checked, id) {
	return dispatch => {
		dispatch(
			setEligibilityProgramData(
				checked,
				id
			)
		);
	};
};

export const setAllEligibilityPrograms = function (programs) {
	return dispatch => {
		dispatch(
			setAllEligibilityProgramData(programs, eligible)
		);
	};
};

export const resetEligibilityPrograms = function () {
	return dispatch => {
		dispatch(
			resetEligibilityProgramData()
		);
	};
};
