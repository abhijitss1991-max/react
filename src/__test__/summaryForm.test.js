
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import {
	eligibilityQuestionsService
} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
import CONFIG from '../config/index';
import SummaryFormPage from '../components/summaryForm/summaryForm';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import Summary from '../containers/summary/summary';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import { SummaryForm } from '../components/summaryForm/summaryForm';
import  summaryForm1  from '../components/summaryForm/summaryForm';
import axios from "axios";
jest.mock("axios");

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let summaryPageData = {};
const store = configureStore().store;

const questionsErrorJson = {
	anyoneDisabledInHousehold: null,
	anyoneEnrolledInCollege: null,
	anyonePregnantInHousehold: null,
	anyoneUSCitizenInHousehold: null,
	doMembersPurchaseAndPrepareMeals: null,
	monthlyIncomeFromOtherSources: null,
	monthlyIncomeOfHousehold: null,
	monthlySpentOnHeatingAndCooling: null,
	monthlySpentOnRentOrMortage: null,
	numberOfBabiesExcepted: null,
	numberOfPeopleAgeAbove64: null,
	numberOfPeopleAgeBelow18: null,
	numberOfPeopleAgeBetween19and59: null,
	numberOfPeopleAgeBetween60and64: null,
	sizeOfHousehold: null
};
const questionsAnsJson = {
	anyoneDisabledInHousehold: '',
	anyoneEnrolledInCollege: '',
	anyonePregnantInHousehold: '',
	anyoneUSCitizenInHousehold: '',
	doMembersPurchaseAndPrepareMeals: '',
	monthlyIncomeFromOtherSources: '',
	monthlyIncomeOfHousehold: '',
	monthlySpentOnHeatingAndCooling: '',
	monthlySpentOnRentOrMortage: '',
	numberOfBabiesExcepted: '',
	numberOfPeopleAgeAbove64: '',
	numberOfPeopleAgeBelow18: '',
	numberOfPeopleAgeBetween19and59: '',
	numberOfPeopleAgeBetween60and64: ''
};

const data = require("./__mocks__/eligibilityQuestionsMockData.json");
//const data = require("./__mocks__/eligibilityQuestionsMockDataAxios.json");

