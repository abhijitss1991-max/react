/*
 * Used to update the json configuration
 * for the screening result page.
 */
import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function selectProviderReducer(
	state = {},
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.selectProviderReducer;
	}

	switch (action.type) {
	case types.FETCH_SELECT_PROVIDER_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		 return  {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_SELECT_PROVIDER_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		 return  {
			...state,
			loading: false,
			selectProviderLabelData: action.payload
		};

	case types.FETCH_SELECT_PROVIDER_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		 return  {
			...state,
			loading: false,
			error: action.payload.error,
			selectProviderLabelData: {}
		};

		case types.FETCH_SELECT_PROVIDER_SERVICE_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		 return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_SELECT_PROVIDER_SERVICE_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		 return {
			...state,
			loading: false,
			selectProviderServiceData: action.payload
		};

	case types.FETCH_SELECT_PROVIDER_SERVICE_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		 return {
			...state,
			loading: false,
			error: action.payload.error,
			selectProviderServiceData: {}
		};
	case types.STORE_PROVIDER_SEARCH_DATA:
	// All done: set loading "false".
	// Also, replace the items with the
	// ones from the server
	 return  {
		...state,
		loading: false,
		providerSearchData: action.payload
	};
	case types.RESET_PROVIDER_DATA:
	 return  {
		...state,
		providerSearchData: {},
		selectProviderServiceData: {}
	};	
	case types.STORE_SELECTED_PROVIDER_DATA:
	// All done: set loading "false".
	// Also, replace the items with the
	// ones from the server
	 return  {
		...state,
		loading: false,
		selectedProviderData: action.payload
	};
	case types.RESET_SELECTED_PROVIDER_DATA:
	 return  {
		...state,
		selectedProviderData: {}
	};	
	
	default:
		// ALWAYS have a default case in a reducer
		 return  state;
	}
}
