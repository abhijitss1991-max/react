
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the configuration json for the
 * screening quuestion page.
 */

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import {
	convertEligibilityResultPayload
} from '../../utils/payloadValidators/eligibilityResultValidator';

export const eligibilityResultService = (questionsAnsJson) => {
	// Covert the payload to required datatype
	const questionsAnsJsonPayload =
		convertEligibilityResultPayload(questionsAnsJson);

	const agent = new https.Agent({
		rejectUnauthorized: false
	});

	// Fake token is verified by node.js service
	const headers = {
		// token: CONFIG.fakeToken
	};

	const {
		sizeOfHousehold,
		anyoneDisabledInHousehold,
		anyoneEnrolledInCollege,
		anyonePregnantInHousehold,
		anyoneUSCitizenInHousehold,
		doMembersPurchaseAndPrepareMeals,
		monthlyIncomeFromOtherSources,
		monthlyIncomeOfHousehold,
		monthlySpentOnHeatingAndCooling,
		monthlySpentOnRentOrMortage,
		numberOfBabiesExcepted,
		numberOfPeopleAgeAbove64,
		numberOfPeopleAgeBelow18,
		numberOfPeopleAgeBetween19and59,
		numberOfPeopleAgeBetween60and64
	} = questionsAnsJsonPayload;

	return axios
		.post(`${CONFIG.api.baseUrl}nodebackend/eligibleProgramResult`, {
			sizeOfHousehold: sizeOfHousehold,
			anyoneDisabledInHousehold: anyoneDisabledInHousehold,
			anyoneEnrolledInCollege: anyoneEnrolledInCollege,
			anyonePregnantInHousehold: anyonePregnantInHousehold,
			anyoneUSCitizenInHousehold: anyoneUSCitizenInHousehold,
			doMembersPurchaseAndPrepareMeals: doMembersPurchaseAndPrepareMeals,
			monthlyIncomeFromOtherSources: monthlyIncomeFromOtherSources,
			monthlyIncomeOfHousehold: monthlyIncomeOfHousehold,
			monthlySpentOnHeatingAndCooling: monthlySpentOnHeatingAndCooling,
			monthlySpentOnRentOrMortage: monthlySpentOnRentOrMortage,
			numberOfBabiesExcepted: numberOfBabiesExcepted,
			numberOfPeopleAgeAbove64: numberOfPeopleAgeAbove64,
			numberOfPeopleAgeBelow18: numberOfPeopleAgeBelow18,
			numberOfPeopleAgeBetween19and59: numberOfPeopleAgeBetween19and59,
			numberOfPeopleAgeBetween60and64: numberOfPeopleAgeBetween60and64
		}, { httpsAgent: agent, headers })
		.then(response => response.data);
};
