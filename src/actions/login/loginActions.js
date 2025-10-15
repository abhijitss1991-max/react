/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the create account and form field data
 */

import CONFIG from '../../config/index';
import { loginService, loginValidate } from './loginService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import 'cross-fetch/polyfill';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill"
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'
import Storage from '../../utils/storage';
import axios from 'axios';
/* istanbul ignore next */
const getCSRFToken = async () => {
	const response = await axios.get(`${CONFIG.api.baseUrl}getCSRFToken`);
	axios.defaults.headers.post['X-CSRF-Token'] = response.data.CSRFToken;
	Storage.setItem('csrftoken', response.data.CSRFToken);
};


// Start fetching the data.
export const fetchLoginDataBegin = () => ({
	type: types.FETCH_LOGIN_DATA_BEGIN
});

// Data fetching the successful.
export const fetchLoginDataSuccess = data => ({
	type: types.FETCH_LOGIN_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchLoginDataFailure = error => ({
	type: types.FETCH_LOGIN_DATA_FAILURE,
	payload: { error }
});

// Start saving the data.
export const validateLoginDataBegin = () => ({
	type: types.VALIDATE_LOGIN_DATA_BEGIN
});

// Data saving the successful.
export const validateLoginDataSuccess = data => ({
	type: types.VALIDATE_LOGIN_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const validateLoginDataFailure = error => ({
	type: types.VALIDATE_LOGIN_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const validateLoginDataInvalid = data => ({
	type: types.VALIDATE_LOGIN_DATA_INVALID,
	payload: { data }
});


let attempt = 0;
export const fetchLoginData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchLoginDataBegin());

		if(CONFIG.enableCSRF)
			getCSRFToken();

		return new Promise(resolve => {

			const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {

				if(!CONFIG.enableCSRF)
					Storage.setItem('csrftoken', "DUMMY-CSRF");

				if (Storage.getItem('csrftoken')) {

					loginService(languageId, stateId)
						.then(loginData => {
							dispatch(
								fetchLoginDataSuccess(
									loginData.data
								)
							);
							resolve();
							return loginData.data;
						})
						.catch(err => {
							attempt++;
							if (attempt < CONFIG.api.attemptAllowed) {
								createSetTimeoutPolyFill(() => {
									dispatch(
										fetchLoginData(
											languageId,
											stateId
										)
									);
								}, CONFIG.api.attemptInterval);
							} else {
								attempt = 0;
								dispatch(
									fetchLoginDataFailure(
										ERROR_MESSAGES[languageId]
									)
								);
								logErrorService(err)
							}
						});

					clearIntervalPolyFill(interval);
				}
			});
			
		});
	};
};

export const validateLoginData = function (languageId, loginData) {
	return dispatch => {
		dispatch(validateLoginDataBegin());
		return new Promise(resolve => {
			loginValidate(loginData)
				.then(resData => {
					if (+resData.statusCode === 200 && resData.success) {
						dispatch(
							validateLoginDataSuccess(
								resData
							)
						);
					} else {
						dispatch(
							validateLoginDataInvalid(
								resData
							)
						);
					}
					resolve(resData);
					return resData.data;
				})
				.catch(err => {
					dispatch(
						validateLoginDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				});
		});
	};
};
