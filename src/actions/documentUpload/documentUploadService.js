/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, October 2019.
 */

/**
 * Gets the configuration json for the
 * Document Upload page.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'

// Gets seperate json based on language id and state id.
export const documentUploadService = (languageId, stateId) => {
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
	queryparams += '&screenName=DocumentsToUpload';

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	}
	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		//.get('http://localhost/src/resources/json/enDocumentUpload.json')
		//  .get('https://conduent-poc-dev.oitsystems.com/api/site-config-details?languageId=en&stateId=GA&screenName=DocumentsToUpload')
		.then(response => response.data);
};


export const personListService = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	const requestBody = {
		authToken: Storage.getItem('token'),
		consumerAccountId: Storage.getItem('consumerAccountId'),
		userId: Storage.getItem('userId')
	};
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};
	
	

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/personlist`, requestBody,
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};
/* istanbul ignore next */
export const uploadToSubmitService = (uploadToSubmitMetaData, applicationId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	let allFiles = uploadToSubmitMetaData.getAll('file');
	let allData = uploadToSubmitMetaData.getAll('data');

	const headers = {
		authtoken: Storage.getItem('token'),
		userid: Storage.getItem('userId'),
		contentType: 'application/json'
	};
	let servResponse =[];
	let failedFiles = [];
	let res;
	let resCounter=0;

	

	return new Promise(resolve => {
	for(let k=0;k<allFiles.length;k++){		
		const fd = new FormData();
		let file = allFiles[k];
		let data = allData[k];
		fd.append('file', file);
		fd.append('data', data);
		fd.append('authToken', Storage.getItem('token'));
		fd.append('consumerAccountId', Storage.getItem('consumerAccountId'));
		fd.append('userId', Storage.getItem('userId'));
		fd.append('applicationId', applicationId);

		
		  axios.post(`${CONFIG.api.baseUrl}nodebackend/document/uploadDocuments`, fd,
			// .post(`http://localhost:3000/nodebackend/document/uploadDocuments`, uploadToSubmitMetaData,
			{ httpsAgent: agent, headers })
		.then(response =>{
			res = response.data
			resCounter++;
			servResponse.push(response.data)		
		})
		.catch(error=>{
			let d = JSON.parse(data)
			failedFiles.push({file,d});
			resCounter++;
		}) 
		
	}

	try{
	const {setIntervalPolyFill,clearIntervalPolyFill} = createSetIntervalPolyFill();
	var interval = setIntervalPolyFill(() => {		
		if(allFiles.length == resCounter){
			let files = [];
				servResponse.forEach(item=>{
					files.push(item.data.multipartFileInfo[0])
				})
			if(res) res.data.multipartFileInfo = files
			if(allFiles.length ==servResponse.length){
				resolve(res)
				clearIntervalPolyFill(interval)	
			}else{
			if(res) {
				res.statusCode =204;
				res.failedFiles =failedFiles;
			}
			 resolve(res)
			 clearIntervalPolyFill(interval)	
			}
		}
	},500);
	}catch(err){
	//console.log(err)
	}

	})
	
};

export const viewDocumentService = (documentId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	const requestBody = {
		authToken: Storage.getItem('token'),
		consumerAccountId: Number(Storage.getItem('consumerAccountId')),
		documentId: documentId,
		userId: Storage.getItem('userId')
	};
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/document/view`, requestBody,
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};

export const deleteDocumentService = (documentId) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	const requestBody = {
		authToken: Storage.getItem('token'),
		consumerAccountId: Storage.getItem('consumerAccountId'),
		documentId: documentId,
		userId: Storage.getItem('userId')
	};
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/document/delete`, requestBody,
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};

export const uploadToSubmitSaveService = (SubmitSaveData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	const requestBody ={
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId'),
		consumerAccountId: Storage.getItem('consumerAccountId'),
		uploadedDocumentsData: SubmitSaveData
	};
	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken,
		contentType: 'application/json'
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/document/submit`, requestBody,
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};
/* istanbul ignore next */
export const uploadDocumentScanResultService = ( documentUploadData ) => {

	documentUploadData.append('authToken', Storage.getItem('token'));
	documentUploadData.append('userId', Storage.getItem('userId'));
	const agent = new https.Agent({
		rejectUnauthorized: false
	});
	// Fake token is verified by node.js service
	const headers = {
		authtoken: Storage.getItem('token'),
		userid: Storage.getItem('userId'),
		contentType: 'application/json'
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/document/getDocumentScanResult`, documentUploadData,
			{ httpsAgent: agent, headers })
		.then(response => response.data);
};
