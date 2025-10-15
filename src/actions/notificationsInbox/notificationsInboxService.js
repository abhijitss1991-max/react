import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const readNotificationJSONService = (languageId, stateId) => {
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
	queryparams += '&screenName=ReadNotifications';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
			// .get('http://localhost/src/resources/json/enLinkMyBenefits.json',
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};

export const fectchNotificationsInbox = (notificationData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/readMessage`;
	return axios
		.post(endpoint, notificationData,
			{ httpsAgent: agent, headers }
		)
		.then(response => {
			return response.data
		});
};

export const fectchNotificationsAttachment = (attachmentData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/readAttachment`;
	return axios
		.post(endpoint, attachmentData,
			{ httpsAgent: agent, headers }
		)
		.then(response => {
			
			return response.data
		});
};

export const downloadAttachmentScanResultService = ( documentUploadData ) => {

	documentUploadData.append('authToken', Storage.getItem('token'));
	documentUploadData.append('userId', Storage.getItem('userId'));
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	// Fake token is verified by node.js service
	const headers = {
		authtoken: Storage.getItem('token'),
		userid: Storage.getItem('userId'),
		contentType: 'application/json'
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/document/getDocumentScanResult`, documentUploadData,
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};
