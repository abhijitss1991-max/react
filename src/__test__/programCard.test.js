/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import ProgramCard from '../components/programCard/programCard';
import {
	eligibilityResultPageService
} from '../actions/eligibilityResult/eligibilityResultPageService';
import {
	eligibilityResultService
} from '../actions/eligibilityResult/eligibilityResultService';
import CONFIG from '../config/index';
import axios from "axios";
jest.mock("axios");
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

const data = require("./__mocks__/eligibilityResultMockData.json");
const data2 = require("./__mocks__/eligibilityResultPageMockData.json");

describe('ProgramCard Component Testing: ', () => {
	test('EligibilityResultPageService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data2);
		eligibilityResultPageData =	await eligibilityResultPageService(languageId, stateId);
		//eligibilityResultPageData = data;
		expect(eligibilityResultPageData.statusCode).toBe(200);
		eligibilityResultPageData = eligibilityResultPageData.data;
		expect(eligibilityResultPageData.errno).toBeUndefined();
		expect(eligibilityResultPageData).not.toBeNull();
		expect(eligibilityResultPageData).toBeDefined();
	}, 60000);

	test('EligibilityResultService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		eligibilityResultData = await eligibilityResultService(questionAnsjson);
		expect(eligibilityResultData.statusCode).toBe(200);
		expect(eligibilityResultData.success).toBe(true);
		expect(eligibilityResultData.message).toBe('DATA FETCHED SUCCESSFULLY');
		expect(typeof eligibilityResultData.eligible === 'boolean')
			.toBeTruthy();
		expect(eligibilityResultData.programs).not.toBeNull();
		expect(eligibilityResultData.programs.length).toBeGreaterThan(0);
	}, 60000);

	test('ProgramCard Component should have all the required props', () => {
		expect(eligibilityResultPageData.content.programPanel.content.programs)
			.not.toBeNull();
		expect(eligibilityResultPageData.content.programPanel.content.programs)
			.toBeDefined();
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
		eligibilityResultPageData.content.programPanel.content.programs.items
			.map(function (item) {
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
				eligibilityResultData.programs.map(function (program) {
					expect(program.programId).not.toBeNull();
					expect(program.programId).toBeDefined();
					expect(program.programName).not.toBeNull();
					expect(program.programName).toBeDefined();
					expect(program.checked).not.toBeNull();
					expect(typeof program.checked === 'boolean').toBeTruthy();
					render(
						<Router>
							<ProgramCard
								textAlign={eligibilityResultPageData.content
									.programPanel.content.programs.textAlign}
								item={item}
								isChecked={true}
								hasBorder={true}
								onCheckedChanged={() => { }} />
						</Router>
					);
					expect(eligibilityResultPageData).toMatchSnapshot();
				});
			});
	}, 60000);
});
