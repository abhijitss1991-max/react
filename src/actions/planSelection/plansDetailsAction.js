import CONFIG from '../../config/index';
import {
	planService, 
} from './planService';

import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';

// Start fetching the data.
export const fetchPlanDataBegin = () => ({
	type: types.FETCH_PLANS_DETAILS_DATA_BEGIN
});

// Data fetching the successful.
export const fetchPlanDataSuccess = planDetailsData => ({
	type: types.FETCH_PLANS_DETAILS_DATA_SUCCESS,
	payload: { planDetailsData }
});

// Data fetching the failed.
export const fetchPlanDataFailure = error => ({
	type: types.FETCH_PLANS_DETAILS_DATA_FAILURE,
	payload: { error }
});
/* istanbul ignore next */
export const resetPlanDetails = () => ({
	type: types.RESET_PLAN_DETAILS,
});




export const getPlanData =  (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) =>  {

		return dispatch => {
			dispatch(fetchPlanDataBegin());
			return new Promise(resolve => {
				planService(languageId, stateId)
					.then(response => {
						dispatch(
							fetchPlanDataSuccess(
								response.data
							)
						);
						resolve(response.data);
						return response.data;
					})
					.catch(/* istanbul ignore next */() => {
						
					});
            });
           
		};
};

