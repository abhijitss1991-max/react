/*
 * Used to update the json configuration
 * for the screening result page.
 */
import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function planSelectionReducer(
	state = {},
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.planSelectionReducer;
	}

	switch (action.type) {
	case types.FETCH_PLANS_SELECTION_DATA_BEGIN:
		 return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_PLANS_SELECTION_DATA_SUCCESS:
		 return {
			...state,
			loading: false,
			planSelectionData: action.payload
		};

	case types.FETCH_PLANS_SELECTION_DATA_FAILURE:
		 return {
			...state,
			loading: false,
			error: action.payload.error,
			planSelectionData: {test: "test"}
		};
	
		case types.STORE_SELECTED_BENEFITS:
		 return {
			...state,
			loading: false,
			storeBenefits: action.payload
		};

		case types.STORE_SELECTED_PLAN:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		 return {
			...state,
			loading: false,
			storePlan: action.payload
		};
		case types.STORE_SELECTED_PLAN_COMPARE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		 return {
			...state,
			loading: false,
			storeComparePlan: action.payload
		};

		case types.RESET_PLAN_DATA:
		// Reset Data.
		 return {
			...state,
			storeBenefits: {},
			storePlan: {}
		};

		/******************************/
		case types.FETCH_PLANS_DETAILS_DATA_BEGIN:
		 return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_PLANS_DETAILS_DATA_SUCCESS:
		 return {
			...state,
			loading: false,
			planDetailsData: action.payload
		};

	case types.FETCH_PLANS_DETAILS_DATA_FAILURE:
		 return {
			...state,
			loading: false,
			error: action.payload.error,
			planDetailsData: {}
		};
	case types.RESET_PLAN_DETAILS:
	 return{
		...state,
		planDetailsData: {}

	};
	case types.STORE_SELECTED_BENEFITS_ID:
	 return {
		...state,
			loading: false,
			storeBenefitID: action.payload
	};
	case types.STORE_SLIDER:
	 return{
		...state,
			loading: false,
			storeSliderStatus: action.payload
	};

	/***Benefits */
	/*case types.RESET_STORE_SELECTED_BENEFITS:
	return{
		...state,
		storeBenefits: {}
	};
	case types.RESET_STORE_SELECTED_BENEFITS_ID:
	return{
		...state,
		storeBenefitID: {}
	};
	case types.RESET_STORE_SELECTED_PLAN:
	return{
		...state,
		storePlan: {}
	};
	case types.RESET_STORE_SELECTED_PLAN_COMPARE:
	return{
		...state,
		storeComparePlan: {}
	};
	case types.RESET_STORE_SLIDER:
	return{
		...state,
		storeSliderStatus: {}
	};*/
	/***** */
		default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
