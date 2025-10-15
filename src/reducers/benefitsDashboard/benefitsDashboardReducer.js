/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 */

import * as types from "../../actions/actionTypes";
import { initialState } from "../initialState";

function benefitsReducer(state, action) {
  if (typeof state === "undefined") {
    state = initialState.benefitsReducer;
  }
  switch (action.type) {
    case types.LOAD_BENEFITS:
      return {
        ...state,
        benefitsHealthcarePageData: {},
        error: false,
        loading: true
      };
    case types.GET_BENEFITS:
      return {
        ...state,
        benefitsHealthcarePageData: action.payload,
        error: false,
        loading: false
      };
    case types.ERROR_BENEFITS:
      return {
        ...state,
        benefitsHealthcarePageData: {},
        error: true,
        loading: false
      };
    case types.LOAD_HEALTHCARE_APPLICATION_LIST_DATA:
      return {
        ...state,
        benefitsHealthCareList: [],
        error: false,
        loading: true
      };
    case types.FETCH_HEALTHCARE_APPLICATION_LIST_DATA:
      // Toggle header links when switcing menu and sub menu.
      return {
        ...state,
        benefitsHealthCareList: action.payload,
        error: false,
        loading: false
      };
    case types.ERROR_HEALTHCARE_APPLICATION_LIST_DATA:
      return {
        ...state,
        benefitsHealthcarePageData: [],
        error: true,
        loading: false
      };
    case types.LOAD_PAYMENT_HISTORY_CONFIG_DATA:
      return {
        ...state,
        paymrntHistoryPageData: [],
        error: false,
        loading: true
      };
    case types.FETCH_PAYMENT_HISTORY_CONFIG_DATA:
      // Toggle header links when switcing menu and sub menu.
      return {
        ...state,
        paymrntHistoryPageData: action.payload,
        error: false,
        loading: false
      };
    case types.ERROR_PAYMENT_HISTORY_CONFIG_DATA:
      return {
        ...state,
        paymrntHistoryPageData: [],
        error: true,
        loading: false
      };
    case types.FETCH_HEALTHCARE_HISTORY_CONFIG_DATA:
      // Toggle header links when switcing menu and sub menu.
      return {
        ...state,
        benefitsHistoryPageData: action.payload,
        error: false,
        loading: false
      };
    case types.ERROR_HEALTHCARE_HISTORY_CONFIG_DATA:
      return {
        ...state,
        benefitsHistoryPageData: [],
        error: true,
        loading: false
      };
      case types.LOAD_PREMIUM_PAYMENT_DATA:
      return {
        ...state,
        benefitsPaymentDetailsData: {},
        error: false,
        loading: true
      };
    case types.FETCH_PREMIUM_PAYMENT_DATA:
      return {
        ...state,
        benefitsPaymentDetailsData: action.payload,
        error: false,
        loading: false
      };
    case types.ERROR_PREMIUM_PAYMENT_DATA:
      return {
        ...state,
        benefitsPaymentDetailsData: {},
        error: true,
        loading: false
      };
    default:
      return state;
  }
}
export default benefitsReducer;

// export default function userDashboardReducer(
// 	state,
// 	action
// ) {
// 	if (typeof state === 'undefined') {
// 		state = initialState.userDashboardReducer
// 	}
// 	switch (action.type) {
// 	case types.FETCH_USER_DASHBOARD_DATA_BEGIN:
// 		// Mark the state as "loading" so we
// 		// can show a spinner or something
// 		// Also, reset any errors. We're starting fresh.
// 		return {
// 			...state,
// 			loading: true,
// 			error: null
// 		};

// 	case types.FETCH_USER_DASHBOARD_DATA_SUCCESS:
// 		// All done: set loading "false".
// 		// Also, replace the items with the
// 		// ones from the server
// 		return {
// 			...state,
// 			loading: false,
// 			userDashboardData: action.payload
// 		};

// 	case types.FETCH_USER_DASHBOARD_DATA_FAILURE:
// 		// The request failed. It's done. So set loading to "false".
// 		// Save the error, so we can display it somewhere.
// 		// Since it failed, we don't have items to
// 		// display anymore, so set `items` empty.
// 		return {
// 			...state,
// 			loading: false,
// 			error: action.payload.error,
// 			userDashboardData: {}
// 		};

// 	case types.SET_DASHBOARD_BANNER_TEXT_DATA:
// 		// Set banner text when switching menu and sub menu.
// 		return {
// 			...state,
// 			userDashboardData: {
// 				...state.userDashboardData,
// 				userDashboardData: {
// 					...state.userDashboardData.userDashboardData,
// 					content: {
// 						...state.userDashboardData.userDashboardData.content,
// 						banner: {
// 							...state.userDashboardData.userDashboardData
// 								.content.banner,
// 							content: {
// 								...state.userDashboardData.userDashboardData
// 									.content.banner.content,
// 								headline: {
// 									...state.userDashboardData
// 										.userDashboardData.content.banner
// 										.content.paragraph,
// 									text: action.payload.headline
// 								},
// 								paragraph: {
// 									...state.userDashboardData
// 										.userDashboardData.content.banner
// 										.content.paragraph,
// 									text: action.payload.text
// 								}
// 							}
// 						}
// 					}
// 				}
// 			}
// 		};
// 	/* istanbul ignore next */
// 	case types.TOGGLE_DASHBOARD_HEADER_LINK_DATA:
// 		// Toggle header links when switcing menu and sub menu.
// 		return {
// 			...state,
// 			userDashboardData: {
// 				...state.userDashboardData,
// 				userDashboardData: {
// 					...state.userDashboardData.userDashboardData,
// 					content: {
// 						...state.userDashboardData.userDashboardData.content,
// 						dashboard: {
// 							...state.userDashboardData
// 								.userDashboardData.content.dashboard,
// 							content: {
// 								...state.userDashboardData.userDashboardData
// 									.content.dashboard.content,
// 								dashboardHeaderLinks: state.userDashboardData
// 									.userDashboardData.content.dashboard.content
// 									.dashboardHeaderLinks.map(
// 										dashboardHeaderLink => {
// 											const dashboardHeaderLinkData =
// 											{...dashboardHeaderLink};
// 											dashboardHeaderLinkData.show =
// 											action.payload.data;
// 											return dashboardHeaderLinkData;
// 										})
// 							}
// 						}
// 					}
// 				}
// 			}
// 		};

// 	case types.FETCH_DASHBOARD_APPLICATION_LIST_DATA:
// 		// Toggle header links when switcing menu and sub menu.
// 		return {
// 			...state,
// 			applicationList: action.payload.data
// 		};
// 	/* istanbul ignore next */
// 	case types.SET_USER_APPLICATION_TRACKING_ID:
// 		// Set selected application tracking id
// 		return {
// 			...state,
// 			applicationTrackingId: action.payload.data
// 		};
// 	/* istanbul ignore next */
// 	case types.RESET_USER_APPLICATION_LIST:
// 		return {
// 			...state,
// 			applicationList: []
// 		};

// 	default:
// 		// ALWAYS have a default case in a reducer
// 		return state;
// 	}
// }
