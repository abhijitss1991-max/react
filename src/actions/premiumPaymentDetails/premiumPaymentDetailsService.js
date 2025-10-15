import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const benefitsPaymentDetailsService = (languageId, stateId) => {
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
    queryparams += "&screenName=PaymentDetails";

    const params = {
      authToken: Storage.getItem('token'),
      userId: Storage.getItem('userId')
    }
    return axios
    .post(
      endpoint + queryparams,
      {
        authToken: Storage.getItem("token"),
        userId: Storage.getItem("userId")
      },
      { httpsAgent: agent }
    )
    .then(response =>  response.data.data)
    .catch(() => {
      /* istanbul ignore next */
      reject();
    });
      //.get('http://localhost:3000/src/resources/json/enPaymentDetails.json', { httpsAgent: agent, headers })
      
  }

export const submitPayementData = (paymentDetails) => {
  const agent = new https.Agent({
    rejectUnauthorized: false
  });

  // Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/submitPayment`;
	return axios
		.post(endpoint, paymentDetails,
			{ httpsAgent: agent, headers }
		)
		.then(response => {
			return response.data.body
		});
}