/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Used to update the page wise application summary,
 * answers, validation errors.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function appSummaryReducer(
	state,
	action
){

	if (typeof state === 'undefined') {
		state = initialState.appSummaryReducer
	}

	switch (action.type) {

	case types.FETCH_APP_SUMMARY_DATA_BEGIN:
		// Mark the state as "loading" so we
		return {
			...state,
			loading: true,
			summaryActionData: null,
			error: null
		};

	case types.FETCH_APP_SUMMARY_DATA_SUCCESS:
		return {
			...state,
			loading: false,
			summaryActionData: null,
			summaryData: action.payload
		};

	case types.FETCH_APP_SUMMARY_DATA_FAILURE:
		return {
			...state,
			loading: false,
			error: action.payload.error,
			summaryData: {}
		};

	case types.FETCH_APP_SUMMARY_API_DATA_BEGIN:
		return {
			...state,
			loading: true,
			error: null,
			summaryAPIErrData: {}
		};

	case types.FETCH_APP_SUMMARY_API_DATA_SUCCESS:
		return {
			...state,
			loading: false,
			summaryAPIData: action.payload
		};

	case types.FETCH_APP_SUMMARY_API_DATA_FAILURE:
		return {
			...state,
			loading: false,
			error: action.payload.error,
			summaryAPIData: {},
			summaryAPIErrData: {}
		};

	case types.FETCH_APP_SUMMARY_API_DATA_INVALID:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: null,
			summaryAPIErrData: action.payload.data,
			summaryAPIData: {}
		};
	case types.SET_APP_SUMMARY_ACTION_DATA:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			summaryActionData: action.payload.data
		};

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
