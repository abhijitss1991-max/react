import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { householdService } from '../actions/meMyHousehold/meMyHouseholdService';
import { addressSuggestionsService } from '../actions/meMyHousehold/addressSuggestionsService';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Storage from '../utils/storage';
import Enzyme from 'enzyme';
import {MeMyHouseholdForm} from '../components/meMyHouseholdForm/meMyHouseholdForm';
import {mockResponse} from './mockResponse/mockResponse';
import { Provider } from 'react-redux';
import * as actions from '../actions/meMyHousehold/meMyHouseholdActions';
import * as action from '../actions/meMyHousehold/addressSuggestionsActions';
import * as types from '../actions/actionTypes';
import meMyHouseholdReducer from '../reducers/meMyHousehold/meMyHouseholdReducer';
import addressSuggestionsReducer from '../reducers/meMyHousehold/addressSuggestionsReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import htmlToReact from 'html-to-react';
import { resolve } from 'dns';
import JSONSteps from '../containers/Wizard/jsonSteps';
import  Page, {NewWizard} from '../containers/wizard/index';
import WizardContextProvider, { WizardContext } from "../containers/wizard/contextProvider";
import { NavBar } from "../components";
import PageTemplate from "../containers/wizard/pageTemplate";
import {SectionHeader} from '../components/sectionHeader/sectionHeader'
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let meMyHouseholdPageData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const store = configureStore().store;

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const cstState = {
	showVideo: false,
	isFormCompleted: false,
	addressDataForRadio: {
		options: []
	},
	authToken: Storage.getItem('token'),
	consumerAccountId: Storage.getItem('consumerAccountId'),
	healthcoverageProgram: 'YES',
	snapProgram: 'YES',
	tanfProgram: 'YES',
	expeditedSnapProgram: 'NO',
	personName: '',
	currentHouseholdMembersPageIndex: 0,
	currentPageIndex: 0,
	meMyHouseholdFormData: {
		showSSNField: false,
		showReasonForNotProvideSSN: false,
		showNameOnApplicationMatchNameOnSocialSecurityCard: false,
		showTypeOfPersonHelpingYouCompleteTheApplication: false,
		showEligibleImmigrationStatus: false,
		showImmigrationDocumentationFields: false,
		showSponsorForYourImmigrationFields: false,
		showCountryYouWereBorn: false,
		showSnapESignatureDate: false,
		showMemberHouseholdGroupingNotFullTimeResident: false,
		memberHouseholdGroupingNotFullTimeResident: [],
		showMemberHouseholdGroupingHasParentalControl: false,
		showMemberHouseholdLivingOutsideHomeSection: false,
		showMemberHouseholdParentGuardianDetailsSection: false,
		showMemberHouseholdBlindDisabledMembers: false,
		showMemberHouseholdFosterCareDetailsSection: false,
		showMemberHouseholdRequireWaiverMembers: false,
		showMemberHouseholdPregnantSection: false,
		showMemberHouseholdAmericanIndianAlaskanNativeDetailsSection: false,
		typeOfAddress: '',
		showAddressSuggestionsModal: false,
		showApplicationDataSavedSuccessfulModal: false,
		showApplicationDataSavedFailureModal: false,
		showExpediteSnapDisclaimerModal: false,
		showExpediteSnapSuccessfulModal: false,
		showExpediteSnapFailureModal: false,
		personName: '',
		firstName: '',
		middleName: '',
		lastName: '',
		suffix: '',
		otherNames: [
			''
		],
		dateOfBirth: '',
		gender: '',
		prefWrittenLang: '',
		prefSpokenLang: '',
		race: '',
		ethinicity: '',
		mobileNumber: '',
		emailAddress: '',
		homePhoneNumber: '',
		modesOfContact: {
			mobileNo: false,
			email: false
		},
		snapAgreeTermsAndConditions: {
			agree: false
		}
		,
		dateApplicationCreated: '',
		homeless: '',
		homeAndMailingAddressesSame: '',
		disableHomeAddressFields: false,
		disableMailingAddressFields: false,
		mailingAddressLine1: '',
		homeAddressLine1: '',
		mailingAddressLine2: '',
		homeAddressLine2: '',
		mailingCity: '',
		homeCity: '',
		mailingState: '',
		homeState: '',
		mailingZipCode: '',
		homeZipCode: '',
		mailingCounty: '',
		homeCounty: '',
		memberHouseholdLivingOutside: [
			{
				memberHouseholdAddressLine1: '',
				memberHouseholdAddressLine2: '',
				memberHouseholdCity: '',
				memberHouseholdCurrentStateName: '',
				memberHouseholdZipCode: '',
				memberHouseholdCounty: '',
				memberHouseholdFullName: ''
			}
		],
		memberHouseholdParentGuardianDetails: [
			{
				memberHouseholdMinorDependentFullName: '',
				memberHouseholdParentGuardianFullName: '',
				memberHouseholdRetaltionshipType: '',
				memberHouseholdGender: ''
			}
		],
		memberHouseholdFosterCareDetails: [
			{
				memberHouseholdFosterCareGroupMember: '',
				memberHouseholdMemberStillInFosterCare: '',
				memberHouseholdFosterCareEnteredDate: '',
				memberHouseholdFosterCareLeftDate: '',
				memberHouseholdReceivingMedicaid: ''
			}
		],
		memberHouseholdPregnant: [
			{
				memberHouseholdPregnantMember: '',
				memberHouseholdPregnantDueDate: '',
				memberHouseholdPregnantBabiesExpected: ''
			}
		],
		memberHouseholdAmericanIndianAlaskanNativeDetails: [
			{
				memberHouseholdAmericanIndianAlaskanNativeMember: '',
				memberHouseholdAmericanIndianAlaskanNativeTribe: '',
				memberHouseholdAmericanIndianAlaskanNativeTribeNumber: ''
			}
		],
		memberHouseholdRelationshipDetails: [
			{
				memberHouseholdRelationshipMemberName: '',
				memberHouseholdRelationshipType: '',
				memberHouseholdRelationshipOtherMemberName: ''
			}
		],
		householdMembersWithSSN: [],
		householdMembersWithSSNArray: [],
		householdMembersData: [],
		householdMemberProgramInfo: [],
		householdMemberList: [],
		householdMemberListWithOwner: [],
		sizeOfHouseholdExcludingYou: '',
		maritalStatus: '',
		ssnStatus: '',
		ssn: '',
		nameOnApplicationMatchNameOnSocialSecurityCard: '',
		reasonForNotProvideSSN: '',
		nameOnSocialSecurityCard: '',
		unitedStatesCitizen: '',
		immigrationStatus: '',
		nonCitizenDocumentation: '',
		documentId: '',
		nameOnApplicationMatchNameOnImmigrationDocument: '',
		nameOnDocument: '',
		alienNumber: '',
		sponsorForYourImmigration: '',
		sponsorCompanyName: '',
		sponsorPhoneNumber: '',
		sponsorAddressLine1: '',
		sponsorAddressLine2: '',
		sponsorCity: '',
		sponsorState: '',
		sponsorZipCode: '',
		continuousResidentInUS: '',
		countryYouWereBorn: '',
		currentImmigrationStatusForAtleast5Years: '',
		honorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: '',
		cubanOrHaitianEntrant: '',
		victimOfHumanTrafficking: '',
		violenceAgainstWomenAct: '',
		householdHaveLessThen100DollersCash: '',
		householdMonthlyRentAndPaymentsMoreThenIncome: '',
		anyoneInHouseholdMigrantOrSeasonalFarmWorker: '',
		snapESignature: '',
		snapLocation: '',
		someoneElseCompletingApplicationOnYourBehalf: '',
		typeOfPersonHelpingYouCompleteTheApplication: '',
		haveAnAuthorizedRepresentative: '',
		assistantFirstName: '',
		assistantMiddleName: '',
		assistantLastName: '',
		assistantEmail: '',
		assistantPhoneNumber: '',
		agentFirstName: '',
		agentMiddleName: '',
		agentLastName: '',
		agentHomeAddressLine1: '',
		agentHomeAddressLine2: '',
		agentHomeCity: '',
		agentHomeState: '',
		agentHomeZipCode: '',
		agentHomeCounty: '',
		agentMobileNumber: '',
		agentEmailAddress: '',
		agentOrganizationName: '',
		agentLicenseNumber: '',
		authorizedRepresentativeType: '',
		authorizedRepresentativeAction: '',
		authorizedRepresentativeFirstName: '',
		authorizedRepresentativeMiddleName: '',
		authorizedRepresentativeLastName: '',
		authorizedRepresentativeSuffix: '',
		authorizedRepresentativeAddressLine1: '',
		authorizedRepresentativeAddressLine2: '',
		authorizedRepresentativeCity: '',
		authorizedRepresentativeState: '',
		authorizedRepresentativeZipCode: '',
		authorizedRepresentativeCounty: '',
		authorizedRepresentativeOrganizationName: '',
		authorizedRepresentativeEmail: '',
		authorizedRepresentativePhoneNumber: '',
		authorizedRepresentativeESignature: '',
		authorizedRepresentativeLocation: '',
		applicationCouncilorFirstName: '',
		applicationCouncilorMiddleName: '',
		applicationCouncilorLastName: '',
		applicationCouncilorAddressLine1: '',
		applicationCouncilorAddressLine2: '',
		applicationCouncilorCity: '',
		applicationCouncilorState: '',
		applicationCouncilorZipCode: '',
		applicationCouncilorCounty: '',
		applicationCouncilorPhoneNumber: '',
		applicationCouncilorEmailAddress: '',
		applicationCouncilorOrganizationName: '',
		applicationCouncilorCertificationNumber: '',
		showHouseholdMemberSSNField: false,
		showHouseholdMemberReasonForNotProvideSSN: false,
		showHouseholdMemberNameOnApplicationMatchNameOnSocialSecurityCard: false,
		showHouseholdMemberEligibleImmigrationStatus: false,
		showHouseholdMemberImmigrationDocumentationFields: false,
		showHouseholdMemberSponsorForYourImmigrationFields: false,
		showHouseholdMemberCountryYouWereBorn: false,
		householdMemberFirstName: '',
		householdMemberMiddleName: '',
		householdMemberLastName: '',
		householdMemberSuffix: '',
		householdMemberOtherNames: '',
		householdMemberDateOfBirth: '',
		householdMemberMaritalStatus: '',
		householdMemberGender: '',
		householdMemberLivingArrangements: '',
		householdMemberSSNDisclaimer: '',
		householdMemberSSNStatus: '',
		householdMemberSSN: '',
		householdMemberReasonForNotProvideSSN: '',
		householdMemberNameOnApplicationMatchNameOnSocialSecurityCard: '',
		householdMembernameOnSocialSecurityCard: '',
		householdMemberCitizenshipDisclaimer: '',
		householdMemberUnitedStatesCitizen: '',
		householdMemberRaceDisclaimer: '',
		householdMemberImmigrationStatus: '',
		householdMemberNonCitizenDocument: '',
		householdMemberDocumentType: '',
		householdMemberDocumentId: '',
		householdMemberNameOnApplicationMatchNameOnImmigrationDocument: '',
		householdMemberNameOnDocument: '',
		householdMemberDateOfEntry: '',
		householdMemberAlienNumber: '',
		householdMemberDateOfResidency: '',
		householdMemberSponsorForYourImmigration: '',
		householdMemberSponsorCompanyName: '',
		householdMemberSponsorPhoneNumber: '',
		householdMemberSponsorAddressLine1: '',
		householdMemberSponsorAddressLine2: '',
		householdMemberSponsorCity: '',
		householdMemberSponsorState: '',
		householdMemberSponsorZipCode: '',
		householdMemberSponsorCounty: '',
		householdMemberContinuousResidentInUS: '',
		householdMemberCountryYouWereBorn: '',
		householdMemberCurrentImmigrationStatusForAtleast5Years: '',
		householdMemberHonorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: '',
		householdMemberCubanOrHaitianEntrant: '',
		householdMemberVictimOfHumanTrafficking: '',
		householdMemberViolenceAgainstWomenAct: '',
		memberHouseholdStateOfCompletion: '',
		memberHouseholdHasParentalControl: '',
		memberHouseholdGroupingHasParentalControl: '',
		memberHouseholdLiveOutsideHome: '',
		memberHouseholdParentLivingOutside: '',
		memberHouseholdBlind: '',
		memberHouseholdFosterCare: '',
		memberHouseholdBlindDisabledMembers: [],
		memberHouseholdRequireWaiver: '',
		memberHouseholdRequireWaiverMembers: [],
		memberHouseholdRequireWaiverIsPregnant: '',
		memberHouseholdPrepareMealTogether: '',
		memberHouseholdSeperteSnapUnit: [],
		memberHouseholdAmericanIndianAlaskanNative: ''
	},
	householdMemberFields: {
		showHouseholdMemberSSNField: false,
		showHouseholdMemberReasonForNotProvideSSN: false,
		showHouseholdMemberNameOnApplicationMatchNameOnSocialSecurityCard: false,
		showHouseholdMemberEligibleImmigrationStatus: false,
		showHouseholdMemberImmigrationDocumentationFields: false,
		showHouseholdMemberSponsorForYourImmigrationFields: false,
		showHouseholdMemberCountryYouWereBorn: false,
		householdMemberFirstName: '',
		householdMemberMiddleName: '',
		householdMemberLastName: '',
		householdMemberSuffix: '',
		householdMemberOtherNames: [],
		householdMemberDateOfBirth: '',
		householdMemberMaritalStatus: '',
		householdMemberGender: '',
		householdMemberLivingArrangements: '',
		race: '',
		ethinicity: '',
		householdMemberSSNDisclaimer: '',
		householdMemberSSNStatus: '',
		householdMemberSSN: '',
		householdMemberReasonForNotProvideSSN: '',
		householdMemberNameOnApplicationMatchNameOnSocialSecurityCard: '',
		householdMembernameOnSocialSecurityCard: '',
		householdMemberCitizenshipDisclaimer: '',
		householdMemberUnitedStatesCitizen: '',
		householdMemberRaceDisclaimer: '',
		householdMemberImmigrationStatus: '',
		householdMemberNonCitizenDocument: '',
		householdMemberDocumentType: '',
		householdMemberDocumentId: '',
		householdMemberNameOnApplicationMatchNameOnImmigrationDocument: '',
		householdMemberNameOnDocument: '',
		householdMemberDateOfEntry: '',
		householdMemberAlienNumber: '',
		householdMemberDateOfResidency: '',
		householdMemberSponsorForYourImmigration: '',
		householdMemberSponsorCompanyName: '',
		householdMemberSponsorPhoneNumber: '',
		householdMemberSponsorAddressLine1: '',
		householdMemberSponsorAddressLine2: '',
		householdMemberSponsorCity: '',
		householdMemberSponsorState: '',
		householdMemberSponsorZipCode: '',
		householdMemberSponsorCounty: '',
		householdMemberContinuousResidentInUS: '',
		householdMemberCountryYouWereBorn: '',
		householdMemberCurrentImmigrationStatusForAtleast5Years: '',
		householdMemberHonorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: '',
		householdMemberCubanOrHaitianEntrant: '',
		householdMemberVictimOfHumanTrafficking: '',
		householdMemberViolenceAgainstWomenAct: ''
	},
	storage: Storage,
	trackingId: '',
	userSelectedAddress: 0,
	fieldErrors: null,
	isFormSubmited: false,
	isSubmitFormSubmited: false,
	isNavigated: false
};

