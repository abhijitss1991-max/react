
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
import eligibilityResultPageReducer from '../reducers/eligibilityResultReducer/eligibilityResultPageReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import '../matchMedia.mock';
import axios from "axios";
jest.mock("axios");
import { eligibilityResultPageService } from '../actions/eligibilityResult/eligibilityResultPageService';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let eligibilityResultPageData = {};
import Adapter from 'enzyme-adapter-react-16';
import Enzyme from 'enzyme';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const data = require("./__mocks__/eligibilityResultPageMockData.json");
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('EligibilityResultPageService Container Testing: ', () => {
	test('EligibilityResultPageService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		eligibilityResultPageData =	await eligibilityResultPageService(languageId, stateId);
		//eligibilityResultPageData = data;
		expect(eligibilityResultPageData.statusCode).toBe(200);
		eligibilityResultPageData = eligibilityResultPageData.data;
		expect(eligibilityResultPageData.errno).toBeUndefined();
		expect(eligibilityResultPageData).not.toBeNull();
		expect(eligibilityResultPageData).toBeDefined();
	}, 60000);

	test('EligibilityResultPageService should have config and content section',
		() => {
			expect(eligibilityResultPageData.config).not.toBeNull();
			expect(eligibilityResultPageData.config).toBeDefined();
			expect(eligibilityResultPageData.content).not.toBeNull();
			expect(eligibilityResultPageData.content).toBeDefined();
		}, 60000);
	it('Rendering without crashing', () => {
		expect(eligibilityResultPageData).toMatchSnapshot();
	}, 60000);
});

//Reducers Checking for eligibilityResultPage
describe('Reducers checking for eligibilityResultPage',() => {
	it('should return the initial state', () => {
		expect(eligibilityResultPageReducer(undefined, {})).toEqual(initialState.eligibilityResultPageReducer);
	},60000);

	it('should handle FETCH_ELIGIBILITY_RESULT_PAGE_DATA_BEGIN', () => {
		expect(
			eligibilityResultPageReducer({}, {
				type: types.FETCH_ELIGIBILITY_RESULT_PAGE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_ELIGIBILITY_RESULT_PAGE_DATA_SUCCESS', () => {
		expect(
			eligibilityResultPageReducer({}, {
				type: types.FETCH_ELIGIBILITY_RESULT_PAGE_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				eligibilityResultPageData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_ELIGIBILITY_RESULT_PAGE_DATA_FAILURE', () => {
		expect(
			eligibilityResultPageReducer({}, {
				type: types.FETCH_ELIGIBILITY_RESULT_PAGE_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				eligibilityResultPageData: {},
				error: 'my test error'
			}
		);
	},60000);
});	