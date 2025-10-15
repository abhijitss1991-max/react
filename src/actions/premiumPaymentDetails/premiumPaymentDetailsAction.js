import CONFIG from '../../config/index';
import { benefitsPaymentDetailsService,submitPayementData,paymentConfirmationService } from './premiumPaymentDetailsService';
import * as types from '../actionTypes';
import Storage from '../../utils/storage'
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill';

const languageId = Storage.getItem('defaultLangCode') || CONFIG.defaultLang;
const stateId = Storage.getItem('defaultState') || CONFIG.defaultState;


export const  loadPaymentDetailsPage = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
  const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
  return dispatch =>{
    return new Promise((resolve,reject) => {
      dispatch({ type: types.LOAD_PAYMENT_DETAILS, payload: null });      
      // added setInteraval to take the updated token  after refresh token call on auth file
      /* istanbul ignore next */
      var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime')==="false") {
            benefitsPaymentDetailsService(languageId, stateId)
        .then(paymentDetails => {
            dispatch({ type: types.GET_PAYMENT_DETAILS, payload: paymentDetails.data.data });
            resolve();
        })
        .catch(() => {
          reject()
          dispatch({ type: types.ERROR_PAYMENT_DETAILS, payload: null });
        })
        .finally(() => {});
        clearIntervalPolyFill(interval);
			}
			},1000);
      })
  
  }
  
  }

  export const  submitPayment = (submitObj) => {
    return dispatch =>{
      return new Promise((resolve,reject) => {
        dispatch({ type: types.LOAD_SUBMIT_PAYMENT, payload: null });
        submitPayementData(submitObj)
          .then(submitPaymentRes => {
              dispatch({ type: types.GET_SUBMIT_PAYMENT, payload: submitPaymentRes });
              resolve();
          })
          .catch(() => {
            /* istanbul ignore next */
            reject()
            /* istanbul ignore next */
            dispatch({ type: types.ERROR_SUBMIT_PAYMENT, payload: null });
          })
        })
    
    }
    
    }
    
    export const setFormData = (formData) => {
      return dispatch =>{
        return new Promise((resolve,reject) => {
          dispatch({ type: types.GET_PAYMENT_FORM_DATA, payload: formData });
          resolve()
        })
      }
    }