/*
 * Fetch the configuration json for the
 * Plan and Provider Tab.
 */
import CONFIG from '../../config/index';
import {
	planProviderDashboardService,
	fetchHealthcareBenefitsService
} from './planProviderDashboardService';
import * as types from '../actionTypes';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'
import Storage from "../../utils/storage";

// Fetch JSON begin
export const fetchPlanProviderDashboardDataBegin = () => ({
	type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN
});

// Data fetching the successful.
export const fetchPlanProviderDashboardDataSuccess = planProviderData => ({
	type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_SUCCESS,
	payload: { planProviderData }
});

// Fetch Healthcare benefits
export const fetchHealthCareBenefits = healthcareBenefitData => ({
	type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD,
	payload: { ...healthcareBenefitData }
});

// Data fetching the failed.
export const fetchHealthCareBenefitsFailure = error => ({
	type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD_FAIL,
	payload: { error }
});

// Data fetching the failed.
export const storeSelectedMember = selectedData => ({
	type: types.STORE_SELECTED_HEALTHCARE_BENEFITS_MEMBER,
	payload: [...selectedData]
});

// Store all detected 
export const storeAllSelectedMember = allSelectedData => {

	return {
		type: types.STORE_ALL_SELECTED_BENEFITS_MEMBER,
		payload: [...allSelectedData]
	}
};
// Reset all detected 
export const resetAllSelectedMember = () => ({
	type: types.RESET_ALL_SELECTED_BENEFITS_MEMBER
});
export const storeCurrentTabIds = currentTabIds => {

	return {
		type: types.STORE_CURRENT_TAB_IDS,
		payload: [...currentTabIds]
	}
};
export const resetCurrentTabIds = () => ({
	type: types.RESET_ALL_CURRENT_TAB_IDS
});

/* istanbul ignore next */
// Set Banner Content on Menu and Submenu Changes
export const setDashboardBannerTextData = data => ({
	type: types.SET_PLAN_PROVIDER_DASHBOARD_BANNER_TEXT_DATA,
	payload: { ...data }
});


const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
// Plan Provider Action generator
export const fetchPlanProviderDashboardData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchPlanProviderDashboardDataBegin());
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
					planProviderDashboardService(languageId, stateId)
						.then(response => {
							clearIntervalPolyFill(interval);
							dispatch(
								fetchPlanProviderDashboardDataSuccess(
									response.data
								)
							);
							resolve(response.data);
							return response.data;
						})
						.catch(() => {
							clearIntervalPolyFill(interval);
						});
				}
			}, 1000);
		});

	};
};
//Helathcare benefits Action generator
export const fetchHealthcareBenefitsData = () => {
	return dispatch => {
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
					fetchHealthcareBenefitsService()
						.then(response => {
							dispatch(
								fetchHealthCareBenefits(
									response.body
								)
							);
							resolve(response.body);
							return response.body;
						})
						.catch((e) => {							
							/* istanbul ignore next */
							dispatch(
								fetchHealthCareBenefitsFailure(
									e.message
								)
							);
						});
						clearIntervalPolyFill(interval);
				}
			}, 1000);
		});

	};
}

// Store Selected Member Data
/* istanbul ignore next */
export const storeSelectedMemberData = (selectedMemberList) => {

	return dispatch => {
		dispatch(
			storeSelectedMember(selectedMemberList)
		);
	}
}
// Store Selected Member Data
/* istanbul ignore next */
export const storeAllSelectedMemberData = (selectedMemberList) => {

	return dispatch => {
		dispatch(
			storeAllSelectedMember(selectedMemberList)
		);
	}
}
// Store Selected Member Data
/* istanbul ignore next */
export const resetAllSelectedMemberData = () => {

	return dispatch => {
		dispatch(
			resetAllSelectedMember()
		);
	}
}