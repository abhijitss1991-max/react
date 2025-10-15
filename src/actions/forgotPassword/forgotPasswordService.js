import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const forgotPasswordService = (languageId, stateId) => {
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
	queryparams += '&screenName=ForgotPassword';


	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
			// .get('http://localhost/src/resources/json/enForgotPassword.json',
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};

export const validateUSerIdService = (userId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	Storage.setItem('userId', userId)
	
	
	
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/forgotpassword/`;
	const pathparams = userId;

	return axios
		.get(endpoint + pathparams,
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};


export const validateSecurityQuestionsService = (
	userId,
	questionId,
	answer
) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/fpquestioncheck/`;

	return axios
		.post(endpoint, {
			userId: userId,
			questionId: questionId,
			answer: answer
		}, { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const resetUserPasswordDataService = (authToken, password) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/changepassword/`;
	
	return axios
		.post(endpoint, {
			authToken: authToken,
			password: password,
			userId: Storage.getItem('userId')
		}, { httpsAgent: agent, headers })
		.then(response => response.data);
};
