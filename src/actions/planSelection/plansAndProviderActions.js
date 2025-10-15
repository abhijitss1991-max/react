import CONFIG from '../../config/index';
import {
	planSelectionService, 
} from './planSelectionService';

import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';

// Start fetching the data.
export const fetchSelectionDataBegin = () => ({
	type: types.FETCH_PLANS_SELECTION_DATA_BEGIN
});

// Data fetching the successful.
export const fetchPlanSelectionDataSuccess = planSelectionData => ({
	type: types.FETCH_PLANS_SELECTION_DATA_SUCCESS,
	payload: { planSelectionData }
});

// Data fetching the failed.
export const fetchPlanSelectionDataFailure = error => ({
	type: types.FETCH_PLANS_SELECTION_DATA_FAILURE,
	payload: { error }
});

// Store Selected Benifits.
export const storeSelectedBenefits = storeBenefits => ({
	type: types.STORE_SELECTED_BENEFITS,
	payload: { storeBenefits }
});

//store benefits ID
export const storeSelectedBenefitsID = storeBenefitID => ({
	type: types.STORE_SELECTED_BENEFITS_ID,
	payload: { storeBenefitID }
});

// Store Selected Plan.
export const storeSelectedPlan = storePlan => ({
	type: types.STORE_SELECTED_PLAN,
	payload: { storePlan }
});

// Store Selected Plan.
export const storeSelectedPlanCompare = storeComparePlan => ({
	type: types.STORE_SELECTED_PLAN_COMPARE,
	payload: { storeComparePlan }
});


// Store Selected Plan.
export const storeSlider = storeSliderStatus => ({
	type: types.STORE_SLIDER,
	payload: { storeSliderStatus }
});

// Reset Plan Data
export const resetPlanData = () => ({
	type: types.RESET_PLAN_DATA,
})

/*
export const resetstoreSelectedBenefits = () => ({
	type: types.RESET_STORE_SELECTED_BENEFITS,
});

export const resetstoreSelectedBenefitsID = () => ({
	type: types.RESET_STORE_SELECTED_BENEFITS_ID,
});
export const resetstoreStoreSelectedPlan = () => ({
	type: types.RESET_STORE_SELECTED_PLAN,
});
export const resetstoreStoreSelectedPlanCompare = () => ({
	type: types.RESET_STORE_SELECTED_PLAN_COMPARE,
});
export const resetstoreSlider = () => ({
	type: types.RESET_STORE_SLIDER,
}); */


export const getPlanSelectionData =  (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) =>  {

		return dispatch => {
			dispatch(fetchSelectionDataBegin());
			return new Promise(resolve => {
				planSelectionService(languageId, stateId)
					.then(response => {
						dispatch(
					          		fetchPlanSelectionDataSuccess(
								response.data
							)
						);
						resolve(response.data);
						return response.data;
					})
					.catch(() => {
						
					});
			});
		};
};
	/* istanbul ignore next */
export const getSelectedBenefitsData = (storeBenefits) => {
	return dispatch => {
		dispatch(storeSelectedBenefits(storeBenefits));
	}
}
	/* istanbul ignore next */
export const getSelectedPlan = (storePlan) => {
	return dispatch => {
		dispatch(storeSelectedPlan(storePlan));
	}
}
	/* istanbul ignore next */
export const getStoreSelectedBenefitsID = (storeBenefitID) => {
	return dispatch => {
		dispatch(storeSelectedBenefitsID(storeBenefitID))
	}
}
	/* istanbul ignore next */
export const getDisplaySlider = (storeSliderStatus) => {
	return dispatch => {
		dispatch(storeSlider(storeSliderStatus));
	}
}

	/* istanbul ignore next */
export const getSelectedPlanCompare = (storeComparePlan) => {	
	return dispatch => {
		dispatch(storeSelectedPlanCompare(storeComparePlan));
	}
}