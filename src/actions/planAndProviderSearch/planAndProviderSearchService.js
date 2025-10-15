import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';
// get provider service data
export const planAndProviderService = (filterData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const params = {
		authToken: Storage.getItem('token'),
		userId:Storage.getItem('userId'),
		consumerAccountId: Storage.getItem('consumerAccountId')
		
	};
	//filterData['authToken']= Storage.getItem('token')
	//filterData['userId']= Storage.getItem('userId')
	
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/planprovider/PlanProviderSearch?`;
	
	
	return axios
	.post(endpoint, filterData)
		.then(response => response.data)
		.catch((error)=>{
			//console.log("error",error)
		})
		
};


