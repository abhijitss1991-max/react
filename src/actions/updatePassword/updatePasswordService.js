import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const updatePasswordService = (languageId, stateId) => {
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
	queryparams += '&screenName=UpdatePassword';


	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		//.get('http://localhost/src/resources/json/enUpdatePassword.json', { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const updateUserPasswordDataService = (authToken, password, userId, oldPassword) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/changePassword/`;

	return axios
		.post(endpoint, {
			authToken: authToken,
			oldPassword: oldPassword,
			password: password,
			userId: userId
		}, { httpsAgent: agent, headers })
		.then(response => response.data);
};
