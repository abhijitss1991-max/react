/*
 * Gets the configuration json for the
 * user dashboard page.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets user auth rep
export const getAuthRepData = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	return new Promise((resolve, reject) => {
		axios
			.post(`${CONFIG.api.baseUrl}nodebackend/dashboard/retrieveAuthRep`, {
				authToken: Storage.getItem('token'),
				consumerAccountId: Storage.getItem('consumerAccountId'),
				userId: Storage.getItem('userId')
			}, { httpsAgent: agent })
			.then(response => response.data)
			.then(data => {
				resolve(data);
			})
			.catch(() => {
				reject();
			});
	});
};

// Gets user notifications
export const getNotificationData = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	return new Promise((resolve, reject) => {
		axios
			.post(`${CONFIG.api.baseUrl}nodebackend/dashboard/notificationsSummary`, {
				authToken: Storage.getItem('token'),
				consumerAccountId: Storage.getItem('consumerAccountId'),
				userId: Storage.getItem('userId')
			}, { httpsAgent: agent })
			.then(response => response.data)
			.then(data => {
				resolve(data);
			})
			.catch(() => {
				reject();
			});
	});
};