const data = require("./__mocks__/householdMockData.json");
describe("<Page />", () => {
	let wrapper;
	const steps = JSONSteps.steps;
	console.log(steps);
	beforeEach(() => {
		wrapper = shallow(<Page></Page>);
	});
 
	it("should contain NewWizard", () => {
		expect(wrapper.contains(<NewWizard />));

	});
});

describe("<WizardContextProvider />", () => {
	let wrapper;
	const steps = JSONSteps.steps;
	const newWzrd = (<WizardContextProvider steps={steps.filter(x => x.ShouldBeRendered == true)}>
		<NewWizard />
	</WizardContextProvider>)
	const newWizard = shallow(<newWzrd/>);
	it("Should render without throwing an error", () => {
	  	expect(shallow(newWzrd)).not.toBeNull();
  	});
	  it('check props passed in', () => {
		expect(newWizard.find(WizardContext.Consumer)).Consumer;
		expect(newWizard.props).not.toBeNull();
		expect(newWizard.props.steps).not.toBeNull();
	  });

	  it('should contain NavBar and PageTemplate', () => {
		expect(newWizard.contains(<NavBar stepIndex={1} steps={steps} goToStep={2}></NavBar>));
		expect(newWizard.contains(<PageTemplate></PageTemplate>));
		expect(newWizard).toMatchSnapshot();
	  });

		 //wrapper.setProps({stepIndex: 0,steps : steps, goToStep: 0});
		//expect(screen.getByText(/Use Dark Theme/i)).toBeTruthy();
});

describe("<NavBar />", () => {
	let navBar;
	const steps = JSONSteps.steps;
	//console.log(steps);
	beforeEach(() => {
		navBar = shallow(<NavBar stepIndex={1} steps={['test']} goToStep={2}/>);
	});
	it('should have props',() => {
		expect(navBar.props.steps).not.toBeNull();
		expect(navBar.props.stepIndex).not.toBeNull();
		expect(navBar.props.goToStep).not.toBeNull();
	});
});

describe("<PageTemplate />", () => {
	let pageTemp;
	const steps = JSONSteps.steps;
	//console.log(steps);
	beforeEach(() => {
		pageTemp = shallow(<PageTemplate key={2}	
		initialValues={[]}	
		stepName="step1"	
		steps={steps}	
		documentsTypes={[]}	
		isShown={true}	
		onSubmit={()=>{}}	
		goToStep={3}	
		stepIndex={2}	
		saveasDraft={() => {}}	/>);
	});
	it('PageTemplate should have props',() => {
			expect(pageTemp.props.steps).not.toBeNull();
			expect(pageTemp.props.stepIndex).not.toBeNull();
			expect(pageTemp.props.goToStep).not.toBeNull();
	});
});

//meMyHouseholdForm component render testing
describe('meMyHouseholdForm component testing', () => {
	test('meMyHouseholdPageData should not be null', async () => {
		//meMyHouseholdPageData = await householdService(languageId,stateId);
		meMyHouseholdPageData = data;
		
		expect(meMyHouseholdPageData.statusCode).toBe(200);
		meMyHouseholdPageData = meMyHouseholdPageData.data;
	},60000);

	test('meMyHouseholdPageData should have config and content section',() =>{
		meMyHouseholdPageData = data;
		expect(meMyHouseholdPageData.config).not.toBeNull();
		expect(meMyHouseholdPageData.config).toBeDefined();
		expect(meMyHouseholdPageData.content).not.toBeNull();
		expect(meMyHouseholdPageData.content).toBeDefined();
	},60000);

	test('meMyhousehold config section should not be null',() =>{
		meMyHouseholdPageData = data;
		console.log("meMyHouseholdPageData",  meMyHouseholdPageData.content);
		expect(meMyHouseholdPageData.config.id).not.toBeNull();
		expect(meMyHouseholdPageData.config.id).toBeDefined();
		expect(meMyHouseholdPageData.config.align).not.toBeNull();
		expect(meMyHouseholdPageData.config.align).toBeDefined();
	},60000);
	test('meMyhousehold content section should not be null',() =>{
		meMyHouseholdPageData = data;
		expect(meMyHouseholdPageData.content.meMyhousehold.content).not.toBeNull();
		expect(meMyHouseholdPageData.content.meMyhousehold.content).toBeDefined();
	},60000);
});

