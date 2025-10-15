import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import {linkBenefitsSuccessService} from '../actions/linkBenefitsSuccess/linkBenefitsSuccessService';
import * as actions from '../actions/linkBenefitsSuccess/linkBenefitsSuccessActions';
import * as types from '../actions/actionTypes';
import linkBenefitsSuccessReducer from '../reducers/linkBenefitsSuccess/linkBenefitsSuccessReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';

import axios from 'axios';
import expect from 'expect';



Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let linkBenefitsSuccessData = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/linkBenefitsSuccessMockData.json");

describe('Select report changes Services : ', () => {
    test('Fetch the report changes Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
		linkBenefitsSuccessData = await linkBenefitsSuccessService(languageId, stateId);
		//updateSecurityQuestionsData = data;
		expect(linkBenefitsSuccessData.statusCode).toBe(200);
		linkBenefitsSuccessData = linkBenefitsSuccessData.data;
		expect(linkBenefitsSuccessData.config).not.toBeNull();
		expect(linkBenefitsSuccessData.content).not.toBeNull();
	  
    })
});

describe('actions test', () => {
	// Actions for fetch configPublis JSon
	it('should create an action to fetch link benefits data begin', () => {
		const expectedAction = {
			type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_BEGIN
		};
		expect(actions.fetchLinkBenefitsSuccessDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch link benefits data success', () => {
		const data = linkBenefitsSuccessData.data;		
		const expectedAction = {
			type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_SUCCESS,
			payload: {data}
		};
		expect(actions.fetchLinkBenefitsSuccessDataSuccess(data)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch link benefits data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_FAILURE,
				payload: { error }
		};
		expect(actions.fetchLinkBenefitsSuccessDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const linkBenefitsSuccessDataMock = linkBenefitsSuccessData;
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
			{ type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_BEGIN },
			{
                type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_SUCCESS,
                payload: {
					linkBenefitsSuccessDataMock
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchLinkBenefitsSuccessData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    }, 60000); 
    
    test('creates FETCH_LINK_BENEFITS_SUCCESS_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=LinkBenefitsSuccess';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_BEGIN },
			{
				type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchLinkBenefitsSuccessData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);

}); 

describe('Reducers checking for link Benefits Success Data',() => {
	it('should return the initial state', () => {
		expect(linkBenefitsSuccessReducer(undefined, {})).toEqual(initialState.linkBenefitsSuccessReducer);
	},60000);

	it('should handle FETCH_LINK_BENEFITS_SUCCESS_DATA_BEGIN', () => {
		expect(
			linkBenefitsSuccessReducer({}, {
				type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_BEGIN
			})
		).toMatchObject(
			{
			}
		);
	},60000);
	it('should handle FETCH_LINK_BENEFITS_SUCCESS_DATA_SUCCESS', () => {
		expect(
			linkBenefitsSuccessReducer({}, {
				type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
				linkBenefitsSuccessData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_LINK_BENEFITS_SUCCESS_DATA_FAILURE', () => {
		expect(
			linkBenefitsSuccessReducer({}, {
				type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				linkBenefitsSuccessData: {},
				error: 'my test error'
			}
		);
	},60000);

});
