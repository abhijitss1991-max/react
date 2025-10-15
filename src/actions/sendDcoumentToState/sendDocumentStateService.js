/**
 * Gets the configuration json for the
 * Send Document Service.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const sendDocumentToJsonService = (languageId, stateId) => {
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
	queryparams += '&screenName=SendDocumentsToState';

	const params = {
		authToken: Storage.getItem('token'),
		consumerAccountId: Storage.getItem('consumerAccountId'),
		userId: Storage.getItem('userId')
	}
	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		//.get('http://localhost:3000/src/resources/json/enSendDocumentsToState.json')
		.then(response => response.data)
		.catch(err => err);
};


export const personListService = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	const requestBody = {
		authToken: Storage.getItem('token'),
		consumerAccountId: Storage.getItem('consumerAccountId'),
		userId: Storage.getItem('userId')
	};
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/personlist`, requestBody,
			{ httpsAgent: agent, headers })
		.then(response => response.data)
		.catch(err => err);
};


// Search Document
export const searchDocumentService = (reqData) => {
	
	const { doctype, personName, programNames, sentFromDate, sentToDate, uploadedFromDate, uploadedToDate } = reqData;
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	const pay = {
		'documentType': doctype || null,
		'personName': personName || null,
		'programName': programNames || null,
		'sentFromDate': sentFromDate || null,
		'sentToDate': sentToDate || null,
		'uploadedFromDate': uploadedFromDate || null,
		'uploadedToDate': uploadedToDate || null
	}
	/* const pay = {
		'programName': 'Healthcare',
	} */
	const requestBody = {
		authToken: Storage.getItem('token'),
		consumerAccountId: Storage.getItem('consumerAccountId'),
		userId: Storage.getItem('userId'),
		...pay
	};
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};


	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/document/searchDocument`, requestBody,
			{ httpsAgent: agent, headers })
		.then(response => response.data)
		.catch(err => err);

};

