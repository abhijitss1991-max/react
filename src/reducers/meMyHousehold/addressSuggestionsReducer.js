/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * Used to update the address json configuration for the Me and my Household
 * page.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function addressSuggestionsReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.addressSuggestionsReducer
	}

	switch (action.type) {
	case types.FETCH_ADDRESS_SUGGESTIONS_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			error: null
		};

	case types.FETCH_ADDRESS_SUGGESTIONS_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server.
		return {
			...state,
			addressSuggestionsData: action.payload
		};

	case types.FETCH_ADDRESS_SUGGESTIONS_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			error: action.payload.error,
			addressSuggestionsData: {}
		};

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
