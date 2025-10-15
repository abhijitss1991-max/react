
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * home page.
 */

import CONFIG from '../../config/index';
import { homeService } from './homeService';
import * as types from '../actionTypes';
import {
	ERROR_MESSAGES
} from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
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
export const fetchHomePageDataBegin = () => ({
	type: types.FETCH_HOME_PAGE_DATA_BEGIN
});

// Data fetching the successful.
export const fetchHomePageDataSuccess = homePageData => ({
	type: types.FETCH_HOME_PAGE_DATA_SUCCESS,
	payload: { homePageData }
});

// Data fetching the failed.
export const fetchHomePageDataFailure = error => ({
	type: types.FETCH_HOME_PAGE_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
export const fetchHomePageData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {

		dispatch(fetchHomePageDataBegin());
		
		if(CONFIG.enableCSRF)
			getCSRFToken();
	
		const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
		/* istanbul ignore next */
		var interval = setIntervalPolyFill(() => {

			if(!CONFIG.enableCSRF)
				Storage.setItem('csrftoken', "DUMMY-CSRF");

			if (Storage.getItem('csrftoken')) {

				homeService(languageId, stateId)
					.then(homePageData => {
						dispatch(
							fetchHomePageDataSuccess(
								homePageData.data
							)
						);
						return homePageData.data;
					})
					.catch(err => {
						/* istanbul ignore next */
						attempt++;
						/* istanbul ignore next */
						if (attempt < CONFIG.api.attemptAllowed) {
							createSetTimeoutPolyFill(() => {
								dispatch(
									fetchHomePageData(
										languageId,
										stateId
									)
								);
							}, CONFIG.api.attemptInterval);
						} else {
							attempt = 0;
							/* istanbul ignore next */
							dispatch(
								fetchHomePageDataFailure(
									ERROR_MESSAGES[languageId]
								)
							);
							logErrorService(err)
						}
					});

				clearIntervalPolyFill(interval);

			}

		}, 1000);



	};
};
