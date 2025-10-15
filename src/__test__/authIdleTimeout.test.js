import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { authIdleTimeoutService } from '../actions/authIdleTimeout/authIdleTimeoutService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import Auth from '../auth';
import * as actions from '../actions/authIdleTimeout/authIdleTimeoutActions';
import * as types from '../actions/actionTypes';
import authIdleTimeoutReducer from '../reducers/authIdleTimeout/authIdleTimeoutReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import axios from "axios";
jest.mock("axios");

const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let authIdleTimeoutData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

const cstState = {
    timeout: CONFIG.idleTimeout,
    showModal: false,
    userLoggedIn: false,
    isTimedOut: false
};


Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = require("./__mocks__/authIdleTimeoutMockdata.json");

//Auth component render testing
describe('auth component testing', () => {
	test('authIdleTimeoutData should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		authIdleTimeoutData = await authIdleTimeoutService(languageId,stateId);
        expect(authIdleTimeoutData.statusCode).toBe(200);
        console.log('authIdleTimeoutData.data.content = ', authIdleTimeoutData.data.content);
		authIdleTimeoutData = authIdleTimeoutData.data;
	},60000);
	test('authIdleTimeoutData should have content section',() =>{
		expect(authIdleTimeoutData.content).not.toBeNull();
		expect(authIdleTimeoutData.content).toBeDefined();
	},60000);
	test('authIdleTimeoutData config section should not be null',() =>{
		expect(authIdleTimeoutData.content.modal.config).not.toBeNull();
		expect(authIdleTimeoutData.content.modal.config).toBeDefined();
	},60000);
	test('authIdleTimeoutData content section should not be null',() =>{
		expect(authIdleTimeoutData.content.modal.content.timeoutModal).not.toBeNull();
		expect(authIdleTimeoutData.content.modal.content.timeoutModal).toBeDefined();
	},60000);
});

//Actions test for  AuthIdleTimeout
describe('Actions test for AuthIdleTimeout',() => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_AUTH_IDLETIMEOUT_DATA_BEGIN
		};
		expect(actions.fetchAuthIdleTimeoutDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_AUTH_IDLETIMEOUT_DATA_SUCCESS,
			payload: {
				data: 'test'
			}
		};
		expect(actions.fetchAuthIdleTimeoutDataSuccess('test')).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_AUTH_IDLETIMEOUT_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchAuthIdleTimeoutDataFailure(err)).toMatchObject(expectedAction);
	},60000);
});

//Reducers Checking for AuthIdleTimeout
describe('Reducers checking for AuthIdleTimeout',() => {
	it('should return the initial state', () => {
		expect(authIdleTimeoutReducer(undefined, {})).toEqual(initialState.authIdleTimeoutReducer);
	},60000);
	it('should handle FETCH_AUTH_IDLETIMEOUT_DATA_BEGIN', () => {
		expect(
			authIdleTimeoutReducer({}, {
				type: types.FETCH_AUTH_IDLETIMEOUT_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_AUTH_IDLETIMEOUT_DATA_SUCCESS', () => {
		expect(
			authIdleTimeoutReducer({}, {
				type: types.FETCH_AUTH_IDLETIMEOUT_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				authIdleTimeoutData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_AUTH_IDLETIMEOUT_DATA_FAILURE', () => {
		expect(
			authIdleTimeoutReducer({}, {
				type: types.FETCH_AUTH_IDLETIMEOUT_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				authIdleTimeoutData: {},
				error: 'my test error'
			}
		);
	},60000);
});	

//Service call checking for AuthIdleTimeout
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
test('creates FETCH_AUTH_IDLETIMEOUT_DATA_SUCCESS when fetching data has been done', () => {
	const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	let queryparams = `languageId=${languageId}`;
	queryparams += `&stateId=${stateId}`;
	queryparams += '&screenName=IdleTimeout';

	fetchMock.getOnce(endpoint+queryparams, {
		resData: {
			statusCode: 200,
			success: true,
			data: 'do something'
		},
		headers: { 'content-type': 'application/json' }
	});

	const expectedActions = [
		{ type: types.FETCH_AUTH_IDLETIMEOUT_DATA_BEGIN },
		{
			type: types.FETCH_AUTH_IDLETIMEOUT_DATA_SUCCESS, payload: {
				data: {
					userId: 'rahul2911',
					consumerAccountId: 7
				}
			}
		}
	];
	const store = mockStore({});

	return store.dispatch(actions.fetchAuthIdleTimeoutData(languageId, stateId)).then(() => {
		// return of async actions
		expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
	});
},60000);
});
