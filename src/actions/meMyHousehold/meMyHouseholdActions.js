/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * Gets the configuration json for the
 * Me and my MeMyHouseholdData page.
 */

import CONFIG from '../../config/index';
import {
	householdService, saveApplicationAsDraftService, submitExpediteSnapApplicationService
} from './meMyHouseholdService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchMeMyHouseholdDataBegin = () => ({
	type: types.FETCH_ME_MY_HOUSEHOLD_DATA_BEGIN
});

// Data fetching successful.
export const fetchMeMyHouseholdDataSuccess =
	meMyHouseholdData => ({
		type: types.FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS,
		payload: { meMyHouseholdData }
	});

// Data fetching failed.
export const fetchMeMyHouseholdDataFailure = error => ({
	type: types.FETCH_ME_MY_HOUSEHOLD_DATA_FAILURE,
	payload: { error }
});

// Start saving the data.
export const saveApplicationAsDraftBegin = () => ({
	type: types.SAVE_APPLICATION_AS_DRAFT_BEGIN
});

// Data saving successful.
export const saveApplicationAsDraftSuccess =
	meMyHouseholdSavedData => ({
		type: types.SAVE_APPLICATION_AS_DRAFT_SUCCESS,
		payload: { meMyHouseholdSavedData }
	});

// Data saving failed.
export const saveApplicationAsDraftFailure = error => ({
	type: types.SAVE_APPLICATION_AS_DRAFT_FAILURE,
	payload: { error }
});

// Start saving the data.
export const submitExpediteSnapApplicationBegin = () => ({
	type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_BEGIN
});

// Data saving successful.
export const submitExpediteSnapApplicationSuccess =
	meMyHouseholdSavedData => ({
		type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_SUCCESS,
		payload: { meMyHouseholdSavedData }
	});

// Data saving failed.
export const submitExpediteSnapApplicationFailure = error => ({
	type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_FAILURE,
	payload: { error }
});

// Set Banner data according to each page.
export const setBannerContent = (currentPageIndex, personName) => ({
	type: types.SET_BANNER_CONTENT,
	payload: { currentPageIndex, personName }
});

let attempt = 0;
export const fetchMeMyHouseholdData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchMeMyHouseholdDataBegin());
		return householdService(languageId, stateId)
			.then(meMyHouseholdData => {
				attempt++;
				if (meMyHouseholdData.statusCode !== 200) {
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchMeMyHouseholdData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchMeMyHouseholdDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
					}
				} else {
					attempt = 0;
					dispatch(
						fetchMeMyHouseholdDataSuccess(
							meMyHouseholdData.data
						)
					);
					return meMyHouseholdData.data;
				}
			})
			.catch((error) => {
				attempt++;
				if (attempt < CONFIG.api.attemptAllowed) {
					createSetTimeoutPolyFill(() => {
						dispatch(
							fetchMeMyHouseholdData(
								languageId,
								stateId
							)
						);
					}, CONFIG.api.attemptInterval);
				} else {
					attempt = 0;
					dispatch(
						fetchMeMyHouseholdDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(error)
				}
			});
	};
};

export const saveApplicationAsDraft = function (background, meMyHouseholdFormPageData) {
	return dispatch => {
		if (background === false) {
			dispatch(saveApplicationAsDraftBegin());
		}
		return new Promise(resolve => {
			const payload = { ...meMyHouseholdFormPageData };
			const meMyHouseholdFormData = { ...payload.meMyHouseholdFormData };
			const modesOfContact = { ...payload.meMyHouseholdFormData.modesOfContact };
			modesOfContact.mobileNo = payload.meMyHouseholdFormData.modesOfContact.mobileNo ? 'YES' : 'NO';
			modesOfContact.email = payload.meMyHouseholdFormData.modesOfContact.email ? 'YES' : 'NO';
			meMyHouseholdFormData.modesOfContact = modesOfContact;

			payload.meMyHouseholdFormData = meMyHouseholdFormData;

			saveApplicationAsDraftService(payload)
				.then(saveApplicationAsDraftData => {
					if (saveApplicationAsDraftData.statusCode !== 200) {
						dispatch(saveApplicationAsDraftFailure());
					} else {
						/* istanbul ignore  next */
						dispatch(saveApplicationAsDraftSuccess(saveApplicationAsDraftData));
					}
					resolve(saveApplicationAsDraftData);
					return saveApplicationAsDraftData;
				});
		});
	};
};

/* istanbul ignore  next */
export const submitExpediteSnapApplication = function (meMyHouseholdFormPageData) {
	return dispatch => {
		dispatch(submitExpediteSnapApplicationBegin());
		return new Promise(resolve => {
			const payload = { ...meMyHouseholdFormPageData };
			const meMyHouseholdFormData = { ...payload.meMyHouseholdFormData };
			const modesOfContact = { ...payload.meMyHouseholdFormData.modesOfContact };
			modesOfContact.mobileNo = payload.meMyHouseholdFormData.modesOfContact.mobileNo ? 'YES' : 'NO';
			modesOfContact.email = payload.meMyHouseholdFormData.modesOfContact.email ? 'YES' : 'NO';
			meMyHouseholdFormData.modesOfContact = modesOfContact;

			payload.meMyHouseholdFormData = meMyHouseholdFormData;

			submitExpediteSnapApplicationService(payload)
				.then(expediteSnapApplicationData => {
					if (expediteSnapApplicationData.statusCode !== 200) {
						dispatch(submitExpediteSnapApplicationFailure());
					} else {
						dispatch(submitExpediteSnapApplicationSuccess(expediteSnapApplicationData));
					}
					resolve(expediteSnapApplicationData);
					return expediteSnapApplicationData;
				});
		});
	};
};
