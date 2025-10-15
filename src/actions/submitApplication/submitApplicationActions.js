/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the submit application and form field data
 */

import CONFIG from '../../config/index';
import { submitApplicationService, submitApplicationSave, submitApplicationSaveAsDraftService } from './submitApplicationService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchSubmitApplicationDataBegin = () => ({
	type: types.FETCH_SUBMIT_APPLICATION_DATA_BEGIN
});

// Data fetching the successful.
export const fetchSubmitApplicationDataSuccess = data => ({
	type: types.FETCH_SUBMIT_APPLICATION_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchSubmitApplicationDataFailure = error => ({
	type: types.FETCH_SUBMIT_APPLICATION_DATA_FAILURE,
	payload: { error }
});

// Start saving the data.
export const saveSubmitApplicationDataBegin = () => ({
	type: types.SAVE_SUBMIT_APPLICATION_DATA_BEGIN
});

// Data saving the successful.
export const saveSubmitApplicationDataSuccess = data => ({
	type: types.SAVE_SUBMIT_APPLICATION_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const saveSubmitApplicationDataFailure = error => ({
	type: types.SAVE_SUBMIT_APPLICATION_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const validateSubmitApplicationDataInvalid = data => ({
	type: types.VALIDATE_SUBMIT_APPLICATION_DATA_INVALID,
	payload: { data }
});
// Start saving the data.
export const saveAsDraftSubmitAppDataBegin = () => ({
	type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_BEGIN
});

// Data saving the successful.
export const saveAsDraftSubmitAppDataSuccess = data => ({
	type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const saveAsDraftSubmitAppDataFailure = error => ({
	type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
export const fetchSubmitApplicationData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchSubmitApplicationDataBegin());
		return new Promise(resolve => {
			submitApplicationService(languageId, stateId)
				.then(signupData => {
					dispatch(
						fetchSubmitApplicationDataSuccess(
							signupData.data
						)
					);
					resolve();
					return signupData.data;
				})
				.catch(err => {
					attempt++;
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchSubmitApplicationData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchSubmitApplicationDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};

export const saveSubmitApplicationData = function (languageId, signUpData) {
	return dispatch => {
		dispatch(saveSubmitApplicationDataBegin());
		return new Promise(resolve => {
			const payload = { ...signUpData };
			// const meMyHouseholdFormData = { ...payload.meMyHouseholdFormData };
			// const memberHouseholdRelationshipDetails = payload.meMyHouseholdFormData.memberHouseholdRelationshipDetails.map(item => {
			// 	return {
			// 		memberHouseholdRelationshipMemberName: ('selectMemberName' in item) ? item.selectMemberName : (('memberHouseholdRelationshipMemberName' in item) ? item.memberHouseholdRelationshipMemberName : ''),
			// 		memberHouseholdRelationshipType: ('selectRelationshipType' in item) ? item.selectRelationshipType : (('memberHouseholdRelationshipType' in item) ? item.memberHouseholdRelationshipType : ''),
			// 		memberHouseholdRelationshipOtherMemberName: ('selectAnotherMemberName' in item) ? item.selectAnotherMemberName : (('memberHouseholdRelationshipOtherMemberName' in item) ? item.memberHouseholdRelationshipOtherMemberName : '')
			// 	};
			// });

			// meMyHouseholdFormData.memberHouseholdRelationshipDetails = memberHouseholdRelationshipDetails;

			// payload.meMyHouseholdFormData = meMyHouseholdFormData;


			submitApplicationSave(payload)
				.then(resData => {
					if (+resData.statusCode === 200) {
						/* istanbul ignore  next */
						dispatch(
							saveSubmitApplicationDataSuccess(
								resData
							)
						);
					} else {
						dispatch(
							validateSubmitApplicationDataInvalid(
								resData
							)
						);
					}
					resolve(resData);
					return resData;
				})
				.catch(err => {
					dispatch(
						saveSubmitApplicationDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				});
		});
	};
};

export const submitApplicationSaveAsDraft = function (meMyHouseholdFormPageData) {
	return dispatch => {
		dispatch(saveAsDraftSubmitAppDataBegin());
		return new Promise(resolve => {
			const payload = { ...meMyHouseholdFormPageData };
			const meMyHouseholdFormData = { ...payload.meMyHouseholdFormData };

			const memberHouseholdRelationshipDetails = payload.meMyHouseholdFormData.memberHouseholdRelationshipDetails.map(item => {
				return {
					memberHouseholdRelationshipMemberName: ('selectMemberName' in item) ? item.selectMemberName : (('memberHouseholdRelationshipMemberName' in item) ? item.memberHouseholdRelationshipMemberName : ''),
					memberHouseholdRelationshipType: ('selectRelationshipType' in item) ? item.selectRelationshipType : (('memberHouseholdRelationshipType' in item) ? item.memberHouseholdRelationshipType : ''),
					memberHouseholdRelationshipOtherMemberName: ('selectAnotherMemberName' in item) ? item.selectAnotherMemberName : (('memberHouseholdRelationshipOtherMemberName' in item) ? item.memberHouseholdRelationshipOtherMemberName : '')
				};
			});

			meMyHouseholdFormData.memberHouseholdRelationshipDetails = memberHouseholdRelationshipDetails;

			payload.meMyHouseholdFormData = meMyHouseholdFormData;

			submitApplicationSaveAsDraftService(payload)
				.then(saveApplicationAsDraftData => {
					if (saveApplicationAsDraftData.statusCode !== 200) {
						dispatch(saveAsDraftSubmitAppDataFailure());
					} else {
						/* istanbul ignore  next */
						dispatch(saveAsDraftSubmitAppDataSuccess(saveApplicationAsDraftData));
					}
					resolve(saveApplicationAsDraftData);
					return saveApplicationAsDraftData;
				});
		});
	};
};
