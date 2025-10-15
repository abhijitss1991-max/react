/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import EligibilityResultProgramPanel from
	'../components/eligibilityResultProgramPanel/eligibilityResultProgramPanel';
import {
	eligibilityResultPageService
} from '../actions/eligibilityResult/eligibilityResultPageService';
import {
	eligibilityResultService
} from '../actions/eligibilityResult/eligibilityResultService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let eligibilityResultPageData = {};
let eligibilityResultData = {};
const questionAnsjson = {
	sizeOfHousehold: 0,
	anyoneDisabledInHousehold: 'yes',
	anyoneEnrolledInCollege: 'no',
	anyonePregnantInHousehold: 'yes',
	anyoneUSCitizenInHousehold: 'yes',
	doMembersPurchaseAndPrepareMeals: 'no',
	monthlyIncomeFromOtherSources: 50,
	monthlyIncomeOfHousehold: 20,
	monthlySpentOnHeatingAndCooling: 35,
	monthlySpentOnRentOrMortage: 45,
	numberOfBabiesExcepted: 2,
	numberOfPeopleAgeAbove64: 3,
	numberOfPeopleAgeBelow18: 2,
	numberOfPeopleAgeBetween19and59: 2,
	numberOfPeopleAgeBetween60and64: 3
};

import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import axios from "axios";
jest.mock("axios");
const data = require("./__mocks__/eligibilityResultPageMockData.json");
const data2 = require("./__mocks__/eligibilityResultMockData.json");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