describe('meMyhousehold content section testing', () => {
	test('meMyhousehold content section should have controls section', () => {
		const controls = meMyHouseholdPageData.content.meMyhousehold.content.controls;
		controls.map( function (control) {
			expect(control.config.theme).not.toBeNull();
			expect(control.config.theme).toBeDefined();
			expect(control.content.text).not.toBeNull();
			expect(control.content.text).toBeDefined();
			expect(control.className).not.toBeNull();
			expect(control.className).toBeDefined();
		});
	},60000);

	test('meMyhousehold content section should have pages section', () => {
		const pages = meMyHouseholdPageData.content.meMyhousehold.content.pages;
		pages.map( function (page) {
			expect(page.id).not.toBeNull();
			expect(page.id).toBeDefined();
			expect(page.instructions).not.toBeNull();
			expect(page.instructions).toBeDefined();
			expect(page.instructions.config.theme).not.toBeNull();
			expect(page.instructions.config.theme).toBeDefined();
			expect(page.instructions.config.align).not.toBeNull();
			expect(page.instructions.config.align).toBeDefined();
			expect(page.instructions.content.text).not.toBeNull();
			expect(page.instructions.content.text).toBeDefined();
			expect(page.sections).not.toBeNull();
			expect(page.sections).toBeDefined();
			const sections = page.sections;
			sections.map( function (section) {
				expect(section.config).not.toBeNull();
				expect(section.config).toBeDefined();
				expect(section.config.id).not.toBeNull();
				expect(section.config.theme).not.toBeNull();
				expect(section.config.align).not.toBeNull();
				expect(section.content).not.toBeNull();
				expect(section.content).toBeDefined();
				expect(section.content.headline.config.id).not.toBeNull();
				expect(section.content.headline.config.theme).not.toBeNull();
				expect(section.content.headline.config.align).not.toBeNull();
				expect(section.content.headline.content.text).not.toBeNull();
				expect(section.content.fields).not.toBeNull();
				const fields = section.content.fields;
				fields.map( function (field) {
					expect(field.fieldType).not.toBeNull();
					expect(field.placeHolder).not.toBeNull();
					expect(field.name).not.toBeNull();
				});
			});
			expect(page.banner).not.toBeNull();
			expect(page.banner).toBeDefined();
			expect(page.banner.url).not.toBeNull();
			
		});
	},60000);
/* this is commented because this is not part of JSON any more */
	/* test('meMyhousehold content section should have addressSuggestionsModal section', () => {
		const addressSuggestionsModal = meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal;
		expect(addressSuggestionsModal.id).not.toBeNull();
		expect(addressSuggestionsModal.id).toBeDefined();
		expect(addressSuggestionsModal.title).not.toBeNull();
		expect(addressSuggestionsModal.title).toBeDefined();
		expect(addressSuggestionsModal.primaryButton).not.toBeNull();
		expect(addressSuggestionsModal.primaryButton.href).toBeDefined();
		expect(addressSuggestionsModal.primaryButton.text).not.toBeNull();
		expect(addressSuggestionsModal.primaryButton.text).toBeDefined();
	},60000);
	test('addressSuggestionsModal section should have closeLink section', () => {
		const addressSuggestionsModal = meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal;
		expect(addressSuggestionsModal.closeLink.image_url).not.toBeNull();
		expect(addressSuggestionsModal.closeLink.image_url).toBeDefined();
		expect(addressSuggestionsModal.closeLink.url).not.toBeNull();
		expect(addressSuggestionsModal.closeLink.url).toBeDefined();
		expect(addressSuggestionsModal.closeLink.altText).not.toBeNull();
		expect(addressSuggestionsModal.closeLink.altText).toBeDefined();
	},60000); */

	// test('meMyhousehold content section should have applicationDataSavedSuccessfulModal section', () => {
	// 	const applicationDataSavedSuccessfulModal = meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal;
	// 	expect(applicationDataSavedSuccessfulModal.id).not.toBeNull();
	// 	expect(applicationDataSavedSuccessfulModal.id).toBeDefined();
	// 	expect(applicationDataSavedSuccessfulModal.title).not.toBeNull();
	// 	expect(applicationDataSavedSuccessfulModal.title).toBeDefined();
	// 	expect(applicationDataSavedSuccessfulModal.primaryButton).not.toBeNull();
	// 	expect(applicationDataSavedSuccessfulModal.primaryButton.href).toBeDefined();
	// 	expect(applicationDataSavedSuccessfulModal.primaryButton.text).not.toBeNull();
	// 	expect(applicationDataSavedSuccessfulModal.primaryButton.text).toBeDefined();
	// },60000);
	// test('applicationDataSavedSuccessfulModal section should have closeLink section', () => {
	// 	const applicationDataSavedSuccessfulModal = meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal;
	// 	expect(applicationDataSavedSuccessfulModal.closeLink.image_url).not.toBeNull();
	// 	expect(applicationDataSavedSuccessfulModal.closeLink.image_url).toBeDefined();
	// 	expect(applicationDataSavedSuccessfulModal.closeLink.url).not.toBeNull();
	// 	expect(applicationDataSavedSuccessfulModal.closeLink.url).toBeDefined();
	// 	expect(applicationDataSavedSuccessfulModal.closeLink.altText).not.toBeNull();
	// 	expect(applicationDataSavedSuccessfulModal.closeLink.altText).toBeDefined();
	// },60000);

	// test('meMyhousehold content section should have applicationDataSavedFailureModal section', () => {
	// 	const applicationDataSavedFailureModal = meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal;
	// 	expect(applicationDataSavedFailureModal.id).not.toBeNull();
	// 	expect(applicationDataSavedFailureModal.id).toBeDefined();
	// 	expect(applicationDataSavedFailureModal.title).not.toBeNull();
	// 	expect(applicationDataSavedFailureModal.title).toBeDefined();
	// 	expect(applicationDataSavedFailureModal.primaryButton).not.toBeNull();
	// 	expect(applicationDataSavedFailureModal.primaryButton.href).toBeDefined();
	// 	expect(applicationDataSavedFailureModal.primaryButton.text).not.toBeNull();
	// 	expect(applicationDataSavedFailureModal.primaryButton.text).toBeDefined();
	// },60000);
	// test('applicationDataSavedFailureModal section should have closeLink section', () => {
	// 	const applicationDataSavedFailureModal = meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal;
	// 	expect(applicationDataSavedFailureModal.closeLink.image_url).not.toBeNull();
	// 	expect(applicationDataSavedFailureModal.closeLink.image_url).toBeDefined();
	// 	expect(applicationDataSavedFailureModal.closeLink.url).not.toBeNull();
	// 	expect(applicationDataSavedFailureModal.closeLink.url).toBeDefined();
	// 	expect(applicationDataSavedFailureModal.closeLink.altText).not.toBeNull();
	// 	expect(applicationDataSavedFailureModal.closeLink.altText).toBeDefined();
	// },60000);

	// test('meMyhousehold content section should have expediteSnapSuccessfulModal section', () => {
	// 	const expediteSnapSuccessfulModal = meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal;
	// 	expect(expediteSnapSuccessfulModal.id).not.toBeNull();
	// 	expect(expediteSnapSuccessfulModal.id).toBeDefined();
	// 	expect(expediteSnapSuccessfulModal.title).not.toBeNull();
	// 	expect(expediteSnapSuccessfulModal.title).toBeDefined();
	// 	expect(expediteSnapSuccessfulModal.primaryButton).not.toBeNull();
	// 	expect(expediteSnapSuccessfulModal.primaryButton.href).toBeDefined();
	// 	expect(expediteSnapSuccessfulModal.primaryButton.text).not.toBeNull();
	// 	expect(expediteSnapSuccessfulModal.primaryButton.text).toBeDefined();
	// },60000);
	// test('expediteSnapSuccessfulModal section should have closeLink section', () => {
	// 	const expediteSnapSuccessfulModal = meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal;
	// 	expect(expediteSnapSuccessfulModal.closeLink.image_url).not.toBeNull();
	// 	expect(expediteSnapSuccessfulModal.closeLink.image_url).toBeDefined();
	// 	expect(expediteSnapSuccessfulModal.closeLink.url).not.toBeNull();
	// 	expect(expediteSnapSuccessfulModal.closeLink.url).toBeDefined();
	// 	expect(expediteSnapSuccessfulModal.closeLink.altText).not.toBeNull();
	// 	expect(expediteSnapSuccessfulModal.closeLink.altText).toBeDefined();
	// },60000);

	// test('meMyhousehold content section should have expediteSnapFailureModal section', () => {
	// 	const expediteSnapFailureModal = meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal;
	// 	expect(expediteSnapFailureModal.id).not.toBeNull();
	// 	expect(expediteSnapFailureModal.id).toBeDefined();
	// 	expect(expediteSnapFailureModal.title).not.toBeNull();
	// 	expect(expediteSnapFailureModal.title).toBeDefined();
	// },60000);
	
/* 	test('expediteSnapFailureModal section should have closeLink section', () => {
		const expediteSnapFailureModal = meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal;
		expect(expediteSnapFailureModal.closeLink.image_url).not.toBeNull();
		expect(expediteSnapFailureModal.closeLink.image_url).toBeDefined();
		expect(expediteSnapFailureModal.closeLink.url).not.toBeNull();
		expect(expediteSnapFailureModal.closeLink.url).toBeDefined();
		expect(expediteSnapFailureModal.closeLink.altText).not.toBeNull();
		expect(expediteSnapFailureModal.closeLink.altText).toBeDefined();
	},60000);

	test('meMyhousehold content section should have expediteSnapDisclaimerModal section', () => {
		const expediteSnapDisclaimerModal = meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal;
		expect(expediteSnapDisclaimerModal.id).not.toBeNull();
		expect(expediteSnapDisclaimerModal.id).toBeDefined();
		expect(expediteSnapDisclaimerModal.title).not.toBeNull();
		expect(expediteSnapDisclaimerModal.title).toBeDefined();
	},60000);
	test('expediteSnapDisclaimerModal section should have closeLink section', () => {
		const expediteSnapDisclaimerModal = meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal;
		expect(expediteSnapDisclaimerModal.closeLink.image_url).not.toBeNull();
		expect(expediteSnapDisclaimerModal.closeLink.image_url).toBeDefined();
		expect(expediteSnapDisclaimerModal.closeLink.url).not.toBeNull();
		expect(expediteSnapDisclaimerModal.closeLink.url).toBeDefined();
		expect(expediteSnapDisclaimerModal.closeLink.altText).not.toBeNull();
		expect(expediteSnapDisclaimerModal.closeLink.altText).toBeDefined(); 
	},60000);*/


	test('dasboardMainPanel should have config and content section', () =>{
		const dashboardMainPanel = meMyHouseholdPageData.content.dashboardMainPanel;
		expect(dashboardMainPanel.config).not.toBeNull();
		expect(dashboardMainPanel.config).toBeDefined();
		expect(dashboardMainPanel.config.id).not.toBeNull();
		expect(dashboardMainPanel.config.id).toBeDefined();
		expect(dashboardMainPanel.config.theme).not.toBeNull();
		expect(dashboardMainPanel.config.theme).toBeDefined();
		expect(dashboardMainPanel.content).not.toBeNull();
		expect(dashboardMainPanel.content).toBeDefined();
	},60000);
	test('dasboardMainPanel content headerLink section testing', () => {
		const headerLinks = meMyHouseholdPageData.content.dashboardMainPanel.content.headerLinks;
		headerLinks.map( function (headerLink) {
			expect(headerLink.id).not.toBeNull();
			expect(headerLink.id).toBeDefined();
			expect(headerLink.text).not.toBeNull();
			expect(headerLink.text).toBeDefined();
			expect(headerLink.href).not.toBeNull();
			expect(headerLink.href).toBeDefined();
			expect(headerLink.iconDetails.url).not.toBeNull();
			expect(headerLink.iconDetails.url).toBeDefined();
			expect(headerLink.iconDetails.altText).not.toBeNull();
			expect(headerLink.iconDetails.altText).toBeDefined();
		});
	},60000);

	test('dashboardMainPanel content sideBar section testing', () => {
		const sideBar = meMyHouseholdPageData.content.dashboardMainPanel.content.sidebar;
		expect(sideBar.headline.primaryText).not.toBeNull();
		expect(sideBar.headline.primaryText).toBeDefined();
		expect(sideBar.headline.secondaryText).not.toBeNull();
		expect(sideBar.headline.secondaryText).toBeDefined();
	},60000);

	test('sideBar navigationDetails section testing', () => {
		const navigationDetails = meMyHouseholdPageData.content.dashboardMainPanel.content.sidebar.navigationDetails;
		navigationDetails.map( function (navigationDetail) {
			expect(navigationDetail.id).not.toBeNull();
			expect(navigationDetail.id).toBeDefined();
			expect(navigationDetail.label).not.toBeNull();
			expect(navigationDetail.label).toBeDefined();
		});
	},60000);
});