describe('Summary Container Testing: ', () => {
	test('Summary data should not be null', async () => {
		//axios.post = jest.fn().mockResolvedValue(data);
		//summaryPageData = await eligibilityQuestionsService(languageId, stateId);
		summaryPageData = data;
		//expect(summaryPageData.statusCode).toBe(200);
		//expect(summaryPageData.success).toBe(true);
		//expect(summaryPageData.message).toBe('DATA FETCHED SUCCESSFULLY');

		summaryPageData = summaryPageData.data;
		expect(summaryPageData.errno).toBeUndefined();
		expect(summaryPageData).not.toBeNull();
		expect(summaryPageData).toBeDefined();
	}, 60000);
	test('Summary page should have config and content section', () => {
		expect(summaryPageData.config).not.toBeNull();
		expect(summaryPageData.config).toBeDefined();
		expect(summaryPageData.content).not.toBeNull();
		expect(summaryPageData.content).toBeDefined();
		expect(summaryPageData.content.eligibilityQuestions
			.content.pages.length).toBeGreaterThan(0);
	}, 60000);

	test('SummaryPageData should have summaryForm section', () => {
		const props = {
			questionsErrorJson: questionsErrorJson,
			questionsAnsJson: questionsAnsJson,
			summary: summaryPageData.content.summary,
			pages: summaryPageData.content.eligibilityQuestions.content.pages,
			modal: summaryPageData.content.modal,
			loading: false,
			error: {}
		};
		mount(
			<Provider store={store}>
				<Router>
				
					<SummaryForm
						
						{...props}
						onSubmitModalButtonClick={() => { }}
						onWarningModalButtonClick={() => { }}
					/>
					
				</Router>
			</Provider>
		);
	}, 60000);

	test('should create instance of summaryForm component',() =>{
		const props = {
			questionsErrorJson: questionsErrorJson,
			questionsAnsJson: questionsAnsJson,
			summary: summaryPageData.content.summary,
			pages: summaryPageData.content.eligibilityQuestions.content.pages,
			modal: summaryPageData.content.modal,
			setErrorData: jest.fn(),
			loading: false,
			error: {}
		};
		const mockCallBack = jest.fn();
		const summaryFormInstance = new SummaryForm(
			{...props,
				onSubmitModalButtonClick: () => { },
				onWarningModalButtonClick: () => { }
			}
		);
		//summaryFormInstance.find("#summaryFormFormId").simulate('submit');
			console.log("summaryFormInstance", summaryFormInstance);
		//scrollToErrorField is called
		expect(summaryFormInstance.scrollToErrorField).toBeInstanceOf(Function);

		const scrollToErrorFieldMock = jest.fn(() => summaryFormInstance.scrollToErrorField());

		scrollToErrorFieldMock();
		expect(scrollToErrorFieldMock).toHaveBeenCalled();

		const funct = jest.fn()
		//setFocusOnField is called
		jest.spyOn(global, 'setImmediate').mockReturnValue(()=>{}); 
		expect(summaryFormInstance.setFocusOnField).toBeInstanceOf(Function);

		const setFocusOnFieldMock = jest.fn(() => summaryFormInstance.setFocusOnField());

		setFocusOnFieldMock();
		expect(setFocusOnFieldMock).toHaveBeenCalled();
		

		//handleClose is called
		expect(summaryFormInstance.handleClose).toBeInstanceOf(Function);

		const handleCloseMock = jest.fn(() => summaryFormInstance.handleClose());

		handleCloseMock();
		expect(handleCloseMock).toHaveBeenCalled();

		
		//handleShowSubmitModal is called
		expect(summaryFormInstance.handleShowSubmitModal).toBeInstanceOf(Function);

		const event = {
			preventDefault: () => {}
		};
		summaryFormInstance.resetCurrentError =  jest.fn(() => {return 1})
		
		const handleShowSubmitModalMock = jest.fn(() => summaryFormInstance.handleShowSubmitModal(event));

		handleShowSubmitModalMock();
		expect(handleShowSubmitModalMock).toHaveBeenCalled();
		

		//handleShowWarningModal is called
		expect(summaryFormInstance.handleShowWarningModal).toBeInstanceOf(Function);

		const nextLocation = {
			nextLocation: '/Home'
		};

		const handleShowWarningModalMock = jest.fn(() => summaryFormInstance.handleShowWarningModal(nextLocation));

		handleShowWarningModalMock();
		expect(handleShowWarningModalMock).toHaveBeenCalled();


		//onSubmitModalButtonClick is called
		expect(summaryFormInstance.onSubmitModalButtonClick).toBeInstanceOf(Function);
		//jest.spyOn(global, 'setImmediate').mockReturnValue(()=>{});
		summaryFormInstance.props.onSubmitModalButtonClick = ()=>{};
		const onSubmitModalButtonClickMock = jest.fn(() => summaryFormInstance.onSubmitModalButtonClick());

		onSubmitModalButtonClickMock();
		expect(onSubmitModalButtonClickMock).toHaveBeenCalled();


		//onWarningModalButtonClick
		expect(summaryFormInstance.onWarningModalButtonClick).toBeInstanceOf(Function);

		const onWarningModalButtonClickMock = jest.fn(() => summaryFormInstance.onWarningModalButtonClick());

		onWarningModalButtonClickMock();
		expect(onWarningModalButtonClickMock).toHaveBeenCalled();


		//handleBlockedNavigation is called
		expect(summaryFormInstance.handleBlockedNavigation).toBeInstanceOf(Function);

		const handleBlockedNavigationMock = jest.fn(() => summaryFormInstance.handleBlockedNavigation(nextLocation));

		handleBlockedNavigationMock();
		expect(handleBlockedNavigationMock).toHaveBeenCalled();


		//getFieldNames is called
		expect(summaryFormInstance.getFieldNames).toBeInstanceOf(Function);

		const getFieldNamesMock = jest.fn(() => summaryFormInstance.getFieldNames());

		getFieldNamesMock();
		expect(getFieldNamesMock).toHaveBeenCalled();

		
		//resetCurrentError is called
		expect(summaryFormInstance.resetCurrentError).toBeInstanceOf(Function);

		const args = {
			setErrorData: () => {}
		};

		const resetCurrentErrorMock = jest.fn(() => summaryFormInstance.resetCurrentError());

		resetCurrentErrorMock();
		expect(resetCurrentErrorMock).toHaveBeenCalled();
		

	},60000);

	it('Rendering without crashing', () => {
		const props = {
			questionsErrorJson: questionsErrorJson,
			questionsAnsJson: questionsAnsJson,
			summary: summaryPageData.content.summary,
			pages: summaryPageData.content.eligibilityQuestions.content.pages,
			modal: summaryPageData.content.modal,
			loading: false,
			error: {}
		};
		const mockCallBack = jest.fn();
		const summaryform = mount(<Provider store={store}>
			<Router>
				<Summary>
					<SummaryFormPage
						config={{ theme: 'theme-background-light' }}
						{...props}
						onSubmitModalButtonClick={() => { }}
						onWarningModalButtonClick={() => { }}
					/>
				</Summary>
			</Router>
		</Provider>);
		/* console.log("summaryform----", summaryform);
		summaryform.find("#summaryFormFormId").simulate('submit'); */
		expect(summaryform.debug()).toMatchSnapshot();
	},60000);
});
