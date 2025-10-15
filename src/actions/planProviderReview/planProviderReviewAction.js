/*
 * Fetch the configuration json for the
 * Plan and Provider Tab.
 */
import CONFIG from '../../config/index';
import {
	fetchProviderReviewJsonService,
	submitPlanAndProviderSelectionService
} from './planProviderReviewService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';

// Fetch JSON begin
export const fetchProviderReviewJsonDataBegin = () => ({
	type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN
});

// Data fetching the successful.
export const fetchProviderReviewJsonDataSuccess = planProviderData => ({
	type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS,
	payload: { ...planProviderData }
});

// Data fetching the failed.
export const fetchProviderReviewJsonFailure = error => ({
	type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_FAIL,
	payload: { error }
});

// Data fetching the successful.
export const submitPlanProviderReviewDataSuccess = planProviderData => {
	return {
		type: types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_SUCCESS,
		payload: { ...planProviderData }
	}
};

// Data fetching the successful.
export const submitPlanProviderReviewDataFailure = error => ({
	type: types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_FAIL,
	payload: { ...error }
});

// Plan Provider Action generator
export const fetchPlanProviderReviewJsonData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchProviderReviewJsonDataBegin());
		return new Promise(resolve => {
			fetchProviderReviewJsonService(languageId, stateId)
				.then(response => {
					dispatch(
						fetchProviderReviewJsonDataSuccess(
							response.data
						)
					);
					resolve(response.data);
					return response.data;
				})
				.catch(() => {
					/* istanbul ignore next */
					dispatch(
            fetchProviderReviewJsonFailure(
              ERROR_MESSAGES[languageId]
            )
          );
				});
		});
	};
};
//Helathcare benefits Action generator
export const submitPlanAndProviderSelectionAction = (planProviderSelectedData) => {
	return dispatch => {
		return new Promise(resolve => {
			submitPlanAndProviderSelectionService(planProviderSelectedData)
				.then(response => {
					dispatch(
						submitPlanProviderReviewDataSuccess(
							response
						)
					);
					resolve(response);
					return response;
				})
				.catch((e) => {
					/* istanbul ignore next */
					dispatch(
						submitPlanProviderReviewDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
				});
		});
	};
}

