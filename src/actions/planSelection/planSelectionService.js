import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const planSelectionService = (languageId, stateId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	// Fake token is verified by node.js service
	const params = {
		authToken: Storage.getItem('token'),
		userId:Storage.getItem('userId'),
		consumerAccountId: Storage.getItem('consumerAccountId')
	};

	axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += '&screenName=PlansAndProvider';
   
	return axios
		.post(endpoint + queryparams, params).then(response => response.data);
        
		/*.get('http://localhost:3000/src/resources/json/enPlansAndProvider.json',
			{ httpsAgent: agent, headers }*/
	};


