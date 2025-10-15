/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * voter registration screen.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const voterRegistrationService = (languageId, stateId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += '&screenName=VoterRegistration';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint+queryparams, params,
			// .get('http://localhost/src/resources/json/enVoterRegistration.json',
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};
