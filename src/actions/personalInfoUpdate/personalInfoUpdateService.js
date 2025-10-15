/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * create account screen.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const personalInfoUpdateService = (languageId, stateId) => {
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
	queryparams += '&screenName=PersonalInfo';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};

export const personalInfoUpdateSave = (personalInfoUpdateData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	const personalInfoUpdateDatawtoken = {
		...personalInfoUpdateData,
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId'),
		consumerAccountId: Storage.getItem('consumerAccountId')
	};
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/updatePersonalInfo`;
	return axios
		.post(endpoint, personalInfoUpdateDatawtoken, { httpsAgent: agent, headers }
		)
		.then(response => response.data);
};
