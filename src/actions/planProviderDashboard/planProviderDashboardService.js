/*
 * Service call For Plan and provider.
 */

import https from "https";
import axios from "axios";
import CONFIG from "../../config/index";
import Storage from '../../utils/storage';
export const planProviderDashboardService = (languageId, stateId) => {
  const agent = new https.Agent({
    rejectUnauthorized: false
  });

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
  queryparams += "&screenName=PlanProviderDashboard";
  const headers = {
    // token: CONFIG.fakeToken
  };
   return axios
    .post(endpoint + queryparams, params)
    /* .get('http://localhost:3000/src/resources/json/esPlanProviderDashboard.json',
      { httpsAgent: agent, headers }
    ) */
    .then(response => response.data); 
 /*  return axios
    .get('http://localhost:3000/src/resources/json/enPlanProviderDashboard.json',
      { httpsAgent: agent, headers }
    )
    .then(response => response); */
}

export const fetchHealthcareBenefitsService = () => {
  const agent = new https.Agent({
    rejectUnauthorized: false
  });

  const params = {
    authToken: Storage.getItem("token"),
    consumerAccountId: Storage.getItem("consumerAccountId"),
    userId: Storage.getItem("userId")
  };

  const endpoint = `${CONFIG.api.baseUrl}nodebackend/planprovider/retrieveBenefitForPlanSelection`;
  
  return axios
    .post(endpoint,params, { httpsAgent: agent  })
    .then(response => response.data)
    .catch((e) => {
      return e.message;
      //return data
      //reject();
    });
}
