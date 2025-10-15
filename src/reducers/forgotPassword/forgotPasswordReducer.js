/*
 * Used to update the json configuration
 * for the screening result page.
 */
import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function forgotPasswordReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.forgotPasswordReducer;
	}

	switch (action.type) {
	case types.FETCH_FORGOT_PASSWORD_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_FORGOT_PASSWORD_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			forgotPasswordData: action.payload
		};

	case types.FETCH_FORGOT_PASSWORD_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			forgotPasswordData: {}
		};
	case types.VALIDATE_USER_ID_SUCCESS:
		return{
			...state,
			loading: false,
			validatedUserIdData: action.payload
		};
	case types.VALIDATE_USER_ID_FALIURE:
		return{
			...state,
			loading: false,
			error: action.payload,
			validatedUserIdData: {}
		};
	case types.VALIDATE_SECURITY_QUESTIONS_SUCCESS:
		return{
			...state,
			loading: false,
			validatedSecurityQuestionsData: action.payload
		};
	case types.VALIDATE_SECURITY_QUESTIONS_FALIURE:
		return{
			...state,
			loading: false,
			error: action.payload,
			validatedSecurityQuestionsData: {}
		};
	case types.RESET_USER_PASSWORD_DATA_SUCCESS:
		return{
			...state,
			loading: false,
			resetUserPasswordData: action.payload
		};
	case types.RESET_USER_PASSWORD_DATA_FAILURE:
		return{
			...state,
			loading: false,
			error: action.payload,
			resetUserPasswordData: {}
		};
	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
