/*
 * Gets the configuration json for the
 * Welcome & Introduction page.
 */

import CONFIG from '../../config/index';
import {
	viewAnnouncementService
} from './viewAnnouncementService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchViewAnnouncementsDataBegin = () => ({
	type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_BEGIN
});

// Data fetching the successful.
export const fetchViewAnnouncementsDataSuccess =
	ViewAnnouncementsData => ({
		type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_SUCCESS,
		payload: { ViewAnnouncementsData }
	});

// Data fetching the failed.
export const fetchViewAnnouncementsDataFailure = error => ({
	type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
// csrf token not generated through unit testing 
/* istanbul ignore next */
export const fetchViewAnnouncementsData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchViewAnnouncementsDataBegin());
		return viewAnnouncementService(languageId, stateId)
			.then(ViewAnnouncementData => {

					dispatch(
						fetchViewAnnouncementsDataSuccess(
							ViewAnnouncementData.data
						)
					);
					return ViewAnnouncementData.data;
			})
			.catch(err => {
				attempt++;
				
				if (attempt < CONFIG.api.attemptAllowed) {
					/* istanbul ignore next */
					createSetTimeoutPolyFill(() => {
						dispatch(
							fetchViewAnnouncementsData(
								languageId,
								stateId
							)
						);
					}, CONFIG.api.attemptInterval);
				} else {
					attempt = 0;
					dispatch(
						fetchViewAnnouncementsDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					/* istanbul ignore next */
					logErrorService(err)
				}
			});
	};
};
