
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { shallow } from 'enzyme';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import { homeService } from '../actions/home/homeService';
import homeReducer from '../reducers/home/homeReducer';
import * as types from '../actions/actionTypes';
import * as actions from '../actions/home/homeActions';
import { initialState } from '../reducers/initialState';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
import Adapter from 'enzyme-adapter-react-16';
import Enzyme from 'enzyme';
import axios from "axios";
jest.mock("axios");

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

const data = require('./__mocks__/homeMockData.json');

describe('HomePage Section Testing: ', () => {
	test('HomePage data should not be null', async () => {
		try {
			//homePageData = await homeService(languageId, stateId);
			axios.post = jest.fn().mockResolvedValue(data);
			homePageData = await homeService(languageId, stateId);	
			//homePageData = data;
			expect(homePageData.statusCode).toBe(200);
			homePageData = homePageData.data;
			expect(homePageData.errno).toBeUndefined();
			expect(homePageData).not.toBeNull();
			expect(homePageData).toBeDefined();
		}
		catch (err) {
			expect(err).toBeDefined();
		}
	}, 60000);

	test('HomePage header section should have config and content section',
		() => {
			expect(homePageData.config).not.toBeNull();
			expect(homePageData.config).toBeDefined();
			expect(homePageData.content).not.toBeNull();
			expect(homePageData.content).toBeDefined();
		}, 60000);
	it('Rendering without crashing', () => {
		expect(homePageData).toMatchSnapshot(homePageData);
	}, 60000);
});

describe('HomePage Section Testing: ', () => {
	const  homePageData = {};
	const  error = "error";
	it('should create an action to fetch dashboard review label data', () => {
		const expectedAction = {
			type: types.FETCH_HOME_PAGE_DATA_BEGIN
		};
		expect(actions.fetchHomePageDataBegin ()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch dashboard review label data', () => {
		const expectedAction = {
			type: types.FETCH_HOME_PAGE_DATA_SUCCESS,
			payload: { homePageData }
		};
		expect(actions.fetchHomePageDataSuccess(homePageData)).toEqual(expectedAction);
	}, 60000);

	it('should create an action to fetch dashboard review label data', () => {
		const expectedAction = {
			type: types.FETCH_HOME_PAGE_DATA_FAILURE,
			payload: { error }
		};
		expect(actions.fetchHomePageDataFailure(error)).toEqual(expectedAction);
	}, 60000);
});

/* describe('fetching the labes', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const planProviderData  = planProviderReviewDetails;
	test('creates FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson`;
		
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN},
			{
				type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS,
	            payload: { ...planProviderData }
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPlanProviderReviewJsonData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); */

//Reducers Checking for home
describe('Reducers checking for home',() => {
	it('should return the initial state', () => {
		expect(homeReducer(undefined, {})).toEqual(initialState.homeReducer);
	},60000);

	it('should handle FETCH_HOME_PAGE_DATA_BEGIN', () => {
		expect(
			homeReducer({}, {
				type: types.FETCH_HOME_PAGE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_HOME_PAGE_DATA_SUCCESS', () => {
		expect(
			homeReducer({}, {
				type: types.FETCH_HOME_PAGE_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				homePageData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_HOME_PAGE_DATA_FAILURE', () => {
		expect(
			homeReducer({}, {
				type: types.FETCH_HOME_PAGE_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				homePageData: [],
				error: 'my test error'
			}
		);
	},60000);
});