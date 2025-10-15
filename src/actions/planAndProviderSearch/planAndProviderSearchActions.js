import CONFIG from '../../config/index';
import {
	planAndProviderService,
} from './planAndProviderSearchService';

import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';

// Start fetching the data.
export const fetchPlanAndProviderDataBegin = () => ({
	type: types.FETCH_PLAN_AND_PROVIDER_DATA_BEGIN
});

// Data fetching the successful.
export const fetchPlanAndProviderSuccess = data => ({
	type: types.FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchPlanAndProviderFailure = error => ({
	type: types.FETCH_PLAN_AND_PROVIDER_DATA_FAILURE,
	payload: { error }
});

export const storeSelectedBenifitId = data => ({
	type: types.STORE_SELECTED_BENIFIT_ID,
	payload: { data }
});
export const storeProviderSearchFetchedData = data => ({
	type: types.STORE_PROVIDER_SEARCH_FETCHED_DATA,
	payload: { data }
});
export const resetPlanAndProviderData = data =>({
	type: types.RESET_FETCH_PLAN_AND_PROVIDER_DATA,
	payload: { data }

})

export const fetchPlanAndProviderrData = function (
	authToken,
	password,
	testFlag = false
) {
	return dispatch => {
		return new Promise(resolve => {
			planAndProviderService(authToken, password)
				.then(response => {
					dispatch(
						fetchPlanAndProviderSuccess(
							response
						)
					);
					resolve(response);
					return response;
				})
				.catch(/* istanbul ignore  next */(error) => {
					
					dispatch(
						fetchPlanAndProviderFailure(
							error
						)
					);
					resolve(error);
				});
		});
	};
};
/*
fetch provider data from service
*/



