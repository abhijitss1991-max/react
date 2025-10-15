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
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const myAccountService = (languageId, stateId) => {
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
	queryparams += '&screenName=DashboardMyAccount';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	}
	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		//.get('http://localhost/src/resources/json/enDashboardMyAccount.json', { httpsAgent: agent, headers })
		.then(response => response.data);
};
/* istanbul ignore next */
export const myAccountAPIService = (authToken, consumerAccountId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/retrieveProfileInfo`;
	const params = {
		authToken: authToken,
		consumerAccountId: consumerAccountId,
		userId: Storage.getItem('userId')
	};

	return axios
		.post(endpoint, params,
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};
