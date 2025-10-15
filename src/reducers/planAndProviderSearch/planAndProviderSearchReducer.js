/*
 * Used to update the json configuration
 * for the screening result page.
 */
import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function selectPlanAndProviderSearchReducer(
	state = {},
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.selectPlanAndProviderSearchReducer;
	}

	switch (action.type) {
	case types.FETCH_PLAN_AND_PROVIDER_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		 return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		 return {
			...state,
			loading: false,
			selectPlanAndProviderData: action.payload
		};

	case types.FETCH_PLAN_AND_PROVIDER_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			selectPlanAndProviderData: {}
		};
	case types.STORE_SELECTED_BENIFIT_ID:
		return {
			...state,
			loading: false,
			storeSelectedBenifitId: action.payload
		}; 
	case types.STORE_PROVIDER_SEARCH_FETCHED_DATA:
	// All done: set loading "false".
	// Also, replace the items with the
	// ones from the server
	return {
		...state,
		loading: false,
		providerSearchFetchedData: action.payload
	};

	case types.RESET_FETCH_PLAN_AND_PROVIDER_DATA:
	 return {
		...state,
		selectPlanAndProviderData : action.payload
	};
	
	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