describe('meMyHousehold should render properly', () => {
	test('meMyHousehold should render properly testing',() => {
		const htmlToReactParser = new htmlToReact.Parser();
		render(
			<Provider store={store}>
				<Router>
					<MeMyHouseholdForm
						handleBlurInputValues={() => {}}
						handleChangeOtherNames={() => {}}
						handleChangeDates={() => {}}
						handleBlurDates={() => {}}
						handleBlurMultiSelectValues={() => {}}
						handleChangeMultiSelectValues={() => {}}
						handleBlurModesOfContact={() => {}}
						handleChangeModesOfContact={() => {}}
						expeditedSnapProgram=''
						expediteSnapSuccessfulModal={meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal}
						expediteSnapFailureModal={meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal}
						expediteSnapDisclaimerModal={meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal}
						showExpediteSnapDisclaimerModal={false}
						showExpediteSnapSuccessfulModal={false}
						showExpediteSnapFailureModal={false}
						closeAllModals={() => {}}
						getLabelField= {() => {}}
						expediteSnapDisclaimerModalClick={() => {}}
						onClickExpeditedSnapSubmitButton={() => {}}
						expediteSnapSuccessfulModalOkButtonClick={() => {}}
						config={meMyHouseholdPageData.content.meMyhousehold.config}
						content={meMyHouseholdPageData.content.meMyhousehold.content}
						page={meMyHouseholdPageData.content.meMyhousehold.content.pages[0]}
						controls={meMyHouseholdPageData.content.meMyhousehold.content.controls}
						addressSuggestionsModal={meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal}
						applicationDataSavedSuccessfulModal={meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal}
						applicationDataSavedFailureModal={meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal}
						onModalButtonClick={() => {}}
						validateOnNextButtonClick={() => {}}
						handleSelectedAddress={() => {}}

						onChange={() => {}}
						handleChangeInputValues={() => {}}
						handleChangeOtherNames={() => {}}
						handleChangeDates={() => {}}
						handleChangeModesOfContact={() => {}}
						handleChangeMultiSelectValues={() => {}}
						addMoreInputFields={() => {}}
						removeThisInputField={() => {}}
						onClickSaveAsDraftButton={() => {}}
						onClickSubmit={() => {}}
						onClickBackButton={() => {}}
						onClickNextButton={() => {}}
						fetchAddressSuggestions={() => {}}
						htmlToReactParser={htmlToReactParser}
						disableAddressFields={() => {}}
						onAddMoreSection={() => {}}
						onRemoveMoreSection={() => {}}
						handleChangeTableCheckbox={() => {}}
						lastSavedDate=''
						{...cstState}
					/>
				</Router>
			</Provider>
		);
	});
	test('meMyHouseholdForm should have all required props', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const component = shallow(
			//handleBlurInputValues={this.handleBlurInputValues} handleChangeOtherNames={this.handleChangeOtherNames} handleChangeDates={this.handleChangeDates} handleBlurDates={this.handleBlurDates} handleChangeModesOfContact={this.handleChangeModesOfContact} handleBlurModesOfContact={this.handleBlurModesOfContact} handleChangeMultiSelectValues={this.handleChangeMultiSelectValues} handleBlurMultiSelectValues={this.handleBlurMultiSelectValues}
			<Router>
				<MeMyHouseholdForm
					handleBlurInputValues={() => {}}
					handleChangeOtherNames={() => {}}
					handleChangeDates={() => {}}
					handleBlurDates={() => {}}
					handleBlurMultiSelectValues={() => {}}
					handleChangeMultiSelectValues={() => {}}
					handleBlurModesOfContact={() => {}}
					handleChangeModesOfContact={() => {}}
					expeditedSnapProgram=''
					expediteSnapSuccessfulModal={meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal}
					expediteSnapFailureModal={meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal}
					expediteSnapDisclaimerModal={meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal}
					showExpediteSnapDisclaimerModal={false}
					showExpediteSnapSuccessfulModal={false}
					showExpediteSnapFailureModal={false}
					closeAllModals={() => {}}
					getLabelField={() => { }}
					expediteSnapDisclaimerModalClick={() => {}}
					onClickExpeditedSnapSubmitButton={() => {}}
					expediteSnapSuccessfulModalOkButtonClick={() => {}}
					config={meMyHouseholdPageData.content.meMyhousehold.config}
					content={meMyHouseholdPageData.content.meMyhousehold.content}
					page={meMyHouseholdPageData.content.meMyhousehold.content.pages[0]}
					controls={meMyHouseholdPageData.content.meMyhousehold.content.controls}
					addressSuggestionsModal={meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal}
					applicationDataSavedSuccessfulModal={meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal}
					applicationDataSavedFailureModal={meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal}
					onModalButtonClick={() => {}}
					validateOnNextButtonClick={() => {}}
					handleSelectedAddress={() => {}}
					onChange={() => {}}
					handleChangeInputValues={() => {}}
					handleChangeOtherNames={() => {}}
					handleChangeDates={() => {}}
					handleChangeModesOfContact={() => {}}
					handleChangeMultiSelectValues={() => {}}
					addMoreInputFields={() => {}}
					removeThisInputField={() => {}}
					onClickSaveAsDraftButton={() => {}}
					onClickSubmit={() => {}}
					onClickBackButton={() => {}}
					onClickNextButton={() => {}}
					fetchAddressSuggestions={() => {}}
					htmlToReactParser={htmlToReactParser}
					disableAddressFields={() => {}}
					onAddMoreSection={() => {}}
					onRemoveMoreSection={() => {}}
					handleChangeTableCheckbox={() => {}}
					lastSavedDate=''
					{...cstState}
				/>
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	},60000);


	test('meMyHouseholdForm selection header should have all required props', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const pages = {meMyHouseholdPageData:{content:{meMyhousehold:{content:{pages:[{section:{content:{headline:"test"}}}]}}}}};
		console.log("pages.section.content.headline",  pages);
		const component = shallow(
		
			<Router>
				<SectionHeader {...pages} htmlToReactParser={()=>{}} />
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	},60000);

	test('should create instance meMyHouseholdForm component page one', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const meMyHouseholdFormInstance = new MeMyHouseholdForm(
			{
				handleBlurInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleBlurDates: () => {},
				handleBlurMultiSelectValues: () => {},
				handleChangeMultiSelectValues: () => {},
				handleBlurModesOfContact: () => {},
				handleChangeModesOfContact: () => {},
				expeditedSnapProgram:'',
				expediteSnapSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal,
				expediteSnapFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal,
				expediteSnapDisclaimerModal:meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal,
				showExpediteSnapDisclaimerModal: false,
				showExpediteSnapSuccessfulModal: false,
				showExpediteSnapFailureModal: false,
				closeAllModals: () => {},
				getLabelField: () => {},
				expediteSnapDisclaimerModalClick: () => {},
				onClickExpeditedSnapSubmitButton: () => {},
				expediteSnapSuccessfulModalOkButtonClick: () => {},
				config: meMyHouseholdPageData.content.meMyhousehold.config,
				content: meMyHouseholdPageData.content.meMyhousehold.content,
				page: meMyHouseholdPageData.content.meMyhousehold.content.pages[0],
				controls: meMyHouseholdPageData.content.meMyhousehold.content.controls,
				addressSuggestionsModal: meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal,
				applicationDataSavedSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal,
				applicationDataSavedFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal,
				onModalButtonClick: () => {},
				validateOnNextButtonClick: () => {},
				handleSelectedAddress: () => {},
				handleChangeInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleChangeModesOfContact: () => {},
				handleChangeMultiSelectValues: () => {},
				addMoreInputFields: () => {},
				removeThisInputField: () => {},
				onClickSaveAsDraftButton: () => {},
				onClickSubmit: () => {},
				onClickBackButton: () => {},
				onClickNextButton: () => {},
				fetchAddressSuggestions: () => {},
				htmlToReactParser: htmlToReactParser,
				disableAddressFields: () => {},
				onAddMoreSection: () => {},
				onRemoveMoreSection: () => {},
				handleChangeTableCheckbox: () => {},
				lastSavedDate: '',
				...cstState}
		);
		//console.log('meMyHouseholdFormInstance.props.children.props.children[3].props= ',meMyHouseholdFormInstance.props.children.props.children[3].props);
		//onHide is called for children 3
		const closeAllModals = () => {};
		const currentHouseholdMembersPageIndex = 0;

		//onHide is called for children 4

		expect(meMyHouseholdFormInstance.props.children.props.children[4].props.onHide).toBeInstanceOf(Function);

		const onHideMock4 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[4].props.onHide(closeAllModals));

		onHideMock4();

		expect(onHideMock4).toHaveBeenCalled();

		//onModalButtonClick is called for children 4

		expect(meMyHouseholdFormInstance.props.children.props.children[4].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock4 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[4].props.onModalButtonClick(currentHouseholdMembersPageIndex));

		onModalButtonClickMock4();

		expect(onModalButtonClickMock4).toHaveBeenCalled();


		//onHide is called for children 5

		expect(meMyHouseholdFormInstance.props.children.props.children[5].props.onHide).toBeInstanceOf(Function);

		const onHideMock5 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[5].props.onHide(closeAllModals));

		onHideMock5();

		expect(onHideMock5).toHaveBeenCalled();

		//onModalButtonClick is called for children 5

		expect(meMyHouseholdFormInstance.props.children.props.children[5].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock5 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[5].props.onModalButtonClick(currentHouseholdMembersPageIndex));

		onModalButtonClickMock5();

		expect(onModalButtonClickMock5).toHaveBeenCalled();


		//onHide is called for children 6

		expect(meMyHouseholdFormInstance.props.children.props.children[6].props.onHide).toBeInstanceOf(Function);

		const onHideMock6 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[6].props.onHide(closeAllModals));

		onHideMock6();

		expect(onHideMock6).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance.props.children.props.children[6].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock6 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[6].props.onModalButtonClick(currentHouseholdMembersPageIndex));

		onModalButtonClickMock6();

		expect(onModalButtonClickMock6).toHaveBeenCalled();

		//onHide is called for children 7

		expect(meMyHouseholdFormInstance.props.children.props.children[7].props.onHide).toBeInstanceOf(Function);

		const onHideMock7 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[7].props.onHide(closeAllModals));

		onHideMock7();

		expect(onHideMock7).toHaveBeenCalled();

		//onModalButtonClick is called for children 7

		expect(meMyHouseholdFormInstance.props.children.props.children[7].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock7 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[7].props.onModalButtonClick(currentHouseholdMembersPageIndex));

		onModalButtonClickMock7();

		expect(onModalButtonClickMock7).toHaveBeenCalled();

		//onHide is called for children 8

		expect(meMyHouseholdFormInstance.props.children.props.children[8].props.onHide).toBeInstanceOf(Function);

		const onHideMock8 = jest.fn(() => meMyHouseholdFormInstance.props.children.props.children[8].props.onHide(closeAllModals));

		onHideMock8();

		expect(onHideMock8).toHaveBeenCalled();

	},60000);

	const cstState_two = {
		showVideo: false,
		isFormCompleted: false,
		addressDataForRadio: {
			options: []
		},
		authToken: Storage.getItem('token'),
		consumerAccountId: Storage.getItem('consumerAccountId'),
		healthcoverageProgram: 'YES',
		snapProgram: 'YES',
		tanfProgram: 'YES',
		expeditedSnapProgram: 'NO',
		personName: '',
		currentHouseholdMembersPageIndex: 2,
		currentPageIndex: 0,
		meMyHouseholdFormData: {
			showSSNField: false,
			showReasonForNotProvideSSN: false,
			showNameOnApplicationMatchNameOnSocialSecurityCard: false,
			showTypeOfPersonHelpingYouCompleteTheApplication: false,
			showEligibleImmigrationStatus: false,
			showImmigrationDocumentationFields: false,
			showSponsorForYourImmigrationFields: false,
			showCountryYouWereBorn: false,
			showSnapESignatureDate: false,
			showMemberHouseholdGroupingNotFullTimeResident: false,
			memberHouseholdGroupingNotFullTimeResident: [],
			showMemberHouseholdGroupingHasParentalControl: false,
			showMemberHouseholdLivingOutsideHomeSection: false,
			showMemberHouseholdParentGuardianDetailsSection: false,
			showMemberHouseholdBlindDisabledMembers: false,
			showMemberHouseholdFosterCareDetailsSection: false,
			showMemberHouseholdRequireWaiverMembers: false,
			showMemberHouseholdPregnantSection: false,
			showMemberHouseholdAmericanIndianAlaskanNativeDetailsSection: false,
			typeOfAddress: '',
			showAddressSuggestionsModal: false,
			showApplicationDataSavedSuccessfulModal: false,
			showApplicationDataSavedFailureModal: false,
			showExpediteSnapDisclaimerModal: false,
			showExpediteSnapSuccessfulModal: false,
			showExpediteSnapFailureModal: false,
			personName: '',
			firstName: '',
			middleName: '',
			lastName: '',
			suffix: '',
			otherNames: [
				''
			],
			dateOfBirth: '',
			gender: '',
			prefWrittenLang: '',
			prefSpokenLang: '',
			race: '',
			ethinicity: '',
			mobileNumber: '',
			emailAddress: '',
			homePhoneNumber: '',
			modesOfContact: {
				mobileNo: false,
				email: false
			},
			snapAgreeTermsAndConditions: {
				agree: false
			}
			,
			dateApplicationCreated: '',
			homeless: '',
			homeAndMailingAddressesSame: '',
			disableHomeAddressFields: false,
			disableMailingAddressFields: false,
			mailingAddressLine1: '',
			homeAddressLine1: '',
			mailingAddressLine2: '',
			homeAddressLine2: '',
			mailingCity: '',
			homeCity: '',
			mailingState: '',
			homeState: '',
			mailingZipCode: '',
			homeZipCode: '',
			mailingCounty: '',
			homeCounty: '',
			memberHouseholdLivingOutside: [
				{
					memberHouseholdAddressLine1: '',
					memberHouseholdAddressLine2: '',
					memberHouseholdCity: '',
					memberHouseholdCurrentStateName: '',
					memberHouseholdZipCode: '',
					memberHouseholdCounty: '',
					memberHouseholdFullName: ''
				}
			],
			memberHouseholdParentGuardianDetails: [
				{
					memberHouseholdMinorDependentFullName: '',
					memberHouseholdParentGuardianFullName: '',
					memberHouseholdRetaltionshipType: '',
					memberHouseholdGender: ''
				}
			],
			memberHouseholdFosterCareDetails: [
				{
					memberHouseholdFosterCareGroupMember: '',
					memberHouseholdMemberStillInFosterCare: '',
					memberHouseholdFosterCareEnteredDate: '',
					memberHouseholdFosterCareLeftDate: '',
					memberHouseholdReceivingMedicaid: ''
				}
			],
			memberHouseholdPregnant: [
				{
					memberHouseholdPregnantMember: '',
					memberHouseholdPregnantDueDate: '',
					memberHouseholdPregnantBabiesExpected: ''
				}
			],
			memberHouseholdAmericanIndianAlaskanNativeDetails: [
				{
					memberHouseholdAmericanIndianAlaskanNativeMember: '',
					memberHouseholdAmericanIndianAlaskanNativeTribe: '',
					memberHouseholdAmericanIndianAlaskanNativeTribeNumber: ''
				}
			],
			memberHouseholdRelationshipDetails: [
				{
					memberHouseholdRelationshipMemberName: '',
					memberHouseholdRelationshipType: '',
					memberHouseholdRelationshipOtherMemberName: ''
				}
			],
			householdMembersWithSSN: [],
			householdMembersWithSSNArray: [],
			householdMembersData: [],
			householdMemberProgramInfo: [],
			householdMemberList: [],
			householdMemberListWithOwner: [],
			sizeOfHouseholdExcludingYou: '',
			maritalStatus: '',
			ssnStatus: '',
			ssn: '',
			nameOnApplicationMatchNameOnSocialSecurityCard: '',
			reasonForNotProvideSSN: '',
			nameOnSocialSecurityCard: '',
			unitedStatesCitizen: '',
			immigrationStatus: '',
			nonCitizenDocumentation: '',
			documentId: '',
			nameOnApplicationMatchNameOnImmigrationDocument: '',
			nameOnDocument: '',
			alienNumber: '',
			sponsorForYourImmigration: '',
			sponsorCompanyName: '',
			sponsorPhoneNumber: '',
			sponsorAddressLine1: '',
			sponsorAddressLine2: '',
			sponsorCity: '',
			sponsorState: '',
			sponsorZipCode: '',
			continuousResidentInUS: '',
			countryYouWereBorn: '',
			currentImmigrationStatusForAtleast5Years: '',
			honorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: '',
			cubanOrHaitianEntrant: '',
			victimOfHumanTrafficking: '',
			violenceAgainstWomenAct: '',
			householdHaveLessThen100DollersCash: '',
			householdMonthlyRentAndPaymentsMoreThenIncome: '',
			anyoneInHouseholdMigrantOrSeasonalFarmWorker: '',
			snapESignature: '',
			snapLocation: '',
			someoneElseCompletingApplicationOnYourBehalf: '',
			typeOfPersonHelpingYouCompleteTheApplication: '',
			haveAnAuthorizedRepresentative: '',
			assistantFirstName: '',
			assistantMiddleName: '',
			assistantLastName: '',
			assistantEmail: '',
			assistantPhoneNumber: '',
			agentFirstName: '',
			agentMiddleName: '',
			agentLastName: '',
			agentHomeAddressLine1: '',
			agentHomeAddressLine2: '',
			agentHomeCity: '',
			agentHomeState: '',
			agentHomeZipCode: '',
			agentHomeCounty: '',
			agentMobileNumber: '',
			agentEmailAddress: '',
			agentOrganizationName: '',
			agentLicenseNumber: '',
			authorizedRepresentativeType: '',
			authorizedRepresentativeAction: '',
			authorizedRepresentativeFirstName: '',
			authorizedRepresentativeMiddleName: '',
			authorizedRepresentativeLastName: '',
			authorizedRepresentativeSuffix: '',
			authorizedRepresentativeAddressLine1: '',
			authorizedRepresentativeAddressLine2: '',
			authorizedRepresentativeCity: '',
			authorizedRepresentativeState: '',
			authorizedRepresentativeZipCode: '',
			authorizedRepresentativeCounty: '',
			authorizedRepresentativeOrganizationName: '',
			authorizedRepresentativeEmail: '',
			authorizedRepresentativePhoneNumber: '',
			authorizedRepresentativeESignature: '',
			authorizedRepresentativeLocation: '',
			applicationCouncilorFirstName: '',
			applicationCouncilorMiddleName: '',
			applicationCouncilorLastName: '',
			applicationCouncilorAddressLine1: '',
			applicationCouncilorAddressLine2: '',
			applicationCouncilorCity: '',
			applicationCouncilorState: '',
			applicationCouncilorZipCode: '',
			applicationCouncilorCounty: '',
			applicationCouncilorPhoneNumber: '',
			applicationCouncilorEmailAddress: '',
			applicationCouncilorOrganizationName: '',
			applicationCouncilorCertificationNumber: '',
			showHouseholdMemberSSNField: false,
			showHouseholdMemberReasonForNotProvideSSN: false,
			showHouseholdMemberNameOnApplicationMatchNameOnSocialSecurityCard: false,
			showHouseholdMemberEligibleImmigrationStatus: false,
			showHouseholdMemberImmigrationDocumentationFields: false,
			showHouseholdMemberSponsorForYourImmigrationFields: false,
			showHouseholdMemberCountryYouWereBorn: false,
			householdMemberFirstName: '',
			householdMemberMiddleName: '',
			householdMemberLastName: '',
			householdMemberSuffix: '',
			householdMemberOtherNames: '',
			householdMemberDateOfBirth: '',
			householdMemberMaritalStatus: '',
			householdMemberGender: '',
			householdMemberLivingArrangements: '',
			householdMemberSSNDisclaimer: '',
			householdMemberSSNStatus: '',
			householdMemberSSN: '',
			householdMemberReasonForNotProvideSSN: '',
			householdMemberNameOnApplicationMatchNameOnSocialSecurityCard: '',
			householdMembernameOnSocialSecurityCard: '',
			householdMemberCitizenshipDisclaimer: '',
			householdMemberUnitedStatesCitizen: '',
			householdMemberRaceDisclaimer: '',
			householdMemberImmigrationStatus: '',
			householdMemberNonCitizenDocument: '',
			householdMemberDocumentType: '',
			householdMemberDocumentId: '',
			householdMemberNameOnApplicationMatchNameOnImmigrationDocument: '',
			householdMemberNameOnDocument: '',
			householdMemberDateOfEntry: '',
			householdMemberAlienNumber: '',
			householdMemberDateOfResidency: '',
			householdMemberSponsorForYourImmigration: '',
			householdMemberSponsorCompanyName: '',
			householdMemberSponsorPhoneNumber: '',
			householdMemberSponsorAddressLine1: '',
			householdMemberSponsorAddressLine2: '',
			householdMemberSponsorCity: '',
			householdMemberSponsorState: '',
			householdMemberSponsorZipCode: '',
			householdMemberSponsorCounty: '',
			householdMemberContinuousResidentInUS: '',
			householdMemberCountryYouWereBorn: '',
			householdMemberCurrentImmigrationStatusForAtleast5Years: '',
			householdMemberHonorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: '',
			householdMemberCubanOrHaitianEntrant: '',
			householdMemberVictimOfHumanTrafficking: '',
			householdMemberViolenceAgainstWomenAct: '',
			memberHouseholdStateOfCompletion: '',
			memberHouseholdHasParentalControl: '',
			memberHouseholdGroupingHasParentalControl: '',
			memberHouseholdLiveOutsideHome: '',
			memberHouseholdParentLivingOutside: '',
			memberHouseholdBlind: '',
			memberHouseholdFosterCare: '',
			memberHouseholdBlindDisabledMembers: [],
			memberHouseholdRequireWaiver: '',
			memberHouseholdRequireWaiverMembers: [],
			memberHouseholdRequireWaiverIsPregnant: '',
			memberHouseholdPrepareMealTogether: '',
			memberHouseholdSeperteSnapUnit: [],
			memberHouseholdAmericanIndianAlaskanNative: ''
		},
		householdMemberFields: {
			showHouseholdMemberSSNField: false,
			showHouseholdMemberReasonForNotProvideSSN: false,
			showHouseholdMemberNameOnApplicationMatchNameOnSocialSecurityCard: false,
			showHouseholdMemberEligibleImmigrationStatus: false,
			showHouseholdMemberImmigrationDocumentationFields: false,
			showHouseholdMemberSponsorForYourImmigrationFields: false,
			showHouseholdMemberCountryYouWereBorn: false,
			householdMemberFirstName: '',
			householdMemberMiddleName: '',
			householdMemberLastName: '',
			householdMemberSuffix: '',
			householdMemberOtherNames: [],
			householdMemberDateOfBirth: '',
			householdMemberMaritalStatus: '',
			householdMemberGender: '',
			householdMemberLivingArrangements: '',
			race: '',
			ethinicity: '',
			householdMemberSSNDisclaimer: '',
			householdMemberSSNStatus: '',
			householdMemberSSN: '',
			householdMemberReasonForNotProvideSSN: '',
			householdMemberNameOnApplicationMatchNameOnSocialSecurityCard: '',
			householdMembernameOnSocialSecurityCard: '',
			householdMemberCitizenshipDisclaimer: '',
			householdMemberUnitedStatesCitizen: '',
			householdMemberRaceDisclaimer: '',
			householdMemberImmigrationStatus: '',
			householdMemberNonCitizenDocument: '',
			householdMemberDocumentType: '',
			householdMemberDocumentId: '',
			householdMemberNameOnApplicationMatchNameOnImmigrationDocument: '',
			householdMemberNameOnDocument: '',
			householdMemberDateOfEntry: '',
			householdMemberAlienNumber: '',
			householdMemberDateOfResidency: '',
			householdMemberSponsorForYourImmigration: '',
			householdMemberSponsorCompanyName: '',
			householdMemberSponsorPhoneNumber: '',
			householdMemberSponsorAddressLine1: '',
			householdMemberSponsorAddressLine2: '',
			householdMemberSponsorCity: '',
			householdMemberSponsorState: '',
			householdMemberSponsorZipCode: '',
			householdMemberSponsorCounty: '',
			householdMemberContinuousResidentInUS: '',
			householdMemberCountryYouWereBorn: '',
			householdMemberCurrentImmigrationStatusForAtleast5Years: '',
			householdMemberHonorablyDischargedVeteranOrActiveDutyMemberOfTheMilitary: '',
			householdMemberCubanOrHaitianEntrant: '',
			householdMemberVictimOfHumanTrafficking: '',
			householdMemberViolenceAgainstWomenAct: ''
		},
		storage: Storage,
		trackingId: '',
		userSelectedAddress: 0,
		fieldErrors: null,
		isFormSubmited: false,
		isSubmitFormSubmited: false,
		isNavigated: false
	};
	test('should create instance meMyHouseholdForm component page two', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const meMyHouseholdFormInstance_two = new MeMyHouseholdForm(
			{
				handleBlurInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleBlurDates: () => {},
				handleBlurMultiSelectValues: () => {},
				handleChangeMultiSelectValues: () => {},
				handleBlurModesOfContact: () => {},
				handleChangeModesOfContact: () => {},
				expeditedSnapProgram:'',
				expediteSnapSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal,
				expediteSnapFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal,
				expediteSnapDisclaimerModal:meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal,
				showExpediteSnapDisclaimerModal: false,
				showExpediteSnapSuccessfulModal: false,
				showExpediteSnapFailureModal: false,
				closeAllModals: () => {},
				getLabelField: () => {},
				expediteSnapDisclaimerModalClick: () => {},
				onClickExpeditedSnapSubmitButton: () => {},
				expediteSnapSuccessfulModalOkButtonClick: () => {},
				config: meMyHouseholdPageData.content.meMyhousehold.config,
				content: meMyHouseholdPageData.content.meMyhousehold.content,
				page: meMyHouseholdPageData.content.meMyhousehold.content.pages[2],
				controls: meMyHouseholdPageData.content.meMyhousehold.content.controls,
				addressSuggestionsModal: meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal,
				applicationDataSavedSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal,
				applicationDataSavedFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal,
				onModalButtonClick: () => {},
				validateOnNextButtonClick: () => {},
				handleSelectedAddress: () => {},
				handleChangeInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleChangeModesOfContact: () => {},
				handleChangeMultiSelectValues: () => {},
				addMoreInputFields: () => {},
				removeThisInputField: () => {},
				onClickSaveAsDraftButton: () => {},
				onClickSubmit: () => {},
				onClickBackButton: () => {},
				onClickNextButton: () => {},
				fetchAddressSuggestions: () => {},
				htmlToReactParser: htmlToReactParser,
				disableAddressFields: () => {},
				onAddMoreSection: () => {},
				onRemoveMoreSection: () => {},
				handleChangeTableCheckbox: () => {},
				lastSavedDate: '',
				...cstState}
		);
		//onHide is called for children 3
		const closeAllModals_two = () => {};
		const currentHouseholdMembersPageIndex_two = 0;

		//onHide is called for children 4

		expect(meMyHouseholdFormInstance_two.props.children.props.children[4].props.onHide).toBeInstanceOf(Function);

		const onHideMock4 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[4].props.onHide(closeAllModals_two));

		onHideMock4();

		expect(onHideMock4).toHaveBeenCalled();

		//onModalButtonClick is called for children 4

		expect(meMyHouseholdFormInstance_two.props.children.props.children[4].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock4 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[4].props.onModalButtonClick(currentHouseholdMembersPageIndex_two));

		onModalButtonClickMock4();

		expect(onModalButtonClickMock4).toHaveBeenCalled();


		//onHide is called for children 5

		expect(meMyHouseholdFormInstance_two.props.children.props.children[5].props.onHide).toBeInstanceOf(Function);

		const onHideMock5 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[5].props.onHide(closeAllModals_two));

		onHideMock5();

		expect(onHideMock5).toHaveBeenCalled();

		//onModalButtonClick is called for children 5

		expect(meMyHouseholdFormInstance_two.props.children.props.children[5].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock5 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[5].props.onModalButtonClick(currentHouseholdMembersPageIndex_two));

		onModalButtonClickMock5();

		expect(onModalButtonClickMock5).toHaveBeenCalled();


		//onHide is called for children 6

		expect(meMyHouseholdFormInstance_two.props.children.props.children[6].props.onHide).toBeInstanceOf(Function);

		const onHideMock6 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[6].props.onHide(closeAllModals_two));

		onHideMock6();

		expect(onHideMock6).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance_two.props.children.props.children[6].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock6 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[6].props.onModalButtonClick(currentHouseholdMembersPageIndex_two));

		onModalButtonClickMock6();

		expect(onModalButtonClickMock6).toHaveBeenCalled();

		//onHide is called for children 7

		expect(meMyHouseholdFormInstance_two.props.children.props.children[7].props.onHide).toBeInstanceOf(Function);

		const onHideMock7 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[7].props.onHide(closeAllModals_two));

		onHideMock7();

		expect(onHideMock7).toHaveBeenCalled();

		//onHide is called for children 8

		expect(meMyHouseholdFormInstance_two.props.children.props.children[8].props.onHide).toBeInstanceOf(Function);

		const onHideMock8 = jest.fn(() => meMyHouseholdFormInstance_two.props.children.props.children[8].props.onHide(closeAllModals_two));

		onHideMock8();

		expect(onHideMock8).toHaveBeenCalled();
	});
	test('should create instance meMyHouseholdForm component page three', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const meMyHouseholdFormInstance_three = new MeMyHouseholdForm(
			{
				handleBlurInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleBlurDates: () => {},
				handleBlurMultiSelectValues: () => {},
				handleChangeMultiSelectValues: () => {},
				handleBlurModesOfContact: () => {},
				handleChangeModesOfContact: () => {},
				expeditedSnapProgram:'',
				expediteSnapSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal,
				expediteSnapFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal,
				expediteSnapDisclaimerModal:meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal,
				showExpediteSnapDisclaimerModal: false,
				showExpediteSnapSuccessfulModal: false,
				showExpediteSnapFailureModal: false,
				closeAllModals: () => {},
				getLabelField: () => {},
				expediteSnapDisclaimerModalClick: () => {},
				onClickExpeditedSnapSubmitButton: () => {},
				expediteSnapSuccessfulModalOkButtonClick: () => {},
				config: meMyHouseholdPageData.content.meMyhousehold.config,
				content: meMyHouseholdPageData.content.meMyhousehold.content,
				page: meMyHouseholdPageData.content.meMyhousehold.content.pages[3],
				controls: meMyHouseholdPageData.content.meMyhousehold.content.controls,
				addressSuggestionsModal: meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal,
				applicationDataSavedSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal,
				applicationDataSavedFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal,
				onModalButtonClick: () => {},
				validateOnNextButtonClick: () => {},
				handleSelectedAddress: () => {},
				handleChangeInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleChangeModesOfContact: () => {},
				handleChangeMultiSelectValues: () => {},
				addMoreInputFields: () => {},
				removeThisInputField: () => {},
				onClickSaveAsDraftButton: () => {},
				onClickSubmit: () => {},
				onClickBackButton: () => {},
				onClickNextButton: () => {},
				fetchAddressSuggestions: () => {},
				htmlToReactParser: htmlToReactParser,
				disableAddressFields: () => {},
				onAddMoreSection: () => {},
				onRemoveMoreSection: () => {},
				handleChangeTableCheckbox: () => {},
				lastSavedDate: '',
				...cstState}
		);

		//onHide is called for children 3
		const closeAllModals_three = () => {};
		const currentHouseholdMembersPageIndex_three = 0;

		//onHide is called for children 4

		expect(meMyHouseholdFormInstance_three.props.children.props.children[4].props.onHide).toBeInstanceOf(Function);

		const onHideMock4 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[4].props.onHide(closeAllModals_three));

		onHideMock4();

		expect(onHideMock4).toHaveBeenCalled();

		//onModalButtonClick is called for children 4

		expect(meMyHouseholdFormInstance_three.props.children.props.children[4].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock4 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[4].props.onModalButtonClick(currentHouseholdMembersPageIndex_three));

		onModalButtonClickMock4();

		expect(onModalButtonClickMock4).toHaveBeenCalled();


		//onHide is called for children 5

		expect(meMyHouseholdFormInstance_three.props.children.props.children[5].props.onHide).toBeInstanceOf(Function);

		const onHideMock5 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[5].props.onHide(closeAllModals_three));

		onHideMock5();

		expect(onHideMock5).toHaveBeenCalled();

		//onModalButtonClick is called for children 5

		expect(meMyHouseholdFormInstance_three.props.children.props.children[5].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock5 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[5].props.onModalButtonClick(currentHouseholdMembersPageIndex_three));

		onModalButtonClickMock5();

		expect(onModalButtonClickMock5).toHaveBeenCalled();


		//onHide is called for children 6

		expect(meMyHouseholdFormInstance_three.props.children.props.children[6].props.onHide).toBeInstanceOf(Function);

		const onHideMock6 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[6].props.onHide(closeAllModals_three));

		onHideMock6();

		expect(onHideMock6).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance_three.props.children.props.children[6].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock6 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[6].props.onModalButtonClick(currentHouseholdMembersPageIndex_three));

		onModalButtonClickMock6();

		expect(onModalButtonClickMock6).toHaveBeenCalled();

		//onHide is called for children 7

		expect(meMyHouseholdFormInstance_three.props.children.props.children[7].props.onHide).toBeInstanceOf(Function);

		const onHideMock7 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[7].props.onHide(closeAllModals_three));

		onHideMock7();

		expect(onHideMock7).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance_three.props.children.props.children[7].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock7 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[7].props.onModalButtonClick(currentHouseholdMembersPageIndex_three));

		onModalButtonClickMock7();

		expect(onModalButtonClickMock7).toHaveBeenCalled();

		//onHide is called for children 8

		expect(meMyHouseholdFormInstance_three.props.children.props.children[8].props.onHide).toBeInstanceOf(Function);

		const onHideMock8 = jest.fn(() => meMyHouseholdFormInstance_three.props.children.props.children[8].props.onHide(closeAllModals_three));

		onHideMock8();

		expect(onHideMock8).toHaveBeenCalled();
	});
	test('should create instance meMyHouseholdForm component page four', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const meMyHouseholdFormInstance_four = new MeMyHouseholdForm(
			{
				handleBlurInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleBlurDates: () => {},
				handleBlurMultiSelectValues: () => {},
				handleChangeMultiSelectValues: () => {},
				handleBlurModesOfContact: () => {},
				handleChangeModesOfContact: () => {},
				expeditedSnapProgram:'',
				expediteSnapSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal,
				expediteSnapFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal,
				expediteSnapDisclaimerModal:meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal,
				showExpediteSnapDisclaimerModal: false,
				showExpediteSnapSuccessfulModal: false,
				showExpediteSnapFailureModal: false,
				closeAllModals: () => {},
				getLabelField: () => {},
				expediteSnapDisclaimerModalClick: () => {},
				onClickExpeditedSnapSubmitButton: () => {},
				expediteSnapSuccessfulModalOkButtonClick: () => {},
				config: meMyHouseholdPageData.content.meMyhousehold.config,
				content: meMyHouseholdPageData.content.meMyhousehold.content,
				page: meMyHouseholdPageData.content.meMyhousehold.content.pages[4],
				controls: meMyHouseholdPageData.content.meMyhousehold.content.controls,
				addressSuggestionsModal: meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal,
				applicationDataSavedSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal,
				applicationDataSavedFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal,
				onModalButtonClick: () => {},
				validateOnNextButtonClick: () => {},
				handleSelectedAddress: () => {},
				handleChangeInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleChangeModesOfContact: () => {},
				handleChangeMultiSelectValues: () => {},
				addMoreInputFields: () => {},
				removeThisInputField: () => {},
				onClickSaveAsDraftButton: () => {},
				onClickSubmit: () => {},
				onClickBackButton: () => {},
				onClickNextButton: () => {},
				fetchAddressSuggestions: () => {},
				htmlToReactParser: htmlToReactParser,
				disableAddressFields: () => {},
				onAddMoreSection: () => {},
				onRemoveMoreSection: () => {},
				handleChangeTableCheckbox: () => {},
				lastSavedDate: '',
				...cstState}
		);

		//onHide is called for children 3
		const closeAllModals_four = () => {};
		const currentHouseholdMembersPageIndex_four = 0;

		//onHide is called for children 4

		expect(meMyHouseholdFormInstance_four.props.children.props.children[4].props.onHide).toBeInstanceOf(Function);

		const onHideMock4 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[4].props.onHide(closeAllModals_four));

		onHideMock4();

		expect(onHideMock4).toHaveBeenCalled();

		//onModalButtonClick is called for children 4

		expect(meMyHouseholdFormInstance_four.props.children.props.children[4].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock4 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[4].props.onModalButtonClick(currentHouseholdMembersPageIndex_four));

		onModalButtonClickMock4();

		expect(onModalButtonClickMock4).toHaveBeenCalled();


		//onHide is called for children 5

		expect(meMyHouseholdFormInstance_four.props.children.props.children[5].props.onHide).toBeInstanceOf(Function);

		const onHideMock5 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[5].props.onHide(closeAllModals_four));

		onHideMock5();

		expect(onHideMock5).toHaveBeenCalled();

		//onModalButtonClick is called for children 5

		expect(meMyHouseholdFormInstance_four.props.children.props.children[5].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock5 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[5].props.onModalButtonClick(currentHouseholdMembersPageIndex_four));

		onModalButtonClickMock5();

		expect(onModalButtonClickMock5).toHaveBeenCalled();


		//onHide is called for children 6

		expect(meMyHouseholdFormInstance_four.props.children.props.children[6].props.onHide).toBeInstanceOf(Function);

		const onHideMock6 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[6].props.onHide(closeAllModals_four));

		onHideMock6();

		expect(onHideMock6).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance_four.props.children.props.children[6].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock6 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[6].props.onModalButtonClick(currentHouseholdMembersPageIndex_four));

		onModalButtonClickMock6();

		expect(onModalButtonClickMock6).toHaveBeenCalled();

		//onHide is called for children 7

		expect(meMyHouseholdFormInstance_four.props.children.props.children[7].props.onHide).toBeInstanceOf(Function);

		const onHideMock7 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[7].props.onHide(closeAllModals_four));

		onHideMock7();

		expect(onHideMock7).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance_four.props.children.props.children[7].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock7 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[7].props.onModalButtonClick(currentHouseholdMembersPageIndex_four));

		onModalButtonClickMock7();

		expect(onModalButtonClickMock7).toHaveBeenCalled();

		//onHide is called for children 8

		expect(meMyHouseholdFormInstance_four.props.children.props.children[8].props.onHide).toBeInstanceOf(Function);

		const onHideMock8 = jest.fn(() => meMyHouseholdFormInstance_four.props.children.props.children[8].props.onHide(closeAllModals_four));

		onHideMock8();

		expect(onHideMock8).toHaveBeenCalled();

	});
	test('should create instance meMyHouseholdForm component page five', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const meMyHouseholdFormInstance_five = new MeMyHouseholdForm(
			{
				handleBlurInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleBlurDates: () => {},
				handleBlurMultiSelectValues: () => {},
				handleChangeMultiSelectValues: () => {},
				handleBlurModesOfContact: () => {},
				handleChangeModesOfContact: () => {},
				expeditedSnapProgram:'',
				expediteSnapSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapSuccessfulModal,
				expediteSnapFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapFailureModal,
				expediteSnapDisclaimerModal:meMyHouseholdPageData.content.meMyhousehold.content.expediteSnapDisclaimerModal,
				showExpediteSnapDisclaimerModal: false,
				showExpediteSnapSuccessfulModal: false,
				showExpediteSnapFailureModal: false,
				closeAllModals: () => {},
				getLabelField: () => { },
				expediteSnapDisclaimerModalClick: () => {},
				onClickExpeditedSnapSubmitButton: () => {},
				expediteSnapSuccessfulModalOkButtonClick: () => {},
				config: meMyHouseholdPageData.content.meMyhousehold.config,
				content: meMyHouseholdPageData.content.meMyhousehold.content,
				page: meMyHouseholdPageData.content.meMyhousehold.content.pages[5],
				controls: meMyHouseholdPageData.content.meMyhousehold.content.controls,
				addressSuggestionsModal: meMyHouseholdPageData.content.meMyhousehold.content.addressSuggestionsModal,
				applicationDataSavedSuccessfulModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedSuccessfulModal,
				applicationDataSavedFailureModal: meMyHouseholdPageData.content.meMyhousehold.content.applicationDataSavedFailureModal,
				onModalButtonClick: () => {},
				validateOnNextButtonClick: () => {},
				handleSelectedAddress: () => {},
				handleChangeInputValues: () => {},
				handleChangeOtherNames: () => {},
				handleChangeDates: () => {},
				handleChangeModesOfContact: () => {},
				handleChangeMultiSelectValues: () => {},
				addMoreInputFields: () => {},
				removeThisInputField: () => {},
				onClickSaveAsDraftButton: () => {},
				onClickSubmit: () => {},
				onClickBackButton: () => {},
				onClickNextButton: () => {},
				fetchAddressSuggestions: () => {},
				htmlToReactParser: htmlToReactParser,
				disableAddressFields: () => {},
				onAddMoreSection: () => {},
				onRemoveMoreSection: () => {},
				handleChangeTableCheckbox: () => {},
				lastSavedDate: '',
				...cstState}
		);

		//onHide is called for children 3
		const closeAllModals_five = () => {};
		const currentHouseholdMembersPageIndex_five = 0;

		//onHide is called for children 4

		expect(meMyHouseholdFormInstance_five.props.children.props.children[4].props.onHide).toBeInstanceOf(Function);

		const onHideMock4 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[4].props.onHide(closeAllModals_five));

		onHideMock4();

		expect(onHideMock4).toHaveBeenCalled();

		//onModalButtonClick is called for children 4

		expect(meMyHouseholdFormInstance_five.props.children.props.children[4].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock4 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[4].props.onModalButtonClick(currentHouseholdMembersPageIndex_five));

		onModalButtonClickMock4();

		expect(onModalButtonClickMock4).toHaveBeenCalled();


		//onHide is called for children 5

		expect(meMyHouseholdFormInstance_five.props.children.props.children[5].props.onHide).toBeInstanceOf(Function);

		const onHideMock5 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[5].props.onHide(closeAllModals_five));

		onHideMock5();

		expect(onHideMock5).toHaveBeenCalled();

		//onModalButtonClick is called for children 5

		expect(meMyHouseholdFormInstance_five.props.children.props.children[5].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock5 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[5].props.onModalButtonClick(currentHouseholdMembersPageIndex_five));

		onModalButtonClickMock5();

		expect(onModalButtonClickMock5).toHaveBeenCalled();


		//onHide is called for children 6

		expect(meMyHouseholdFormInstance_five.props.children.props.children[6].props.onHide).toBeInstanceOf(Function);

		const onHideMock6 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[6].props.onHide(closeAllModals_five));

		onHideMock6();

		expect(onHideMock6).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance_five.props.children.props.children[6].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock6 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[6].props.onModalButtonClick(currentHouseholdMembersPageIndex_five));

		onModalButtonClickMock6();

		expect(onModalButtonClickMock6).toHaveBeenCalled();

		//onHide is called for children 7

		expect(meMyHouseholdFormInstance_five.props.children.props.children[7].props.onHide).toBeInstanceOf(Function);

		const onHideMock7 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[7].props.onHide(closeAllModals_five));

		onHideMock7();

		expect(onHideMock7).toHaveBeenCalled();

		//onModalButtonClick is called for children 6

		expect(meMyHouseholdFormInstance_five.props.children.props.children[7].props.onModalButtonClick).toBeInstanceOf(Function);

		const onModalButtonClickMock7 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[7].props.onModalButtonClick(currentHouseholdMembersPageIndex_five));

		onModalButtonClickMock7();

		expect(onModalButtonClickMock7).toHaveBeenCalled();

		//onHide is called for children 8

		expect(meMyHouseholdFormInstance_five.props.children.props.children[8].props.onHide).toBeInstanceOf(Function);

		const onHideMock8 = jest.fn(() => meMyHouseholdFormInstance_five.props.children.props.children[8].props.onHide(closeAllModals_five));

		onHideMock8();

		expect(onHideMock8).toHaveBeenCalled();
	});
});

