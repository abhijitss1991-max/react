/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Used to update the page wise Dashboard My Account,
 * answers, validation errors.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function myAccountReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.dashboardMyAccountReducer;
	}
	switch (action.type) {

	case types.FETCH_MY_ACCOUNT_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_MY_ACCOUNT_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			myAccountData: action.payload
		};

	case types.FETCH_MY_ACCOUNT_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			myAccountData: {}
		};

	case types.FETCH_MY_ACCOUNT_API_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null,
			myAccountAPIErrData: {}
		};

	case types.FETCH_MY_ACCOUNT_API_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			myAccountAPIData: action.payload
		};

	case types.FETCH_MY_ACCOUNT_API_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			myAccountAPIData: {},
			myAccountAPIErrData: {}
		};

	case types.FETCH_MY_ACCOUNT_API_DATA_INVALID:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: null,
			myAccountAPIErrData: action.payload.data,
			myAccountAPIData: {}
		};

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
