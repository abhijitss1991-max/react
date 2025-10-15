import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const fetchProviderReviewJsonService = (languageId, stateId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	
	axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += '&screenName=PlanProviderReviewScreen';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId'),
		consumerAccountId: Storage.getItem('consumerAccountId')
	  }
	return axios
		.post(endpoint + queryparams, params,
		/* .get('http://localhost:3000/src/resources/json/enplanProviderReviewScreen.json',
			{ httpsAgent: agent }*/
		) 
		.then(response => response.data);
};

// submit 
export const submitPlanAndProviderSelectionService = (planProviderSelectedData) => {
  const agent = new https.Agent({
    rejectUnauthorized: false
  });
	
	const params = {
		authToken: Storage.getItem("token"),
		consumerAccountId:parseInt(Storage.getItem("consumerAccountId")),
		userId: Storage.getItem("userId"),
		benefitsForPlanAndProviderSelection: planProviderSelectedData
	}
  
  const endpoint = `${CONFIG.api.baseUrl}nodebackend/planprovider/submitPlanAndProviderSelection`;
  
  return axios
    .post(endpoint,params, { httpsAgent: agent  })
    .then(response => response.data)
    .catch((e) => {
			/* istanbul ignore next */
      return e.message;
    });
}
