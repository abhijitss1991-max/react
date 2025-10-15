/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { BrowserRouter as Router } from 'react-router-dom';
import InfoTable from '../components/infoTable/infoTable';
import { appSummaryService } from '../actions/appSummary/appSummaryService';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const summaryData = {
	"authToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJrcmlzaG5hbmphbmdob3NoIiwiaWF0IjoxNTcxMjEzMjQ3LCJleHAiOjE1NzEyMTY4NDd9.Wg8xU7lcu6cshSTa1mloqiaiV5G7xlo3c36dXcFdhBE",
	"userId": "krishnanjanghosh",
	"consumerAccountId": 218,
	"enrollBeginDate": null,
	"trackingId": 0,
	"healthcoverageProgram": "NO",
	"snapProgram": "NO",
	"tanfProgram": "NO",
	"expeditedSnapProgram": "NO",
	"unitedStatesCitizen": "",
	"personName": null,
	"programStatus": null,
	"applicationType": null,
	"applicationState": null,
	"headOfhouseholdInfo": {
		"pageNumber": 0,
		"firstName": "",
		"middleName": "",
		"lastName": "",
		"otherNames": [
			""
		],
		"dateOfBirth": "",
		"maritalStatus": "",
		"gender": "",
		"preferredWrittenLanguage": "",
		"preferredSpokenLanguage": "",
		"race": "",
		"ethnicity": "",
		"mobileNumber": "",
		"homePhoneNumber": "",
		"email": "",
		"contactYouThroughMobilePhone": "false",
		"contactYouThroughEmail": "false",
		"applicationStartDate": "",
		"homelessStatus": "",
		"suffix": null
	},
	"homeAddress": {
		"addressLine1": "",
		"addressLine2": "",
		"city": "",
		"state": "",
		"zipCode": "",
		"county": "",
		"aptNumber": null,
		"addressType": null
	},
	"mailingAddress": {
		"sameHomeAddressAndMailingAddress": "",
		"addressLine1": "",
		"addressLine2": "",
		"city": "",
		"state": "",
		"zipCode": "",
		"county": "",
		"aptNumber": null,
		"addressType": null
	},
	"socialSecurityInfo": {
		"ssnStatus": "",
		"ssn": "",
		"reasonForNotProvideSSN": "",
		"nameOnApplicationMatchNameOnSocialSecurityCard": "",
		"nameOnSocialSecurityCard": ""
	},
	"eligibleImmigrationStatusInfo": {
		"immigrationStatus": "",
		"nonCitizenDocumentation": "",
		"documentId": "",
		"nameOnApplicationMatchNameOnImmigrationDocument": "",
		"nameOnDocument": "",
		"dateOfEntry": null,
		"alienNumber": "",
		"dateOfResidency": null,
		"sponsorForYourImmigration": "",
		"sponsorCompanyName": "",
		"sponsorPhoneNumber": "",
		"addressLine1": "",
		"addressLine2": null,
		"city": "",
		"state": "",
		"zipCode": "",
		"county": null,
		"continuousResidentInUS": "",
		"countryYouWereBorn": "",
		"currentImmigrationStatusForAtleast5Years": "",
		"honorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary": "",
		"cubanOrHaitianEntrant": "",
		"victimOfHumanTrafficking": "",
		"violenceAgainstWomenAct": ""
	},
	"expeditedSnapAppInfo": {
		"householdIncomeLessThen150DollersPerMonth": null,
		"householdHaveLessThen100DollersCash": "",
		"householdMonthlyRentAndPaymentsMoreThenIncome": "",
		"anyoneInHouseholdMigrantOrSeasonalFarmWorker": "",
		"eSignature": "",
		"location": ""
	},
	"headOfHouseholdOtherInfo": {
		"someoneElseCompletingApplicationOnYourBehalf": "",
		"typeOfPersonHelapingYouCompleteTheApplication": "",
		"haveAnAuthorizedRepresentative": "",
		"sizeOfHouseholdIncludingYou": 0
	},
	"agentsAndBrokersInfo": null,
	"assistantInfo": {
		"firstName": "",
		"middleName": "",
		"lastName": "",
		"phoneNumber": "",
		"email": ""
	},
	"certifiedAppCounsillorInfo": null,
	"authorizedRepresentative": {
		"type": "",
		"actionsTobeCompletedByAuthorizedRepresentative": "",
		"firstName": "",
		"middleName": "",
		"lastName": "",
		"suffix": "",
		"addressLine1": "",
		"addressLine2": "",
		"city": "",
		"state": "",
		"zipCode": "",
		"county": "",
		"organizationName": "",
		"email": "",
		"phoneNumber": "",
		"eSignature": "",
		"location": ""
	},
	"householdMemberInfo": [],
	"householdMembersGroupQuestionaireInfo": {
		"anyoneInHouseholdNotFulltimeResInStateWhereYouCompleteTheApp": "",
		"householdMembersFullName": [],
		"householdMemberHaveParentalControl": "",
		"fullName": [],
		"anyHoudholdMembersLiveOutsideHome": "",
		"outsideLivingHouseholdMembers": [
			{
				"outsideLivingHouseholdMembersFullName": "",
				"householdMemberAddressLine1": "",
				"householdMemberAddressLine2": "",
				"householdMemberCity": "",
				"householdMemberState": "",
				"householdMemberZipCode": "",
				"householdMemberCounty": ""
			}
		],
		"minorsInHouseholdParentLivingOutsideHome": "",
		"outsideLivingParentInfo": [
			{
				"minorDependantFullName": "",
				"parentOrGuardianName": "",
				"relationshipType": "",
				"gender": ""
			}
		],
		"anyoneBlindOrDisabledInHousehold": "",
		"blindOrDisabledfullName": null,
		"anyoneInHouseholdFosterCare": "",
		"fosterCareInfo": [
			{
				"fosterCaresfullName": "",
				"memberStillInFosterCare": "",
				"enteredDate": "",
				"leftDate": "",
				"memberReceivesMedicaidFromStateOn18thBday": ""
			}
		],
		"memberInHouseholdRequireWaiver": "",
		"memberFullName": [],
		"anyoneInHouseholdPregnant": "",
		"pregnantInfo": [
			{
				"pregnantFullName": "",
				"dueDate": "",
				"noOfBabiesExpected": 0
			}
		],
		"anyonePurchaseAndPrepareMealsInhousehold": "",
		"householdMemberConsiderToSeparateSnapUnit": [],
		"anyoneAmericanIndianOrAlaskanNative": "",
		"americanIndianOrAlaskanNativeInfo": [
			{
				"fullName": "",
				"federallyRecognizedTribe": "",
				"federallyRecognizedTribeNumber": ""
			}
		],
		"householdMemberRelationshipInfo": [
			{
				"selectMemberName": "",
				"selectRelationshipType": "",
				"selectAnotherMemberName": ""
			}
		],
		"householdMemberProgramInfo": []
	},
	"homelessStatus": null,
	"submitAppData": null
};

let pageData = {};
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const componentState = {
	retrieveData: summaryData,
	householdSaveData: {
		applicationState: {
			expeditedSnapProgram: 'YES'
		},
		expeditedSnapProgram: {
			toUpperCase: () => {}
		}
	},	
	snapProgram: false
};
const data = require('./__mocks__/appSummaryMockData.json');

describe('DisclaimerHolder Component Testing: ', () => {
	test('meMyHouseholdPageData should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		pageData = await appSummaryService(languageId, stateId);
		//pageData = data;
		expect(pageData.statusCode).toBe(200);
		pageData = pageData.data;
	}, 60000);
	test('DisclaimerHolder Component should have all the required props',
		() => {
			pageData.content.summaryDetails.content.pages[0].sections.map((section, index) => {
				section.subSections.map((subSection, indx) => {
					render(
						<Router>
							<InfoTable
								key={`${subSection.id}-${indx}`}
								elem={subSection}
								componentState={componentState}
								onClickRedirection={() => { }}
								country={[]}
								householdSaveData={componentState.householdSaveData}
							/>
						</Router>
					);
				});
			});
		});
});
