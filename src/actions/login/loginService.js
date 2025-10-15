/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * Login screen.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';


// Gets seperate json based on language id and state id.
export const loginService = (languageId, stateId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};


	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	//const endpoint = 'https://conduent-middleware.oitsystems.com/nodebackend/fetchConfigJson?';
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += '&screenName=Login';

	return axios
		.post(endpoint + queryparams,
			{ httpsAgent: agent, headers }
		)
		//.get('http://localhost/src/resources/json/enLogin.json', { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const loginValidate = (loginData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/login`;
	return axios
		.post(endpoint, loginData,
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};