describe('EligibilityResultProgramPanel Component Testing: ', () => {
	test('EligibilityResultPageService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		eligibilityResultPageData =
			await eligibilityResultPageService(languageId, stateId);
		expect(eligibilityResultPageData.statusCode).toBe(200);
		eligibilityResultPageData = eligibilityResultPageData.data;
		expect(eligibilityResultPageData.errno).toBeUndefined();
		expect(eligibilityResultPageData).not.toBeNull();
		expect(eligibilityResultPageData).toBeDefined();
	}, 60000);

	test('EligibilityResultService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data2);
		eligibilityResultData = await eligibilityResultService(questionAnsjson);
		expect(eligibilityResultData.statusCode).toBe(200);
		expect(eligibilityResultData.success).toBe(true);
		expect(eligibilityResultData.message).toBe('DATA FETCHED SUCCESSFULLY');
		expect(typeof eligibilityResultData.eligible === 'boolean')
			.toBeTruthy();
		expect(eligibilityResultData.programs).not.toBeNull();
		expect(eligibilityResultData.programs.length).toBeGreaterThan(0);
	}, 60000);

	test('EligibilityResultProgramPanel should have all the required props',
		() => {
			expect(eligibilityResultPageData.content
				.programPanel.config.theme).not.toBeNull();
			expect(eligibilityResultPageData.content
				.programPanel.config.theme).toBeDefined();
			expect([
				'theme-background-dark',
				'theme-background-light',
				'theme-background-light-grey',
				'theme-background-grey',
				'theme-background-dark-grey'
			]).toContain(eligibilityResultPageData.content
				.programPanel.config.theme);
			expect(eligibilityResultPageData.content
				.programPanel.config.height).not.toBeNull();
			expect(eligibilityResultPageData.content
				.programPanel.config.align).not.toBeNull();
			expect(eligibilityResultPageData.content
				.programPanel.config.align).toBeDefined();
			expect(['right', 'left', 'center'])
				.toContain(eligibilityResultPageData.content
					.programPanel.config.align);
			expect(eligibilityResultPageData.content
				.programPanel.content.headline).not.toBeNull();
			expect(eligibilityResultPageData.content
				.programPanel.content.headline).toBeDefined();
			expect(eligibilityResultPageData.content
				.programPanel.content.headline.eligibilityText).not.toBeNull();
			expect(eligibilityResultPageData.content
				.programPanel.content.headline.eligibilityText).toBeDefined();
			expect(eligibilityResultPageData.content
				.programPanel.content.headline
				.noEligibilityText).not.toBeNull();
			expect(eligibilityResultPageData.content
				.programPanel.content.headline.noEligibilityText).toBeDefined();
			expect(eligibilityResultPageData.content
				.programPanel.content.headline.textAlign).not.toBeNull();
			expect(eligibilityResultPageData.content
				.programPanel.content.headline.textAlign).toBeDefined();
			expect(['right', 'left', 'center'])
				.toContain(eligibilityResultPageData.content
					.programPanel.content.headline.textAlign);
			expect(eligibilityResultPageData.content.programPanel.content
				.applyButton).not.toBeNull();
			expect(eligibilityResultPageData.content.programPanel.content
				.applyButton).toBeDefined();
			expect(eligibilityResultPageData.content.programPanel.content
				.applyButton.buttonText).not.toBeNull();
			expect(eligibilityResultPageData.content.programPanel.content
				.applyButton.buttonText).toBeDefined();
			expect(eligibilityResultPageData.content.programPanel.content
				.applyButton.textAlign).not.toBeNull();
			expect(eligibilityResultPageData.content.programPanel.content
				.applyButton.textAlign).toBeDefined();
			expect(['right', 'left', 'center'])
				.toContain(eligibilityResultPageData.content
					.programPanel.content.applyButton.textAlign);
			expect(eligibilityResultPageData.content.programPanel.content
				.programs).not.toBeNull();
			expect(eligibilityResultPageData.content.programPanel.content
				.programs).toBeDefined();
			expect(eligibilityResultPageData.content.programPanel.content
				.programs.textAlign).not.toBeNull();
			expect(eligibilityResultPageData.content.programPanel.content
				.programs.textAlign).toBeDefined();
			expect(['right', 'left', 'center'])
				.toContain(eligibilityResultPageData.content
					.programPanel.content.programs.textAlign);
			expect(eligibilityResultPageData.content.programPanel.content
				.programs.items).not.toBeNull();
			expect(eligibilityResultPageData.content.programPanel.content
				.programs.items).toBeDefined();
			eligibilityResultPageData.content.programPanel.content
				.programs.items.map(function (item) {
					expect(item.id).not.toBeNull();
					expect(item.id).toBeDefined();
					expect(item.programId).not.toBeNull();
					expect(item.text).not.toBeNull();
					expect(item.text).toBeDefined();
					expect(item.programContent).not.toBeNull();
					expect(item.programContent).toBeDefined();
					expect(item.iconDetails).not.toBeNull();
					expect(item.iconDetails).toBeDefined();
					expect(item.iconDetails.url).not.toBeNull();
					expect(item.iconDetails.url).toBeDefined();
					expect(item.tooltipLink).not.toBeNull();
					expect(item.tooltipLink).toBeDefined();
					expect(item.tooltipLink.text).not.toBeNull();
					expect(item.tooltipLink.text).toBeDefined();
					expect(item.tooltipLink.href).not.toBeNull();
					expect(item.tooltipLink.href).toBeDefined();
				});
			eligibilityResultData.programs.map(function (program) {
				expect(program.programId).not.toBeNull();
				expect(program.programId).toBeDefined();
				expect(program.programName).not.toBeNull();
				expect(program.programName).toBeDefined();
				expect(program.checked).not.toBeNull();
				expect(typeof program.checked === 'boolean').toBeTruthy();
			});
			expect(eligibilityResultPageData.content.modal).not.toBeNull();
			expect(eligibilityResultPageData.content.modal).toBeDefined();
			eligibilityResultPageData.content.modal.map(function (modal) {
				expect(modal.warningModal).not.toBeNull();
				expect(modal.warningModal).toBeDefined();
				expect(modal.warningModal.title).not.toBeNull();
				expect(modal.warningModal.title).toBeDefined();
				expect(modal.warningModal.paragraph).not.toBeNull();
				expect(modal.warningModal.paragraph).toBeDefined();
				expect(modal.warningModal.primaryButton).not.toBeNull();
				expect(modal.warningModal.primaryButton).toBeDefined();
				expect(modal.warningModal.primaryButton.href).not.toBeNull();
				expect(modal.warningModal.primaryButton.href).toBeDefined();
				expect(modal.warningModal.primaryButton.text).not.toBeNull();
				expect(modal.warningModal.primaryButton.text).toBeDefined();
				expect(modal.warningModal.secondaryButton).not.toBeNull();
				expect(modal.warningModal.secondaryButton).toBeDefined();
				expect(modal.warningModal.secondaryButton.href).not.toBeNull();
				expect(modal.warningModal.secondaryButton.href).toBeDefined();
				expect(modal.warningModal.secondaryButton.text).not.toBeNull();
				expect(modal.warningModal.secondaryButton.text).toBeDefined();
			});


			render(
				<Router>
					<EligibilityResultProgramPanel
						{...eligibilityResultPageData.content.programPanel}
						programs={eligibilityResultData.programs}
						modal={eligibilityResultPageData.content.modal}
						onCheckedChanged={() => { }}
						onWarningModalButtonClick={() => { }}
						onApplyNowButtonClick={() => { }} />
				</Router>
			);
		}, 60000);
	it('Rendering properly', () => {
		const eligibilityResultProgramPanel = mount(<Router>
			<EligibilityResultProgramPanel
				{...eligibilityResultPageData.content.programPanel}
				programs={eligibilityResultPageData.programs}
				modal={eligibilityResultPageData.content.modal}
				onCheckedChanged={() => { }}
				onWarningModalButtonClick={() => { }}
				onApplyNowButtonClick={() => { }} />
		</Router>);
		expect(eligibilityResultProgramPanel.debug()).toMatchSnapshot();
	}, 60000);

	test('Form inputDataent Input Component should have all the required props',
        () => {
           // for(const elem in inputData){
               // if (inputData) {
                        const eligibilityResultProgramPanel = new EligibilityResultProgramPanel ({
							...eligibilityResultPageData.content.programPanel,
							programs:eligibilityResultPageData.programs,
							modal:eligibilityResultPageData.content.modal,
							onCheckedChanged:() => { },
							onWarningModalButtonClick:() => { },
							onApplyNowButtonClick:() => { }

						})

	console.log("eligibilityResultProgramPanel", eligibilityResultProgramPanel);

        //turnoffSurvey is called
          
        expect(eligibilityResultProgramPanel.turnoffSurvey).toBeInstanceOf(Function);
        const turnoffSurveyMock = jest.fn(() => eligibilityResultProgramPanel.turnoffSurvey());
		turnoffSurveyMock();
		expect(turnoffSurveyMock).toHaveBeenCalled();
		
		//onSurveyCloseHandle is called
		expect(eligibilityResultProgramPanel.onSurveyCloseHandle).toBeInstanceOf(Function);
		let onSurveyCloseHandleMock = jest.fn(() => eligibilityResultProgramPanel.onSurveyCloseHandle(true));
		onSurveyCloseHandleMock.fn=jest.fn();
		onSurveyCloseHandleMock();
		expect(onSurveyCloseHandleMock).toHaveBeenCalled();
		
		//else
		const onSurveyCloseHandleMockElse = jest.fn(() => eligibilityResultProgramPanel.onSurveyCloseHandle(false));
		onSurveyCloseHandleMockElse();
		expect(onSurveyCloseHandleMockElse).toHaveBeenCalled();

		//renderSurveyModal
		expect(eligibilityResultProgramPanel.renderSurveyModal).toBeInstanceOf(Function);
        const renderSurveyModalMock = jest.fn(() => eligibilityResultProgramPanel.renderSurveyModal());
		renderSurveyModalMock();
		expect(renderSurveyModalMock).toHaveBeenCalled();

		//handleShowWarningModal
		expect(eligibilityResultProgramPanel.handleShowWarningModal).toBeInstanceOf(Function);
        const handleShowWarningModalMock = jest.fn(() => eligibilityResultProgramPanel.handleShowWarningModal({pathname:"pathname"}));
		handleShowWarningModalMock();
		expect(handleShowWarningModalMock).toHaveBeenCalled();

		//handleClose
		expect(eligibilityResultProgramPanel.handleClose).toBeInstanceOf(Function);
        const handleCloseMock = jest.fn(() => eligibilityResultProgramPanel.handleClose());
		handleCloseMock();
		expect(handleCloseMock).toHaveBeenCalled();

		//handleBlockedNavigation
		expect(eligibilityResultProgramPanel.handleBlockedNavigation).toBeInstanceOf(Function);
		//eligibilityResultProgramPanel.state.submitted =
        const handleBlockedNavigationMock = jest.fn(() => eligibilityResultProgramPanel.handleBlockedNavigation({pathname:"pathname"}));
		handleBlockedNavigationMock();
		expect(handleBlockedNavigationMock).toHaveBeenCalled();
		//else
		eligibilityResultProgramPanel.state.submitted = true;
        //const handleBlockedNavigationMock = jest.fn(() => eligibilityResultProgramPanel.handleBlockedNavigation({pathname:"pathname"}));
		handleBlockedNavigationMock();
		expect(handleBlockedNavigationMock).toHaveBeenCalled();

		//onApplyNowButtonClick
		expect(eligibilityResultProgramPanel.onApplyNowButtonClick).toBeInstanceOf(Function);
		//eligibilityResultProgramPanel.state.surveySwitchOff = false;
        const onApplyNowButtonClickMock = jest.fn(() => eligibilityResultProgramPanel.onApplyNowButtonClick());
		onApplyNowButtonClickMock();
		expect(onApplyNowButtonClickMock).toHaveBeenCalled();

		//else
		eligibilityResultProgramPanel.state.surveySwitchOff = false;
        const onApplyNowButtonClickMock1 = jest.fn(() => eligibilityResultProgramPanel.onApplyNowButtonClick());
		onApplyNowButtonClickMock1();
		expect(onApplyNowButtonClickMock1).toHaveBeenCalled();

		//setCheckedItems
		expect(eligibilityResultProgramPanel.setCheckedItems).toBeInstanceOf(Function);
		//eligibilityResultProgramPanel.state.surveySwitchOff = false;
        const setCheckedItemsMock = jest.fn(() => eligibilityResultProgramPanel.setCheckedItems());
		setCheckedItemsMock();
		expect(setCheckedItemsMock).toHaveBeenCalled();
		});
		
		
});
