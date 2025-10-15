/*
 * Gets the configuration json for the
 * user dashboard page.
 */

import https from "https";
import axios from "axios";
import CONFIG from "../../config/index";
import Storage from "../../utils/storage";


const CommonAPIService = {
  dashboardNotificationListService(languageId, stateId) {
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
    queryparams += "&screenName=DashboardNotificationList";

    const params = {
      authToken: Storage.getItem('token'),
      userId: Storage.getItem('userId')
      }

    return axios
      .post(endpoint + queryparams, params, { httpsAgent: agent, headers })
      //.get('http://localhost:3000/src/resources/json/enMyBenefitDashboard.json', { httpsAgent: agent, headers })
      .then(response => response.data);
  },
  

  fetchNotificationList() {
    const agent = new https.Agent({
      rejectUnauthorized: false,
      contentType: 'application/json'
    });
    const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/fetchNotifications`;
    return axios
      .post(
        endpoint,
        {
          authToken: Storage.getItem("token"),
          consumerAccountId: Storage.getItem("consumerAccountId"),
          userId: Storage.getItem("userId")
        },
        { httpsAgent: agent }
      )
      .then(response => {
        return response.data;
      })
      .catch(() => {
        /* istanbul ignore next */
        reject();
      });
  }
};
export default CommonAPIService;
