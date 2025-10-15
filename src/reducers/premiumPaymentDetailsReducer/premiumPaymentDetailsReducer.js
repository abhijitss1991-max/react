import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function premiumPaymentReducer(
	state,
	action
){

	if (typeof state === 'undefined') {
		state = initialState.premiumPaymentReducer
	}

	switch (action.type) { 

        case types.LOAD_PAYMENT_DETAILS:
        return {
          ...state,
          benefitsPaymentDetailsData: {},
          error: false,
          loading: true
        };
      case types.GET_PAYMENT_DETAILS:
        return {
          ...state,
          benefitsPaymentDetailsData: action.payload,
          error: false,
          loading: false
        };
      case types.ERROR_PAYMENT_DETAILS:
        return {
          ...state,
          benefitsPaymentDetailsData: {},
          error: true,
          loading: false
        };
        case types.LOAD_SUBMIT_PAYMENT:
        /* istanbul ignore next */
        return {
          ...state,
          submitPaymentData: {},
          error: false,
          loading: true
        };
      case types.GET_SUBMIT_PAYMENT:
        return {
          ...state,
          submitPaymentData: action.payload,
          error: false,
          loading: false
        };
      case types.ERROR_SUBMIT_PAYMENT:
      /* istanbul ignore next */
        return {
          ...state,
          submitPaymentData: {},
          error: true,
          loading: false
        };
      case types.GET_PAYMENT_FORM_DATA:
        return {
          ...state,
          paymentFormData: action.payload
        };
	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
