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

// Save voter registration data.
export const voterRegistrationSaveService = (areYouRegistered = '', registerAtThisTime = '', authToken = '', consumerAccountId = '', userId = '') => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/voterRegistration`;

	areYouRegistered = (areYouRegistered.toLowerCase());
	areYouRegistered = areYouRegistered[0].toUpperCase() + areYouRegistered.slice(1);

	if (areYouRegistered.toUpperCase() === 'NO') {
		registerAtThisTime = (registerAtThisTime.toLowerCase());

		if (registerAtThisTime !== '') {
			registerAtThisTime = registerAtThisTime[0].toUpperCase() + registerAtThisTime.slice(1);
		}
	} else {
		registerAtThisTime = '';
	}
	return axios
		.post(endpoint, {
			areYouRegistered,
			registerAtThisTime,
			authToken,
			consumerAccountId,
			userId
		},
		{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};
