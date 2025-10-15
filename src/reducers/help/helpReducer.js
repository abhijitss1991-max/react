

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';


export default function helpReducer(
	state,
	action
){
    if (typeof state === 'undefined') {
		state = initialState.helpReducer
	}

	switch (action.type) {
	case types.FETCH_HELP_PAGE_DATA_BEGIN:
		// Mark the state as "loading" so
		// we can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_HELP_PAGE_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with
		//the ones from the server
		return {
			...state,
			loading: false,
			helpPageData: action.payload
		};

	case types.FETCH_HELP_PAGE_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			helpPageData: []
		};

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}