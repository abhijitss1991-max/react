/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * Gets the configuration json for the
 * Me and my Household page.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from '../../utils/storage';

// Gets seperate json based on language id and state id.
export const householdService = (languageId, stateId) => {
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
	queryparams += '&screenName=MeMyHousehold';

	// const fileName = languageId.toLowerCase() + 'MeMyHousehold.json';
	// const fileNameURL = 'http://localhost/src/resources/json/' + fileName;
	// const fileNameURL = CONFIG.api.baseUrl + 'src/resources/json/' + fileName;

	const params = {
		authToken: Storage.getItem('token'),
		userId: Storage.getItem('userId')
	  }
	return axios
		.post(endpoint + queryparams, params,
			{ httpsAgent: agent, headers }
		)
		// .get('http://localhost/src/resources/json/enMeMyHousehold.json', { httpsAgent: agent, headers })
		// .get(fileNameURL, { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const saveApplicationAsDraftService = (meMyHouseholdFormPageData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/save`, meMyHouseholdFormPageData, { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const save = (meMyHouseholdFormPageData) => {

	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	meMyHouseholdFormPageData.authToken = Storage.getItem('token')
	meMyHouseholdFormPageData.consumerAccountId = Storage.getItem('consumerAccountId')
	meMyHouseholdFormPageData.userId = Storage.getItem('userId')
	meMyHouseholdFormPageData.trackingId = Storage.getItem('trackingId')
	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/save/v2`, meMyHouseholdFormPageData, { httpsAgent: agent, headers })
		.then(response => {
			//update tracking ID in session storage on save
			if (response.data && response.data.data.trackingId !== undefined) {
				Storage.setItem('trackingId', response.data.data.trackingId)
			}
			return response.data;
		});
};

//this is not being called
export const retrieve = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};
	var data = {}
	data.authToken = Storage.getItem('token')
	data.consumerAccountId = Storage.getItem('consumerAccountId')
	//data.tokenId = localStorage.getItem('tokenId') || ''

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/retrieve/v2`, data, { httpsAgent: agent, headers })
		.then(response => response.data);
};

//for snap submit?
export const submit = (meMyHouseholdFormPageData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	meMyHouseholdFormPageData.authToken = Storage.getItem('token')
	meMyHouseholdFormPageData.consumerAccountId = Storage.getItem('consumerAccountId')
	meMyHouseholdFormPageData.userId = Storage.getItem('userId')

	//to put below in exportSubmitFieldsDataToApiRequest of export.js
	meMyHouseholdFormPageData.enrollBeginDate = ""
	meMyHouseholdFormPageData.enrollEndDate = ""
	meMyHouseholdFormPageData.fileCreatedDate = ""

	meMyHouseholdFormPageData.submitAppData = {
		"anyChangesReportedWithinFirst10DaysOfMonth": "NO",
		"discriminationIsnotPermitted": "NO",
		"exemptFromWorkRegistrationRequirements": "NO",
		"iWillHave30DaysForHearingRequest": "NO",
		"iWillReceiveWrittenNoticeExplainingBenefits": "NO",
		"informationCheckYourEligibilityForPrograms": "YES",
		"isAllInformationIsConfidential": "NO",
		"isAllInformationIsSharableWithinStates": "YES",
		"isAllInformationIsTrue": "YES",
		"mayNeedParticipateInEmploymentAndTrainingOrWorkforceProgram": "NO",
		"myApplicationIsForSNAPBenefits": "NO",
		"mySituationIsSubjectToVerification": "NO",
		"responsibleForMakingCHIPPremiumPayments": "NO",
		"willAcceptBonaFideOfferOfSuitableEmployment": "YES"
	}

	meMyHouseholdFormPageData.headOfhouseholdInfo.pageNumber = 1
	meMyHouseholdFormPageData.headOfhouseholdInfo.personNameIndex = 1
	meMyHouseholdFormPageData.expeditedSnapProgram = "YES"

	if (typeof meMyHouseholdFormPageData.socialSecurityInfo.ssn === 'undefined') {
		meMyHouseholdFormPageData.socialSecurityInfo.ssn = ""
	}

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/submit/v2`, meMyHouseholdFormPageData, { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const submitExpediteSnapApplicationService = (meMyHouseholdFormPageData) => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/application/submit`, meMyHouseholdFormPageData, { httpsAgent: agent, headers })
		.then(response => response.data);
};

export const getTimeStamp = () => {
	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	return axios
		.get(`${CONFIG.api.baseUrl}nodebackend`, { httpsAgent: agent, headers })
		.then(response => response.data);
};

