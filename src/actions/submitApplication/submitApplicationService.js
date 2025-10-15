/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * application summary screen.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import { Map } from 'immutable';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const submitApplicationService = (languageId, stateId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += '&screenName=SubmitApplication';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint+queryparams, params,
			// .get('http://localhost/src/resources/json/enSubmitApplication.json',
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};

export const submitApplicationSave = (signUpData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/submit/v2`;

	const signUpDataMap = Map(signUpData);
	let submitData = signUpDataMap.toJS();
	
	return axios
		.post(endpoint, submitData,
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};

export const submitApplicationSaveAsDraftService = (meMyHouseholdFormPageData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/save`, meMyHouseholdFormPageData, { httpsAgent: agent, headers })
		.then(response => response.data);
};
/* istanbul ignore  next */
export const submitApplicationTimeStampService = () => {

	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};
	/* istanbul ignore  next */
	return axios
		.get(`${CONFIG.api.baseUrl}nodebackend`, { httpsAgent: agent, headers })
		.then(response => response.data);
};
