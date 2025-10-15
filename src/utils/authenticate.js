/*
 * Manage the authentication and authorization
 * logic of the application
 */

import https from 'https';
import axios from 'axios';

import CONFIG from '../config/index';
import Storage from './storage';

export const isAuthenticated = () => {
	if (!Storage.getItem('token')) {
		return false;
	}
	return true;
};

export const logout = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	return new Promise(resolve => {
		axios
			.post(`${CONFIG.api.baseUrl}nodebackend/user/logout`, {
				authToken: Storage.getItem('token'),
				userId: Storage.getItem('userId')
			}, { httpsAgent: agent })
			.then(response => response.data)
			.then(data => {
				resolve(data);
			});
	});
};
