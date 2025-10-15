import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function linkMyBenefitsReducer(
	state,
	action
){

	if (typeof state === 'undefined') {
		state = initialState.linkMyBenefitsReducer
	}

	switch (action.type) { 

	case types.FETCH_LINK_BENEFITS_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			linkMyBenefitsData: action.payload
		};

	case types.FETCH_LINK_BENEFITS_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			linkMyBenefitsData: {}
		};
		
	case types.FETCH_LINK_BENEFITS_DATA_BEGIN:
	case types.SAVE_LINK_BENEFITS_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};
	case types.SAVE_LINK_BENEFITS_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			invalidData: {},
			linkMyBenefitsDataJson: action.payload
		};
	case types.SAVE_LINK_BENEFITS_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			linkMyBenefitsDataJson: {}
		};
	case types.VALIDATE_LINK_BENEFITS_DATA_INVALID:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			invalidData: action.payload.data,
			linkMyBenefitsDataJson: {}
		};
	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
