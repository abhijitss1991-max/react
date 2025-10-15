/*
 * Gets the configuration json for the
 * user dashboard page.
 */

import CONFIG from '../../config/index';
import {
	userDashboardService,
	applicationListService,
	fetchPremiumDetailsService
} from './userDashboardService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'
import Storage from "../../utils/storage";
// Start fetching the data.
export const fetchUserDashboardDataBegin = () => ({
	type: types.FETCH_USER_DASHBOARD_DATA_BEGIN
});

// Data fetching the successful.
export const fetchUserDashboardDataSuccess =
	userDashboardData => ({
		type: types.FETCH_USER_DASHBOARD_DATA_SUCCESS,
		payload: { userDashboardData }
	});

// Data fetching the failed.
export const fetchUserDashboardDataFailure = error => ({
	type: types.FETCH_USER_DASHBOARD_DATA_FAILURE,
	payload: { error }
});
/* istanbul ignore next */
// Set Banner Content on Menu and Submenu Changes
export const setDashboardBannerTextData = data => ({
	type: types.SET_DASHBOARD_BANNER_TEXT_DATA,
	payload: { ...data }
});

// Toggle header links when switcing menu and sub menu.
export const toggleDashboardHeaderLinkData = data => ({
	type: types.TOGGLE_DASHBOARD_HEADER_LINK_DATA,
	payload: { data }
});

// Set user application list
export const fetchDashboardApplicationListData = data => ({
	type: types.FETCH_DASHBOARD_APPLICATION_LIST_DATA,
	payload: { data }
});

// Set user application list
export const setUserApplicationTrackingId = data => ({
	type: types.SET_USER_APPLICATION_TRACKING_ID,
	payload: { data }
});

// Reset user application list
export const resetUserApplicationList = () => ({
	type: types.RESET_USER_APPLICATION_LIST,
	payload: {}
});

let attempt = 0;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
export const fetchUserDashboardData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchUserDashboardDataBegin());
		return new Promise((resolve, reject) => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
					userDashboardService(languageId, stateId)
						.then(userDashboardData => {
							dispatch(
								fetchUserDashboardDataSuccess(
									userDashboardData.data
								)
							);
							resolve(userDashboardData.data);
							return userDashboardData.data;
						})
						.catch(err => {
							attempt++;					
							/* istanbul ignore if */		
							if (attempt < CONFIG.api.attemptAllowed) {
								createSetTimeoutPolyFill(() => {
									dispatch(
										fetchUserDashboardData(
											languageId,
											stateId
										)
									);
								}, CONFIG.api.attemptInterval);
							} else {
								attempt = 0;
								dispatch(
									fetchUserDashboardDataFailure(
										ERROR_MESSAGES[languageId]
									)
								);
								logErrorService(err)
							}
						});
						clearIntervalPolyFill(interval);
					}
				}, 1000);
				});
		
};
};
/* istanbul ignore next */
export const fetchUserDashboardApplicationList = function () {
	return dispatch => {
		return new Promise((resolve, reject) => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
					applicationListService()
						.then((data) => {							
							const payload = data.data.applicationInfo;
							if (data.success) {
								const applicationInfo = [];
								//(payload.length > 0) ? applicationInfo.push(payload[payload.length - 1]) : false;
								dispatch((fetchDashboardApplicationListData(payload)));
								resolve(payload);
							} else {
								dispatch((fetchDashboardApplicationListData([])));
								if (data.statusCode === 401) {
									reject();
								} else {
									resolve([]);
								}
							}
						})
						.catch(() => {						
							dispatch((fetchDashboardApplicationListData([])));
							resolve([]);
						});
						clearIntervalPolyFill(interval);
					}
				}, 1000);
			});
		
};
};
/* istanbul ignore next */
export const resetApplicationListData = function () {
	return dispatch => {
		dispatch(
			resetUserApplicationList()
		);
	};
};

//@Monika added below method for get the premiumpayment tile data
export const fetchPremiumDetails = function () {
	return dispatch => {
		return new Promise((resolve, reject) => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
					fetchPremiumDetailsService()
						.then((data) => {
							dispatch({ type: types.GET_PAYMENT_TILE, payload: data });
							resolve(data);
						})
						.catch(() => {/* istanbul ignore next */							
							dispatch({ type: types.GET_PAYMENT_TILE, payload: null });
							resolve();
						});
						clearIntervalPolyFill(interval);
					}
				}, 1000);
			});
		
		};
};
//Added to clearuser notification data on logout
/* istanbul ignore next */
export const clearNotificationLogout = function () {
	return dispatch => {
		dispatch(
			{ type: types.GET_NOTIFICATION_LIST, payload: null }
		);
	};
}