/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CustomDataTable from '../components/customDataTable/customDataTable';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const tableData = {
	fieldType: 'table',
	fieldName: '',
	fieldLabel: '',
	fieldValue: '',
	subFields: [],
	disclaimerFields: [],
	table: {
		headers: [
			{
				fieldType: 'label',
				fieldName: 'selectMemberName',
				fieldLabel: '',
				fieldValue: 'Household Member'
			},
			{
				fieldType: 'label',
				fieldName: 'selectRelationshipType',
				fieldLabel: '',
				fieldValue: 'Relationship Type'
			},
			{
				fieldType: 'label',
				fieldName: 'selectAnotherMemberName',
				fieldLabel: '',
				fieldValue: 'Household Member'
			}
		],
		tbody: [
			{
				id: '1',
				fields: [
					{
						fieldType: 'label',
						fieldName: 'selectMemberName',
						fieldLabel: '',
						fieldValue: 'Samantha Jordon'
					},
					{
						fieldType: 'label',
						fieldName: 'selectRelationshipType',
						fieldLabel: '',
						fieldValue: 'Spouse of'
					},
					{
						fieldType: 'label',
						fieldName: 'selectAnotherMemberName',
						fieldLabel: '',
						fieldValue: 'Michelle Smith'
					}
				]
			}
		]
	}
};
const elementData = {
		id: '101',
		name: 'householdMemberRelationshipInfo',
		headline: {
		  text: 'Relationship Between Family Members',
		  link: {
			id: '102',
			href: '/user/me-my-household',
			text: 'Edit',
			target: '',
			name: 'edit',
			iconDetails: {
			  url: '/src/resources/images/icon-edit.png',
			  altText: 'edit'
			}
		  }
		},
		fields: [tableData]
};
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

const componentState = {
	retrieveData: summaryData,
	householdSaveData: null,
	snapProgram: false
};


describe('CustomDataTable Component Testing: ', () => {
	test('CustomDataTable Component should have all the required props',
		() => {
			render(
				<CustomDataTable
					key={1}
					{...tableData}
					componentState={componentState}
					elem={elementData}
				/>
			);
		});
});
