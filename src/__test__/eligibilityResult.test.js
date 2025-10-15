
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import { shallow } from 'enzyme';
import * as types from '../actions/actionTypes';
import eligibilityResultReducer from '../reducers/eligibilityResultReducer/eligibilityResultReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import {
	eligibilityResultService
} from '../actions/eligibilityResult/eligibilityResultService';
import axios from "axios";
jest.mock("axios");
const data = require("./__mocks__/eligibilityResultMockData.json");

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
import Enzyme from 'enzyme';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('EligibilityResultService Container Testing: ', () => {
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

	test('EligibilityResultService section should have Programs', () => {
		eligibilityResultData.programs.map(function (program) {
			expect(program.programId).not.toBeNull();
			expect(program.programId).toBeDefined();
			expect(program.programName).not.toBeNull();
			expect(program.programName).toBeDefined();
			expect(program.checked).not.toBeNull();
			expect(typeof program.checked === 'boolean').toBeTruthy();
		});
	}, 60000);
	it('Rendering properly', () => {
		expect(eligibilityResultData.programs).toMatchSnapshot();
	}, 60000);
});

//Reducers Checking for eligibilityResultData
describe('Reducers checking for eligibilityResultData',() => {
	it('should return the initial state', () => {
		expect(eligibilityResultReducer(undefined, {})).toEqual(initialState.eligibilityResultReducer);
	},60000);

	it('should handle FETCH_ELIGIBILITY_RESULT_DATA_BEGIN', () => {
		expect(
			eligibilityResultReducer({}, {
				type: types.FETCH_ELIGIBILITY_RESULT_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_ELIGIBILITY_RESULT_DATA_SUCCESS', () => {
		expect(
			eligibilityResultReducer({}, {
				type: types.FETCH_ELIGIBILITY_RESULT_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				eligibilityResultData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_ELIGIBILITY_RESULT_DATA_FAILURE', () => {
		expect(
			eligibilityResultReducer({}, {
				type: types.FETCH_ELIGIBILITY_RESULT_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				eligibilityResultData: {},
				error: 'my test error'
			}
		);
	},60000);

	// //Reducers checking for SET_ELIGIBILITY_PROGRAM_DATA
	// it('should handle SET_ELIGIBILITY_PROGRAM_DATA', () => {
	// 	const eligibilityResultData = {
	// 		eligibilityResultData:{
	// 			programs: {} 
	// 		}
	// 	}
	// 	expect(
	// 		eligibilityResultReducer({...eligibilityResultData}, {
	// 			type: types.SET_ELIGIBILITY_PROGRAM_DATA,
	// 			payload: {
	// 				headline:'Welcome',
	// 				text: 'World'
	// 			}
	// 		})
	// 	).toMatchObject(
	// 		{
	// 			...eligibilityResultData
	// 		}
	// 	);
	// },60000);

	//Reducers checking for SET_ALL_ELIGIBILITY_PROGRAM_DATA
	it('should handle SET_ALL_ELIGIBILITY_PROGRAM_DATA', () => {
		const eligibilityResultData = {
			eligibilityResultData: {}
		}
		expect(
			eligibilityResultReducer({...eligibilityResultData}, {
				type: types.SET_ALL_ELIGIBILITY_PROGRAM_DATA,
				payload: {
					eligible: 'hello',
					programs: 'welcome'
				}
			})
		).toMatchObject(
			{
				...eligibilityResultData
			}
		);
	},60000);

	//Reducers checking for RESET_ELIGIBILITY_PROGRAM_DATA
	it('should handle RESET_ELIGIBILITY_PROGRAM_DATA', () => {
		const eligibilityResultData = {
			eligibilityResultData: {}
		}
		expect(
			eligibilityResultReducer({...eligibilityResultData}, {
				type: types.RESET_ELIGIBILITY_PROGRAM_DATA,
				payload: {
					programId: 'P02',
					programName: 'TANF',
					checked: false
				}
			})
		).toMatchObject(
			{
				...eligibilityResultData
			}
		);
	},60000);
});	
