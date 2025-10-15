/*
 * Used to update the json configuration
 * for the screening result page.
 */
import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function forgotUserIdReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.forgotUserIdReducer
	}

	switch (action.type) {
	case types.FETCH_FORGOT_USERID_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_FORGOT_USERID_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			forgotUserIdData: action.payload
		};

	case types.FETCH_FORGOT_USERID_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			forgotUserIdData: {}
		};

	case types.VALIDATE_USER_INFO_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			validatedUserInfoData: action.payload
		};

	case types.VALIDATE_USER_INFO_FAILURE:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			error: action.payload.error,
			validatedUserInfoData: {}
		};

	case types.VALIDATE_USER_ID_SECURITY_QUESTIONS_SUCCESS:
		return {
			...state,
			loading: false,
			validatedUserIdSecurityQuestionsData: action.payload
		};

	case types.VALIDATE_USER_ID_SECURITY_QUESTIONS_FAILURE:
		return {
			...state,
			loading: false,
			error: action.payload.error,
			validatedUserIdSecurityQuestionsData: {}
		};
	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
