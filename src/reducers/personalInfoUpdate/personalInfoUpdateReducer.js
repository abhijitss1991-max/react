/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Used to update the page wise create account,
 * answers, validation errors.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function personalInfoUpdateReducer(
	state,
	action
){

	if (typeof state === 'undefined') {
		state = initialState.personalInfoUpdateReducer;
	}

	switch (action.type) {

	case types.FETCH_PERSONAL_INFO_UPDATE_DATA_BEGIN:
	case types.SAVE_PERSONAL_INFO_UPDATE_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_PERSONAL_INFO_UPDATE_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			personalInfoUpdateData: action.payload
		};

	case types.FETCH_PERSONAL_INFO_UPDATE_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			personalInfoUpdateData: {}
		};
	case types.SAVE_PERSONAL_INFO_UPDATE_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			invalidData: {},
			saveDataPersonalInfoUpdate: action.payload
		};
	case types.SAVE_PERSONAL_INFO_UPDATE_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			invalidData: {},
			saveDataPersonalInfoUpdate: {},
			error: action.payload.error
		};
	case types.VALIDATE_PERSONAL_INFO_UPDATE_DATA_INVALID:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			saveDataPersonalInfoUpdate: {},
			invalidData: action.payload
		};
	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
