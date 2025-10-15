
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * home page
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';




// Gets seperate json based on language id and state id.
export const homeService = (languageId, stateId) => {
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
	queryparams += '&screenName=Home';

	return axios
		.post(endpoint + queryparams,
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};
