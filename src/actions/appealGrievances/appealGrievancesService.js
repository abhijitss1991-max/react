/**
 * Appeal Grievances Services
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

export const submitAppealService = (appealData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
  
	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/submitAppeal `, appealData, { httpsAgent: agent })
		.then(response => response.data);
};
