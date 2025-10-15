import CommonAPIService from "./notificationListService";
import CONFIG from "../../config/index";
import * as types from "../actionTypes";
import Storage from "../../utils/storage";
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'

const languageId = Storage.getItem("defaultLangCode") || CONFIG.defaultLang;
const stateId = Storage.getItem("defaultState") || CONFIG.defaultState;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();

const DashboardNotificationListActions = {
  loadNotificationListPage(dispatch, langId) {
    dispatch({ type: types.LOAD_NOTIFICATION_LIST, payload: null });
    /* istanbul ignore next */
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime')==="false") {
    CommonAPIService.dashboardNotificationListService(
      langId ? langId : languageId,
      stateId
    )
      .then(res => {
        res.statusCode === 200 &&
          dispatch({ type: types.GET_NOTIFICATION_LIST, payload: res.data });
					//return res.data;
      })
      .catch(e => {
        /* istanbul ignore next */
        dispatch({ type: types.ERROR_NOTIFICATION_LIST, payload: null });
      })
      clearIntervalPolyFill(interval);
    }
   }, 1000);
  },

  
  fetchNotificationList(dispatch) {
    dispatch({
      type: types.LOAD_NOTIFICATION_LIST_DATA,
      payload: null
    });
    /* istanbul ignore next */
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime')==="false") {
    CommonAPIService.fetchNotificationList()
      .then(notificationListRes => {
        if(notificationListRes.statusCode === 200){
        notificationListRes.statusCode === 200 &&
          dispatch({
            type: types.FETCH_NOTIFICATION_LIST_DATA,
            payload: notificationListRes.body
          });
        }else{
          /* istanbul ignore next */
          dispatch({
            type: types.ERROR_NOTIFICATION_LIST_DATA,
            payload: null
          });
        }
      })
      .catch((err) => {
        /* istanbul ignore next */
        dispatch({
          type: types.ERROR_NOTIFICATION_LIST_DATA,
          payload: null
        });
        
      })
      .finally(() => {});
      clearIntervalPolyFill(interval);
    }
   }, 1000);
  },

  clearNotificationList(dispatch){
    dispatch({ type: types.GET_NOTIFICATION_LIST, payload:null });
  }
};

export default DashboardNotificationListActions;
