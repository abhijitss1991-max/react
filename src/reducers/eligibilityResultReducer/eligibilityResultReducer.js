
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Used to update the screening result.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function eligibilityResultReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.eligibilityResultReducer
	}

	switch (action.type) {
	case types.FETCH_ELIGIBILITY_RESULT_DATA_BEGIN:
		// Mark the state as "loading" so
		// we can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_ELIGIBILITY_RESULT_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with
		// the ones from the server
		return {
			...state,
			loading: false,
			eligibilityResultData: action.payload
		};

	case types.FETCH_ELIGIBILITY_RESULT_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			eligibilityResultData: {}
		};
	/* istanbul ignore next */
	case types.SET_ELIGIBILITY_PROGRAM_DATA:
		return {
			...state,
			eligibilityResultData : {
				eligibilityResultData: {
					...state.eligibilityResultData.eligibilityResultData,
					programs: state.eligibilityResultData
						.eligibilityResultData.programs.map(program => {
							if (action.payload.id === program.programId) {
								program.checked = action.payload.checked;
							}
							return program;
						})
				}
			}
		};

	case types.SET_ALL_ELIGIBILITY_PROGRAM_DATA:
		return {
			...state,
			eligibilityResultData : {
				eligibilityResultData: {
					...state.eligibilityResultData.eligibilityResultData,
					eligible: action.payload.eligible,
					programs: action.payload.programs
				}
			}
		};

	case types.RESET_ELIGIBILITY_PROGRAM_DATA:
		return {
			eligibilityResultData: {
				eligibilityResultData: {
					eligible: false,
					programs: [
						{
							programId: 'P01',
							programName: ' Health Coverage',
							checked: false
						},
						{
							programId: 'P02',
							programName: 'TANF',
							checked: false
						},
						{
							programId: 'P03',
							programName: 'SNAP',
							checked: false
						},
						{
							programId: 'P04',
							programName: 'Energy Assistance',
							checked: false
						}
					]
				}
			},
			error: null
		};

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