// //MeMyHousehold container props testing
// describe('MeMyHousehold container testing',() => {
// 	test('MeMyHousehold should create an instance',() => {
// 		const htmlToReactParser = new htmlToReact.Parser();
// 		const retrieveSavedApplicationData = () => {
// 			return new Promise(resolve => {
// 				console.log(mockResponse);
// 				console.log(typeof(mockResponse));
// 				resolve(mockResponse.data)
// 			});
// 		};
// 		const MeMyHouseholdInstance = new MeMyHousehold(
// 			{
// 				meMyHouseholdData: meMyHouseholdPageData.content.meMyhousehold,
// 				addressSuggestionsData: {},
// 				eligibilityResultData: {
// 						eligible: false,
// 						programs: [
// 							{
// 								programId: 'P01',
// 								programName: ' Health Coverage',
// 								checked: false
// 							},
// 							{
// 								programId: 'P02',
// 								programName: 'TANF',
// 								checked: false
// 							},
// 							{
// 								programId: 'P03',
// 								programName: 'SNAP',
// 								checked: false
// 							}
// 						]
// 				},
// 				meMyHouseholdSavedData: {},
// 				expediteSnapApplicationData: {},
// 				loading: false,
// 				error: null,
// 				summaryActionData: null,
// 				applicationTrackingId: null,
// 				fetchMeMyHouseholdData: () => {},
// 				setBannerContent: () => {},
// 				saveApplicationAsDraft: () => {},
// 				submitExpediteSnapApplication: () => {},
// 				setUserApplicationTrackingId: () => {},
// 				fetchAddressSuggestionsData: () => {},
// 				retrieveSavedApplicationData,
// 				history: {
// 					push: () => {}
// 				},
// 				...cstState}
// 		);
// 		//console.log(MeMyHouseholdInstance);
// 		//console.log('MeMyHouseholdInstance.updater =',MeMyHouseholdInstance.getCurrentPageIndex);
// 		//console.log(MeMyHouseholdInstance.props.fetchMeMyHouseholdData);
// 		//fetchMeMyHouseholdData is called
// 		expect(MeMyHouseholdInstance.props.fetchMeMyHouseholdData).toBeInstanceOf(Function);

