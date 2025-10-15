import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function planProviderReviewReducer (
	state, action
) {
	if (typeof state === 'undefined') {
		state = initialState.planProviderReviewReducer;
	}
	switch (action.type) {
		case types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN:
			 return {
				...state,
				loading: true,
				error: null
			};
			/* istanbul ignore next */ break; 
		case types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS:
			return {
				...state,
				loading: false,
				error: null,
				planProviderReviewJsonData: action.payload
			};
      /* istanbul ignore next */ break; 
      case types.FETCH_PLAN_PROVIDER_REVIEW_JSON_FAIL:
      // The request failed. It's done. So set loading to "false".
      // Save the error, so we can display it somewhere.
      // Since it failed, we don't have items
      // to display anymore, so set `items` empty.
       return {
        ...state,
        loading: false,
        error: action.payload.error,
        planProviderReviewJsonData: {}
      };
			/* istanbul ignore next */ break; 
			case types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_SUCCESS:
      
       return {
        ...state,
        loading: false,
        submitPlanProviderData: action.payload
      };
      /* istanbul ignore next */ break; 
		default:
			return state;
	}

}