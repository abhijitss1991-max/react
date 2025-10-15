/*
 * Used to update the json configuration
 * for the user dashboard page.
 */

import * as types from "../../actions/actionTypes";
import { initialState } from "../initialState";

function surveyListReducer(state, action) {
  if (typeof state === "undefined") {
    state = initialState.surveyListReducer;
  }
  switch (action.type) {
    case types.FETCH_SURVEY_DATA_BEGIN:
      return {
        ...state,
        surveyPageData: {},
        error: false,
        loading: true
      };
    case types.FETCH_SURVEY_DATA_SUCCESS:
      return {
        ...state,
        surveyPageData: action.payload,
        error: false,
        loading: false
      };
    case types.FETCH_SURVEY_DATA_FAILURE:
      return {
        ...state,
        surveyPageData: {},
        error: true,
        loading: false
      };
    // case types.LOAD_NOTIFICATION_LIST_DATA:
    //   return {
    //     ...state,
    //     fetchNotificationGridData: [],
    //     error: false,
    //     loading: true
    //   };
    // case types.FETCH_NOTIFICATION_LIST_DATA:
    //   return {
    //     ...state,
    //     fetchNotificationGridData: action.payload,
    //     error: false,
    //     loading: false
    //   };
    // case types.ERROR_NOTIFICATION_LIST_DATA:
    //   return {
    //     ...state,
    //     fetchNotificationGridData: [],
    //     error: true,
    //     loading: false
    //   }; 
    // case types.GET_ATTACHMENT_DETAILS:
    //   return {
    //     ...state,
    //     notificationAttachment: action.payload,
    //     error: true,
    //     loading: false
    //   };   
    default:
      return state;
  }
}
export default surveyListReducer;