// 		const fetchMeMyHouseholdDataMock = jest.fn(() => MeMyHouseholdInstance.props.fetchMeMyHouseholdData());

// 		fetchMeMyHouseholdDataMock();

// 		expect(fetchMeMyHouseholdDataMock).toHaveBeenCalled();

// 		//setBannerContent is called
// 		expect(MeMyHouseholdInstance.props.setBannerContent).toBeInstanceOf(Function);

// 		const setBannerContentMock = jest.fn(() => MeMyHouseholdInstance.props.setBannerContent());

// 		setBannerContentMock();

// 		expect(setBannerContentMock).toHaveBeenCalled();

// 		//isMounted is called
// 		expect(MeMyHouseholdInstance.updater.isMounted).toBeInstanceOf(Function);

// 		const isMountedMock = jest.fn(() => MeMyHouseholdInstance.updater.isMounted());

// 		isMountedMock();

// 		expect(isMountedMock).toHaveBeenCalled();

// 		//getCurrentPageIndex is called
// 		expect(MeMyHouseholdInstance.getCurrentPageIndex).toBeInstanceOf(Function);

// 		const getCurrentPageIndexMock = jest.fn(() => MeMyHouseholdInstance.getCurrentPageIndex());

// 		getCurrentPageIndexMock();

// 		expect(getCurrentPageIndexMock).toHaveBeenCalled();

