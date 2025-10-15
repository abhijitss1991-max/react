import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { welcomeIntroductionService } from '../actions/welcomeIntroduction/welcomeIntroductionService';
import welcomeIntroductionReducer from '../reducers/welcomeIntroduction/welcomeIntroductionReducer';
import * as actions from '../actions/welcomeIntroduction/welcomeIntroductionActions';
import * as types from '../actions/actionTypes';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme'; 
import expect from 'expect';
import axios from "axios";
jest.mock("axios");
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
//const data = require('./__mocks__/listItemMockdata.json');
//const welcomeAndIntroductionData = require("./__mocks__/createAccountMockData.json");

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let welcomeAndIntroductionData = {};
let data = require("./__mocks__/listItemMockData.json");


Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
describe('ListItem component testing', () => {
    test('welcomeAndIntroductionData should not be null', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
        welcomeAndIntroductionData = await welcomeIntroductionService(languageId, stateId);
        expect(welcomeAndIntroductionData.statusCode).toBe(200);
    }, 60000);

    test('welcomeAndIntroductionData should have config and content section', () => {
        expect(welcomeAndIntroductionData.data.config).not.toBeNull();
        expect(welcomeAndIntroductionData.data.config).toBeDefined();
        expect(welcomeAndIntroductionData.data.content).not.toBeNull();
        expect(welcomeAndIntroductionData.data.content).toBeDefined();
    }, 60000);

});

describe('Actions test for DashboardPage', () => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_WELCOME_INTRODUCTION_DATA_BEGIN
		};
		expect(actions.fetchWelcomeIntroductionDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_WELCOME_INTRODUCTION_DATA_SUCCESS,
			payload: {
				welcomeIntroductionData: 'test'
			}
		};
		expect(actions.fetchWelcomeIntroductionDataSuccess('test')).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_WELCOME_INTRODUCTION_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchWelcomeIntroductionDataFailure(err)).toMatchObject(expectedAction);
    },60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const welcomeAndIntroductionDataMock = welcomeAndIntroductionData;
	test('creates  when fetching data has been done', () => {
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
			{ type: types.FETCH_WELCOME_INTRODUCTION_DATA_BEGIN },
			{
                type: types.FETCH_WELCOME_INTRODUCTION_DATA_SUCCESS,
                payload: {
					welcomeAndIntroductionDataMock
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchWelcomeIntroductionData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    }, 60000); 
    
    test('creates FETCH_WELCOME_INTRODUCTION_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=WelcomeIntroduction';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_WELCOME_INTRODUCTION_DATA_BEGIN },
			{
				type: types.FETCH_WELCOME_INTRODUCTION_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchWelcomeIntroductionData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);

});

describe('Reducers checking for welcome introduction data', () => {
	it('should return the initial state', () => {
		expect(welcomeIntroductionReducer(undefined, {})).toEqual(initialState.welcomeIntroductionReducer);
	}, 60000);

	it('should handle FETCH_WELCOME_INTRODUCTION_DATA_BEGIN', () => {
		expect(
			welcomeIntroductionReducer({}, {
				type: types.FETCH_WELCOME_INTRODUCTION_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	}, 60000);
	it('should handle FETCH_WELCOME_INTRODUCTION_DATA_SUCCESS', () => {
		expect(
			welcomeIntroductionReducer({}, {
				type: types.FETCH_WELCOME_INTRODUCTION_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				welcomeIntroductionData: 'my test'
			}
		);
	}, 60000);
	it('should handle FETCH_WELCOME_INTRODUCTION_DATA_FAILURE', () => {
		expect(
			welcomeIntroductionReducer({}, {
				type: types.FETCH_WELCOME_INTRODUCTION_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				welcomeIntroductionData: {},
				error: 'my test error'
			}
		);
    }, 60000);
});