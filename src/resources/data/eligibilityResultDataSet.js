
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * This data set is used to validate and
 * convert payload for the screening result
 * service.
 */

export const DATASET = {
	sizeOfHousehold: {
		type: 'number'
	},
	anyoneDisabledInHousehold: {
		type: 'boolean'
	},
	anyoneEnrolledInCollege: {
		type: 'boolean'
	},
	anyonePregnantInHousehold: {
		type: 'boolean'
	},
	anyoneUSCitizenInHousehold: {
		type: 'boolean'
	},
	doMembersPurchaseAndPrepareMeals: {
		type: 'boolean'
	},
	monthlyIncomeFromOtherSources: {
		type: 'number'
	},
	monthlyIncomeOfHousehold: {
		type: 'number'
	},
	monthlySpentOnHeatingAndCooling: {
		type: 'number'
	},
	monthlySpentOnRentOrMortage: {
		type: 'number'
	},
	numberOfBabiesExcepted: {
		type: 'number'
	},
	numberOfPeopleAgeAbove64: {
		type: 'number'
	},
	numberOfPeopleAgeBelow18: {
		type: 'number'
	},
	numberOfPeopleAgeBetween19and59: {
		type: 'number'
	},
	numberOfPeopleAgeBetween60and64: {
		type: 'number'
	}
};

// This constants denotes the various
// steps involved in eligibility
// question section
export const ELIGIBILITY_RESULT_STATUS = {
	uninitiated: 'QUESTIONNAIRE_UNINITIATED',
	inQuestion: 'QUESTIONNAIRE_IN_PROGRESS',
	inSummary: 'QUESTIONNAIRE_IN_SUMMARY',
	inResult: 'QUESTIONNAIRE_IN_RESULT'
};