// 		//startRetrievingData
// 		expect(MeMyHouseholdInstance.startRetrievingData).toBeInstanceOf(Function);

// 		const startRetrievingDataMock = jest.fn(() => MeMyHouseholdInstance.startRetrievingData());

// 		startRetrievingDataMock();

// 		expect(startRetrievingDataMock).toHaveBeenCalled();

// 		//retrieveApplication
// 		const languageId = 'en';

// 		expect(MeMyHouseholdInstance.retrieveApplication).toBeInstanceOf(Function);

// 		const retrieveApplicationMock = jest.fn(() => MeMyHouseholdInstance.retrieveApplication(languageId));

// 		retrieveApplicationMock();

// 		expect(retrieveApplicationMock).toHaveBeenCalled();
// 		//setApplicationData

// 	});
// });

//Action Test for meMyHouseholdForm component
// describe('Actions test for meMyHouseholdForm',() => {
// 	//Actions for fetch Config JSon
// 	it('should create an action to fetch config data begin', () => {
// 		const expectedAction = {
// 			type: types.FETCH_ME_MY_HOUSEHOLD_DATA_BEGIN
// 		};
// 		expect(actions.fetchMeMyHouseholdDataBegin()).toEqual(expectedAction);
// 	},60000);
// 	it('should create an action to fetch config data success', () => {
// 		const expectedAction = {
// 			type: types.FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS,
// 			payload: {
// 				meMyHouseholdData: 'test'
// 			}
// 		};
// 		expect(actions.fetchMeMyHouseholdDataSuccess('test')).toMatchObject(expectedAction);
// 	},60000);
// 	it('should create an action to fetch config data error', () => {
// 		const err = 'Error occured';
// 		const expectedAction = {
// 			type: types.FETCH_ME_MY_HOUSEHOLD_DATA_FAILURE,
// 			payload: {
// 				error: err
// 			}
// 		};
// 		expect(actions.fetchMeMyHouseholdDataFailure(err)).toMatchObject(expectedAction);
// 	},60000);

