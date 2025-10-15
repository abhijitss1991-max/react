/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * Gets the address suggestions for the address given by user.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';

// Gets address data depenndig upon userInputAddress.
export const addressSuggestionsService = (userInputAddress) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/services/validateAddress`;

	return axios
		.post(endpoint, userInputAddress, { httpsAgent: agent, headers })
		.then(response => response.data).catch(error => {});
};
