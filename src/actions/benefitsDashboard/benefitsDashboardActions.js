import CommonAPIService from "./benefitsService";
import CONFIG from "../../config/index";
import * as types from "../actionTypes";
import Storage from "../../utils/storage";
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'

const languageId = Storage.getItem("defaultLangCode") || CONFIG.defaultLang;
const stateId = Storage.getItem("defaultState") || CONFIG.defaultState;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();

const BenefitsServiceActions = {  
  
  loadBenefitsHealthCarePage(dispatch, langId) {
    dispatch({ type: types.LOAD_BENEFITS, payload: null });
    // added setInteraval to take the updated token  after refresh token call on auth file
    /* istanbul ignore next */
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime')==="false") {
    CommonAPIService.benefitsDashboardService(
      langId ? langId : languageId,
      stateId
    )
      .then(benefitsRes => {
        benefitsRes.statusCode === 200 &&
          dispatch({ type: types.GET_BENEFITS, payload: benefitsRes.data });
      })
      .catch(() => {
        /* istanbul ignore next */
        dispatch({ type: types.ERROR_BENEFITS, payload: null });
      })
      .finally(() => {});
      clearIntervalPolyFill(interval);
     }
    }, 1000);
  },
  fetchBenefitsHealhtcareList(dispatch) {
    dispatch({
      type: types.LOAD_HEALTHCARE_APPLICATION_LIST_DATA,
      payload: null
    });
    /* istanbul ignore next */
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime')==="false") {
    CommonAPIService.fetchBenefitsHealthCarelist()
      .then(benefitsListRes => {
        benefitsListRes.statusCode === 200 &&
          dispatch({
            type: types.FETCH_HEALTHCARE_APPLICATION_LIST_DATA,
            payload: benefitsListRes.body
          });
      })
      .catch(() => {
        /* istanbul ignore next */
        dispatch({
          type: types.ERROR_HEALTHCARE_APPLICATION_LIST_DATA,
          payload: null
        });
      })
      .finally(() => {});
      clearIntervalPolyFill(interval);
    }
   }, 1000);
  },
  fetchBenefitsPremiumPaymentlist(dispatch) {
    dispatch({
      type: types.LOAD_PREMIUM_PAYMENT_DATA,
      payload: null
    });
    /* istanbul ignore next */
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime')==="false") {
    CommonAPIService.fetchBenefitsPremiumPaymentlist()
      .then(premiumPaymentRes => {
        premiumPaymentRes.statusCode === 200 &&
          dispatch({
            type: types.FETCH_PREMIUM_PAYMENT_DATA,
            payload: premiumPaymentRes.body
          });
      })
      .catch(() => {
        /* istanbul ignore next */
        dispatch({
          type: types.ERROR_PREMIUM_PAYMENT_DATA,
          payload: null
        });
      })
      .finally(() => {});
      clearIntervalPolyFill(interval);
    }
   }, 1000);
  },
  fetchBenefitsHistoryList(dispatch, languageIdParam) {
    dispatch({
      type: types.LOAD_HEALTHCARE_HISTORY_CONFIG_DATA,
      payload: null
    });
    /* istanbul ignore next */
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime')==="false") {
    CommonAPIService.fetchBenefitsHistoryList(
      languageIdParam ? languageIdParam : languageId,
      stateId
    )
      .then(benefitsHistroyListRes => {

        benefitsHistroyListRes.statusCode === 200 &&
          dispatch({
            type: types.FETCH_HEALTHCARE_HISTORY_CONFIG_DATA,
            payload: benefitsHistroyListRes.data
          });
      })
      .catch(() => {
        /* istanbul ignore next */
        dispatch({
          type: types.ERROR_HEALTHCARE_HISTORY_CONFIG_DATA,
          payload: null
        });
      })
      .finally(() => {});
      clearIntervalPolyFill(interval);
    }
   }, 1000);
  },
  fetchPremiumPaymentHistoryList(dispatch, languageIdParam) {
    dispatch({
      type: types.LOAD_PAYMENT_HISTORY_CONFIG_DATA,
      payload: null
    });
    /* istanbul ignore next */
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime')==="false") {
    CommonAPIService.fetchPaymentHistoryList(
      languageIdParam ? languageIdParam : languageId,
      stateId
    )
      .then(paymentHistroyListRes => {
        paymentHistroyListRes.statusCode === 200 &&
          dispatch({
            type: types.FETCH_PAYMENT_HISTORY_CONFIG_DATA,
            payload: paymentHistroyListRes.data
          });
      })
      .catch(() => {
        /* istanbul ignore next */
        dispatch({
          type: types.ERROR_PAYMENT_HISTORY_CONFIG_DATA,
          payload: null
        });
      })
      .finally(() => {});
      clearIntervalPolyFill(interval);
    }
   }, 1000);
  }
};

export default BenefitsServiceActions;
