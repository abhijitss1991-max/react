import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const linkBenefitsService = (languageId, stateId) => {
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
	queryparams += '&screenName=LinkMyBenefits';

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

export const linkBenefitsSave = (linkMyBenefitsData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};
	
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/linkBenefits`;
	return axios
		.post(endpoint, linkMyBenefitsData,
			{ httpsAgent: agent, headers }
		)
		.then(response => {
			return response.data
		});
};
