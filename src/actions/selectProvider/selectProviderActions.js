import CONFIG from '../../config/index';
import {
	selectProviderService	
} from './selectProviderService';

import * as types from '../actionTypes';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'
import Storage from "../../utils/storage";

// Start fetching the data.
export const fetchSelectProviderDataBegin = () => ({
	type: types.FETCH_SELECT_PROVIDER_DATA_BEGIN
});

// Data fetching the successful.
export const fetchSelectProviderDataSuccess = data => ({
	type: types.FETCH_SELECT_PROVIDER_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchSelectProviderDataFailure = error => ({
	type: types.FETCH_SELECT_PROVIDER_DATA_FAILURE,
	payload: { error }
});

// Start fetching serviced data.
export const fetchSelectProviderServiceDataBegin = () => ({
	type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_BEGIN
});

// Data fetching the successful.
export const fetchSelectProviderServiceDataSuccess = data => ({
	type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchSelectProviderServiceDataFailure = error => ({
	type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_FAILURE,
	payload: { error }
});

export const storeProviderSearchData = data => ({
	type: types.STORE_PROVIDER_SEARCH_DATA,
	payload: { data }
});

export const resetProviderData = () => ({
	type: types.RESET_PROVIDER_DATA,
});
export const storeSelectedProviderData = data => ({
	type: types.STORE_SELECTED_PROVIDER_DATA,
	payload: { data }
});
export const resetSelectedProviderData = () => ({
	type: types.RESET_SELECTED_PROVIDER_DATA,
});
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
export const fetchSelectProviderData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
		var interval = setIntervalPolyFill(() => {
			if (Storage.getItem('isFirstTime') === "false") {
			selectProviderService(languageId, stateId)
				.then(response => {
					dispatch(
						fetchSelectProviderDataSuccess(
							response.data
						)
					);
					resolve(response.data);
					return response.data;
				})
				.catch(/* istanbul ignore  next */(error) => {					
					dispatch(
						fetchSelectProviderDataFailure(
							error
						)
					);
					resolve(error);
				});
				clearIntervalPolyFill(interval);
			}
		}, 1000);
		});
	
	};
};
/*
fetch provider data from service
*/
/* istanbul ignore next */
export const fetchSelectProviderServiceData = function (
	authToken,
	password,
	testFlag = false
) {
	return dispatch => {
		return new Promise(resolve => {
			getSelectProviderServiceData(authToken, password)
				.then(response => {					
					dispatch(
						fetchSelectProviderServiceDataSuccess(
							//response.data
							response
						)
					);
					resolve(response);
					return response;
				})
				.catch(/* istanbul ignore  next */(error) => {
					dispatch(
						fetchSelectProviderServiceDataFailure(
							error
						)
					);
					resolve(error);
				});
		});
	};
};

