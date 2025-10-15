import CONFIG from '../../config/index';
import { updatePasswordService, updateUserPasswordDataService } from './updatePasswordService';

import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start fetching the data.
export const fetchUpdatePasswordDataBegin = () => ({
	type: types.FETCH_UPDATE_PASSWORD_DATA_BEGIN
});

// Data fetching the successful.
export const fetchUpdatePasswordDataSuccess = updatePasswordData => ({
	type: types.FETCH_UPDATE_PASSWORD_DATA_SUCCESS,
	payload: { updatePasswordData }
});

// Data fetching the failed.
export const fetchUpdatePasswordDataFailure = error => ({
	type: types.FETCH_UPDATE_PASSWORD_DATA_FAILURE,
	payload: { error }
});

export const updateUserPasswordDataSuccess = updatePasswordDataSuccess => ({
	type: types.UPDATE_USER_PASSWORD_DATA_SUCCESS,
	payload: { updatePasswordDataSuccess }
});

export const updateUserPasswordDataFailure = error => ({
	type: types.UPDATE_USER_PASSWORD_DATA_FAILURE,
	payload: { error }
});

export const updateUserPasswordData = function (
	authToken,
	password,
	userId,
	oldPassword
) {	
	return dispatch => {
		if(oldPassword){
		return new Promise(resolve => {
			updateUserPasswordDataService(authToken, password, userId, oldPassword)
				.then(updateUserPasswordAllData => {
					dispatch(
						updateUserPasswordDataSuccess(
							updateUserPasswordAllData
						)
					);
					resolve(updateUserPasswordAllData);
				})
				.catch(/* istanbul ignore next */(error) => {
					dispatch(
						updateUserPasswordDataFailure(
							error
						)
					);
					resolve(error);
				});
			})
		} else{
			return new Promise(resolve => {
				updateUserPasswordDataService(authToken, password, userId)
					.then(updateUserPasswordAllData => {
						dispatch(
							updateUserPasswordDataSuccess(
								updateUserPasswordAllData
							)
						);
						resolve(updateUserPasswordAllData);
					})
					.catch(/* istanbul ignore next */(error) => {
						dispatch(
							updateUserPasswordDataFailure(
								error
							)
						);
						resolve(error);
					});
			})
		}
	};
};

let attempt = 0;
export const fetchUpdatePasswordData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchUpdatePasswordDataBegin());
		return new Promise(resolve => {
			updatePasswordService(languageId, stateId)
				.then(updatePasswordData => {
					attempt++;
				/* istanbul ignore if */
					if (updatePasswordData.statusCode !== 200) {
						if (attempt < CONFIG.api.attemptAllowed) {
							createSetTimeoutPolyFill(() => {
								dispatch(
									fetchUpdatePasswordData(
										languageId,
										stateId
									)
								);
							}, CONFIG.api.attemptInterval);
						} else {
							attempt = 0;
							dispatch(
								fetchUpdatePasswordDataFailure(
									ERROR_MESSAGES[languageId]
								)
							);
						}
					} else {
						attempt = 0;
						dispatch(
							fetchUpdatePasswordDataSuccess(
								updatePasswordData.data
							)
						);
						resolve(updatePasswordData.data);
						return updatePasswordData.data;
					}
				})
				.catch(err => {
					attempt++;
					/* istanbul ignore if */
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchUpdatePasswordData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchUpdatePasswordDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};
