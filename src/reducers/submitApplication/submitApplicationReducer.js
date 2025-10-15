/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/*
 * Used to update the page wise submit application,
 * answers, validation errors.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function submitApplicationReducer(state, action) {
	if (typeof state === 'undefined') {
		state = initialState.submitApplicationReducer
	}
	switch (action.type) { 

	case types.FETCH_SUBMIT_APPLICATION_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			submitAppData: action.payload
		};

	case types.FETCH_SUBMIT_APPLICATION_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			submitAppData: {}
		};
 
	case types.SAVE_SUBMIT_APPLICATION_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			invalidData: {},
			submitAppDataJson: action.payload
		};
	case types.SAVE_SUBMIT_APPLICATION_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			submitAppDataJson: {}
		};
	case types.VALIDATE_SUBMIT_APPLICATION_DATA_INVALID:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			invalidData: action.payload.data,
			submitAppDataJson: {}
		};
		
	case types.FETCH_SUBMIT_APPLICATION_DATA_BEGIN:
	case types.SAVE_SUBMIT_APPLICATION_DATA_BEGIN:
	case types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server.
		return {
			...state,
			loading: false,
			saveAsDraftDataJson: action.payload,
			error: null
		};

	case types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			saveAsDraftDataJson: {}
		};

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
