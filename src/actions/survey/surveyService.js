import https from "https";
import axios from "axios";
import CONFIG from "../../config/index";
import Storage from "../../utils/storage";

// Gets seperate json based on language id and state id.
export const readSurveyJSONService = (languageId, stateId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});


	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	
	axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += "&screenName=Survey";

	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent }
		)
		.then(response => response.data)
		.catch(() => {
			/* istanbul ignore next */
			reject();
		});
};


export const postSurvey = (screenName, surveyData) => {

	const agent = new https.Agent({
		rejectUnauthorized: false
	});


	const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/survey`;

	return axios
		.post(
			endpoint,
			{
				authToken: Storage.getItem("token"),
				consumerAccountId: Storage.getItem("consumerAccountId"),
				userId: Storage.getItem("userId"),
				screenName,
				survey: surveyData
			},
			{ httpsAgent: agent }
		)
		.then(response => {
			return response.data;
		})
		.catch(e => {
			//console.log("error", e);
		});
};
