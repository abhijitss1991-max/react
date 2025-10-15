/*
 * Gets the configuration json for the
 * user dashboard page.
 */

import CONFIG from '../../config/index';
import { userReportChangesService } from './reportChangesService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'
import Storage from '../../utils/storage';

// Start fetching the report changes data.
export const fetchUserReportChangesDataBegin = () => ({
	type: types.FETCH_USER_REPORT_CHANGES_DATA_BEGIN
});

// report changes Data fetching the successful.
export const fetchUserReportChangesDataSuccess =
	userReportChangesData => ({
		type: types.FETCH_USER_REPORT_CHANGES_DATA_SUCCESS,
		payload: { userReportChangesData }
	});

// Data fetching the failed.
export const fetchUserReportChangesDataFailure = error => ({
	type: types.FETCH_USER_REPORT_CHANGES_DATA_FAILURE,
	payload: { error }
});

const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
export const fetchUserReportChangesData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchUserReportChangesDataBegin());
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
					userReportChangesService(languageId, stateId)
						.then(userReportChangesData => {
							dispatch(
								fetchUserReportChangesDataSuccess(
									userReportChangesData.data
								)
							);
							resolve(userReportChangesData.data);
							return userReportChangesData.data;
						})
						.catch(err => {
							/* istanbul ignore next */
							attempt++;							
							/* istanbul ignore next */
							if (attempt < CONFIG.api.attemptAllowed) {
								createSetTimeoutPolyFill(() => {
									dispatch(
										fetchUserReportChangesData(
											languageId,
											stateId
										)
									);
								}, CONFIG.api.attemptInterval);
							} else {
								attempt = 0;
								/* istanbul ignore next */
								dispatch(
									fetchUserReportChangesDataFailure(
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