import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';



export const helpService = (languageId, stateId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		//token: CONFIG.fakeToken
	};

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	
	axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += `${Storage.getItem('consumerAccountId') ? '&screenName=LoggedHelp' : '&screenName=Help'}`;

	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data)
		.catch(() => {
			reject();
		});
};