// 	// Actions for fetch saveApplicationAsDraft JSon
// 	it('should create an action to fetch config data begin', () => {
// 		const expectedAction = {
// 			type: types.SAVE_APPLICATION_AS_DRAFT_BEGIN
// 		};
// 		expect(actions.saveApplicationAsDraftBegin()).toEqual(expectedAction);
// 	},60000);
// 	it('should create an action to fetch validate saveApplicationAsDraft data success', () => {
// 		const expectedAction = {
// 			type: types.SAVE_APPLICATION_AS_DRAFT_SUCCESS,
// 			payload: {
// 				meMyHouseholdSavedData: meMyHouseholdPageData
// 			}
// 		};
// 		expect(actions.saveApplicationAsDraftSuccess(meMyHouseholdPageData)).toMatchObject(expectedAction);
// 	},60000);
// 	it('should create an action to fetch validate saveApplicationAsDraft data error', () => {
// 		const err = 'Error occured';
// 		const expectedAction = {
// 			type: types.SAVE_APPLICATION_AS_DRAFT_FAILURE,
// 			payload: {
// 				error: err
// 			}
// 		};
// 		expect(actions.saveApplicationAsDraftFailure(err)).toMatchObject(expectedAction);
// 	},60000);

// 	// Actions for fetch submitExpediteSnapApplication JSon
// 	it('should create an action to fetch config data begin', () => {
// 		const expectedAction = {
// 			type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_BEGIN
// 		};
// 		expect(actions.submitExpediteSnapApplicationBegin()).toEqual(expectedAction);
// 	},60000);
// 	it('should create an action to fetch validate submitExpediteSnapApplication data success', () => {
// 		const expectedAction = {
// 			type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_SUCCESS,
// 			payload: {
// 				meMyHouseholdSavedData: meMyHouseholdPageData
// 			}
// 		};
// 		expect(actions.submitExpediteSnapApplicationSuccess(meMyHouseholdPageData)).toMatchObject(expectedAction);
// 	},60000);
// 	it('should create an action to fetch validate submitExpediteSnapApplication data error', () => {
// 		const err = 'Error occured';
// 		const expectedAction = {
// 			type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_FAILURE,
// 			payload: {
// 				error: err
// 			}
// 		};
// 		expect(actions.submitExpediteSnapApplicationFailure(err)).toMatchObject(expectedAction);
// 	},60000);
// });

//Actions test for addressSuggestions
// describe('Actions test for addressSuggestions', () => {
// 	//Actions for fetch Config JSon
// 	it('should create an action to fetch config data begin', () => {
// 		const expectedAction = {
// 			type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_BEGIN
// 		};
// 		expect(action.fetchAddressSuggestionsDataBegin()).toEqual(expectedAction);
// 	},60000);
// 	it('should create an action to fetch config data success', () => {
// 		const expectedAction = {
// 			type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_SUCCESS,
// 			payload: {
// 				addressSuggestionsData: 'test'
// 			}
// 		};
// 		expect(action.fetchAddressSuggestionsDataSuccess('test')).toMatchObject(expectedAction);
// 	},60000);
// 	it('should create an action to fetch config data error', () => {
// 		const err = 'Error occured';
// 		const expectedAction = {
// 			type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_FAILURE,
// 			payload: {
// 				error: err
// 			}
// 		};
// 		expect(action.fetchAddressSuggestionsDataFailure(err)).toMatchObject(expectedAction);
// 	},60000);
// });

//Service call checking for meMyHouseholdForm
describe('Async actions test for service call', () => {
	afterEach(() => {
		fetchMock.restore();
	});

	/*  test('creates SUBMIT_EXPEDITE_SNAP_APPLICATION_BEGIN when fetching data has been done', () => {
	 	const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/submit`;
	 	const meMyHouseholdFormPageData = {};
	 	const modesOfContact = {};
	 	fetchMock.getOnce(endpoint, {
	 		resData: {
	 			statusCode: 200,
	 			success: true,
	 			data: 'do something'
	 		},
	 		headers: { 'content-type': 'application/json' }
	 	});

	 	const expectedActions = [
	 		{
	 			type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_BEGIN, payload: {
	 				data: {
	 					meMyHouseholdFormPageData: {
	 						modesOfContact: {
	 							mobileNo : false,
	 							email : false
	 						}
	 					}
	 				}
	 			}
	 		}
	 	];
	 	const store = mockStore({});

	 	return store.dispatch(actions.submitExpediteSnapApplication(meMyHouseholdFormPageData,modesOfContact)).then(() => {
	 		// return of async actions
	 		expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
	 	});
	 },60000); */

	test('creates SAVE_APPLICATION_AS_DRAFT_BEGIN when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/save`;
		const background = false;
		const meMyHouseholdFormPageData = {
			meMyHouseholdFormData: {
				modesOfContact: {
					mobileNo: 'YES',
					email: 'YES'
				}
			}
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{type: types.SAVE_APPLICATION_AS_DRAFT_BEGIN},
			{
				type: types.SAVE_APPLICATION_AS_DRAFT_SUCCESS, payload: {
					meMyHouseholdFormData: {
						modesOfContact: {
							mobileNo: 'YES',
							email: 'YES'
						}
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.saveApplicationAsDraft(background,meMyHouseholdFormPageData)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);


	test('creates FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=MeMyHousehold';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_ME_MY_HOUSEHOLD_DATA_BEGIN },
			{
				type: types.FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS, payload: {
					data: {
						userId: 'rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchMeMyHouseholdData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates FETCH_ME_MY_HOUSEHOLD_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=MeMyHousehold';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_ME_MY_HOUSEHOLD_DATA_BEGIN },
			{
				type: types.FETCH_ME_MY_HOUSEHOLD_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchMeMyHouseholdData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	},60000);
});

//Service call checking for addressSuggestions
describe('Async Action test for addressSuggestions',() => {
	afterEach(() => {
		fetchMock.restore();
	});
	test('creates FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/services/validateAddress`;
		const userInputAddress = {};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_BEGIN },
			{
				type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_SUCCESS, payload: {
					data: {
						userInputAddress: {}
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(action.fetchAddressSuggestionsData(userInputAddress)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);
});

//Reducers Checking for meMyHouseholdForm
describe('Reducers checking for meMyHouseholdForm',() => {
	it('should return the initial state', () => {
		expect(meMyHouseholdReducer(undefined, {})).toEqual(initialState.meMyHouseholdReducer);
	},60000);

	it('should handle FETCH_ME_MY_HOUSEHOLD_DATA_BEGIN', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.FETCH_ME_MY_HOUSEHOLD_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				meMyHouseholdData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_ME_MY_HOUSEHOLD_DATA_FAILURE', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.FETCH_ME_MY_HOUSEHOLD_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				meMyHouseholdData: {},
				error: 'my test error'
			}
		);
	},60000);

	it('should handle SAVE_APPLICATION_AS_DRAFT_BEGIN', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.SAVE_APPLICATION_AS_DRAFT_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);

	it('should handle SAVE_APPLICATION_AS_DRAFT_SUCCESS', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.SAVE_APPLICATION_AS_DRAFT_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				meMyHouseholdSavedData: 'my test'
			}
		);
	},60000);

	it('should handle SAVE_APPLICATION_AS_DRAFT_FAILURE', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.SAVE_APPLICATION_AS_DRAFT_FAILURE,
				payload: {
					error: {}
				}
			})
		).toMatchObject(
			{
				loading: false,
				meMyHouseholdSavedData: {},
				error: {}
			}
		);
	},60000);

	it('should handle SUBMIT_EXPEDITE_SNAP_APPLICATION_BEGIN', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);

	it('should handle SUBMIT_EXPEDITE_SNAP_APPLICATION_SUCCESS', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				expediteSnapApplicationData: 'my test'
			}
		);
	},60000);

	it('should handle SUBMIT_EXPEDITE_SNAP_APPLICATION_FAILURE', () => {
		expect(
			meMyHouseholdReducer({}, {
				type: types.SUBMIT_EXPEDITE_SNAP_APPLICATION_FAILURE,
				payload: {
					error: {}
				}
			})
		).toMatchObject(
			{
				loading: false,
				expediteSnapApplicationData: null,
				error: {}
			}
		);
	},60000);
});

//Reducers checking for addressSuggestions
describe('Reducers checking for addressSuggestions',() => {
	it('should return the initial state', () => {
		expect(addressSuggestionsReducer(undefined, {})).toEqual(initialState.addressSuggestionsReducer);
	},60000);

	it('should handle FETCH_ADDRESS_SUGGESTIONS_DATA_BEGIN', () => {
		expect(
			addressSuggestionsReducer({}, {
				type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_BEGIN
			})
		).toMatchObject(
			{
				error: null
			}
		);
	},60000);
	it('should handle FETCH_ADDRESS_SUGGESTIONS_DATA_SUCCESS', () => {
		expect(
			addressSuggestionsReducer({}, {
				type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				addressSuggestionsData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_ADDRESS_SUGGESTIONS_DATA_FAILURE', () => {
		expect(
			addressSuggestionsReducer({}, {
				type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				addressSuggestionsData: {},
				error: 'my test error'
			}
		);
	},60000);
});
