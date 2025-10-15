import https from 'https';
import axios from 'axios';
import CONFIG from './config/index';

export const logErrorService = (err) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

    const params = {
        error: err
    }
    const endpoint = `${CONFIG.api.baseUrl}nodebackend/logErrors`;
    
	return axios
		.post(endpoint , params,
			{ httpsAgent: agent }
		)
		.then(response => response.data);
};