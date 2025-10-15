import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const forgotUserIdService = (languageId, stateId) => {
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
	queryparams += '&screenName=ForgotUserId';


	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
		// .get('http://localhost/src/resources/json/enForgotUserId.json',
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};

export const validateUserInfoService = (firstName, lastName, emailId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};
	
	axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/forgotuserid`;

	return axios
		.post(endpoint,
			{
				firstName,
				lastName,
				emailId
			},
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};

export const validateUserIdSecurityQuestionsService = (firstName, lastName,
	emailId, questionId, answer) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};
	
	
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/fuquestioncheck`;

	return axios
		.post(endpoint,
			{
				firstName,
				lastName,
				emailId,
				questionId,
				answer
			},
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};
