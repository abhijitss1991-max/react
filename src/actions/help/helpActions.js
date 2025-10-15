import CONFIG from '../../config/index';
import { helpService } from './helpService';
import * as types from '../actionTypes';
import {
	ERROR_MESSAGES
} from '../../resources/data/errorMessages';
import Storage from "../../utils/storage";


const languageId = Storage.getItem("defaultLangCode") || CONFIG.defaultLang;
const stateId = Storage.getItem("defaultState") || CONFIG.defaultState;

// Start fetching the data.
export const fetchHelpPageDataBegin = () => ({
	type: types.FETCH_HELP_PAGE_DATA_BEGIN
});

export const fetchHelpPageDataSuccess = helpPageData => ({
	type: types.FETCH_HELP_PAGE_DATA_SUCCESS,
	payload: { helpPageData }
});

// Data fetching the failed.
export const fetchHelpPageDataFailure = error => ({
	type: types.FETCH_HELP_PAGE_DATA_FAILURE,
	payload: { error }
});




let attempt = 0;

export const fetchHelpPageData = (dispatch, langId) => {
    dispatch({ type: types.FETCH_HELP_PAGE_DATA_BEGIN, payload: null });
    
    helpService(
      langId ? langId : languageId,
      stateId
    )
      .then(res => {
        if(res.statusCode === 200){
          res.statusCode === 200 &&
            dispatch({ type: types.FETCH_HELP_PAGE_DATA_SUCCESS, payload: res.data });
            return res.data;
        }else{
          dispatch({ type: types.FETCH_HELP_PAGE_DATA_FAILURE, payload: ERROR_MESSAGES });
        }
      })
      .catch(e => {
        dispatch({ type: types.FETCH_HELP_PAGE_DATA_FAILURE, payload: ERROR_MESSAGES });
      })
  }