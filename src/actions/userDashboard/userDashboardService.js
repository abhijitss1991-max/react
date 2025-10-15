/*
 * Gets the configuration json for the
 * user dashboard page.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const userDashboardService = (languageId, stateId) => {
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
	queryparams += '&screenName=UserDashboard';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
		//.get('http://localhost:3000/src/resources/json/enUserDashboard.json',
			{ httpsAgent: agent, headers }
		)
		.then(response => response.data);
};

// Gets user application list
export const applicationListService = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
	return new Promise((resolve, reject) => {
		axios
			.post(`${CONFIG.api.baseUrl}nodebackend/dashboard/applicationlist`, {
				authToken: Storage.getItem('token'),
				consumerAccountId: Storage.getItem('consumerAccountId'),
				userId: Storage.getItem('userId')
			}, { httpsAgent: agent })
			.then(response => response.data)
			.then(data => {
				resolve(data);
			})
			.catch(() => {
				/* istanbul ignore next */
				reject();
			});
	});
};

//@Monika added below method for get the premiumpayment tile data
export const fetchPremiumDetailsService = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	/* let data =
	{
		"currentDueAmt": 300,
		"dueDate": "2021-09-08T00:20:52.406Z",
		"message": "string",
		"pastDueAmount": 250,
		"paymentHistory": [
		  {
			"account": "string",
			"amountPaid": 0,
			"payMode": "string",
			"paymentDate": "2021-09-08T00:20:52.406Z",
			"paymentType": "string",
			"referenceId": "string",
			"status": "string"
		  }
		],
		"statusCode": 200
	  } */

	return new Promise((resolve, reject) => {
		axios
			.post(`${CONFIG.api.baseUrl}nodebackend/dashboard/fetchPremiumDetails `, {
				authToken: Storage.getItem('token'),
				consumerAccountId: Storage.getItem('consumerAccountId'),
				userId:Storage.getItem('userId')
			}, { httpsAgent: agent })
			.then(response=>{				
				resolve(response && response.data && response.data.body)
				//resolve(data)
			})
			.catch(() => {
				/* istanbul ignore next */
				resolve()
			});
	});
};
