/*
 * Used to update the json configuration
 * for the user dashboard page.
 */

import * as types from "../../actions/actionTypes";
import { initialState } from "../initialState";

function inboxNotificationListReducer(state, action) {
  if (typeof state === "undefined") {
    state = initialState.inboxNotificationListReducer;
  }
  switch (action.type) {
    case types.LOAD_NOTIFICATION_LIST:
      return {
        ...state,
        notificationListPageData: {},
        error: false,
        loading: true
      };
    case types.GET_NOTIFICATION_LIST:
      return {
        ...state,
        notificationListPageData: action.payload,
        error: false,
        loading: false
      };
    case types.ERROR_NOTIFICATION_LIST:
      return {
        ...state,
        notificationListPageData: {},
        error: true,
        loading: false
      };
    case types.LOAD_NOTIFICATION_LIST_DATA:
      return {
        ...state,
        fetchNotificationGridData: [],
        error: false,
        loading: true
      };
    case types.FETCH_NOTIFICATION_LIST_DATA:
      return {
        ...state,
        fetchNotificationGridData: action.payload,
        error: false,
        loading: false
      };
    case types.ERROR_NOTIFICATION_LIST_DATA:
      return {
        ...state,
        fetchNotificationGridData: [],
        error: true,
        loading: false
      }; 
    case types.GET_ATTACHMENT_DETAILS:
      return {
        ...state,
        notificationAttachment: action.payload,
        error: true,
        loading: false
      };   
    default:
      return state;
  }
}
export default inboxNotificationListReducer;

