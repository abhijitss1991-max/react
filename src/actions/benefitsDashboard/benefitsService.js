/*
 * Gets the configuration json for the
 * user dashboard page.
 */

import https from "https";
import axios from "axios";
import CONFIG from "../../config/index";
import Storage from "../../utils/storage";

const CommonAPIService = {
	benefitsDashboardService(languageId, stateId) {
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
		queryparams += "&screenName=MyBenefitDashboard";

		return axios
			.post(
				endpoint + queryparams,
				{
					authToken: Storage.getItem("token"),
					userId: Storage.getItem("userId")
				},
				{ httpsAgent: agent }
			)
			.then(response => response.data)
			.catch(() => {
				/* istanbul ignore next */
				reject();
			});
	},
	fetchBenefitsHistoryList(languageId, stateId) {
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
		queryparams += "&screenName=BenefitsHistory";
		return axios
			.post(
				endpoint + queryparams,
				{
					authToken: Storage.getItem("token"),
					userId: Storage.getItem("userId")
				},
				{ httpsAgent: agent }
			)
			.then(response => response.data)
			.catch(() => {
				/* istanbul ignore next */
				reject();
			});
  },
  fetchPaymentHistoryList(languageId, stateId) {
		const agent = new https.Agent({
			rejectUnauthorized: false
		});
		const headers = {
			// token: CONFIG.fakeToken
		};
		axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += "&screenName=PaymentHistory";
		return axios
			.post(
				endpoint + queryparams,
				{
					authToken: Storage.getItem("token"),
					userId: Storage.getItem("userId")
				},
				{ httpsAgent: agent }
			)
			.then(response => response.data)
			.catch(() => {
				/* istanbul ignore next */
				reject();
			});
	},

	fetchBenefitsHealthCarelist() {
		const agent = new https.Agent({
			rejectUnauthorized: false,
			contentType: "application/json"
		});
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/retrieveBenefitList`;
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
			.then(response => response.data)
			.catch(() => {
				/* istanbul ignore next */
				reject();
			});
	},
	fetchBenefitsPremiumPaymentlist() {
		const agent = new https.Agent({
			rejectUnauthorized: false,
			contentType: "application/json"
		});
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/fetchPremiumDetails`;
		return (
			axios
				.post(
					endpoint,
					{
						authToken: Storage.getItem("token"),
						consumerAccountId: Storage.getItem("consumerAccountId"),
						userId: Storage.getItem("userId")
					},
					{ httpsAgent: agent }
				)
				.then(response => response.data)
				.catch(() => {
					/* istanbul ignore next */
					reject();
				})
		);
	}
};
export default CommonAPIService;
