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
import Storage from '../../utils/storage'

// Gets seperate json based on language id and state id.
export const appSummaryService = (languageId, stateId) => {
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
	queryparams += '&screenName=ApplicationSummary';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		// .get('http://localhost/src/resources/json/enAppSummary.json', { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const appSummaryAPIService = (authToken, consumerAccountId, trackingId,userId,retrievalType) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/retrieve`;
	const params = {
		authToken: authToken,
		consumerAccountId: consumerAccountId,
		trackingId: trackingId,
		userId:userId,
		retrievalType:retrievalType
	};

	return axios
		.post(endpoint, params,
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};
