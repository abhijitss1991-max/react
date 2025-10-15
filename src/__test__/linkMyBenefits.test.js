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
import {linkBenefitsService} from '../actions/linkMyBenefits/linkMyBenefitsService';
import * as actions from '../actions/linkMyBenefits/linkMyBenefitsActions';
import * as types from '../actions/actionTypes';
import linkMyBenefitsReducer from '../reducers/linkMyBenefits/linkMyBenefitsReducer';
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
let linkBenefitsData = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/linkMyBenefitsMockData.json");

describe('Select report changes Services : ', () => {
    test('Fetch the report changes Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
		linkBenefitsData = await linkBenefitsService(languageId, stateId);
		//updateSecurityQuestionsData = data;
		expect(linkBenefitsData.statusCode).toBe(200);
		linkBenefitsData = linkBenefitsData.data;
		expect(linkBenefitsData.config).not.toBeNull();
		expect(linkBenefitsData.content).not.toBeNull();
    })
});

describe('actions test', () => {
	// Actions for fetch configPublis JSon
	it('should create an action to fetch link my benefits data begin', () => {
		const expectedAction = {
			type: types.FETCH_LINK_BENEFITS_DATA_BEGIN
		};
		expect(actions.fetchLinkMyBenefitsDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch link my benefits data success', () => {
		const data = linkBenefitsData.data;		
		const expectedAction = {
			type: types.FETCH_LINK_BENEFITS_DATA_SUCCESS,
			payload: {data}
		};
		expect(actions.fetchLinkMyBenefitsDataSuccess(data)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch link my benefits data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_LINK_BENEFITS_DATA_FAILURE,
			payload: { error }
		};
		expect(actions.fetchLinkMyBenefitsDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);

    it('should create an action to saving the data begin', () => {
		const expectedAction = {
			type: types.SAVE_LINK_BENEFITS_DATA_BEGIN
		};
		expect(actions.saveLinkMyBenefitsDataBegin()).toEqual(expectedAction);
    },60000);
	it('should create an action for saving data successful', () => {
        const linkMyBenefitsData = linkBenefitsData.data;
		const expectedAction = {
			type: types.SAVE_LINK_BENEFITS_DATA_SUCCESS,
			payload: {
				data: linkMyBenefitsData
			}
		};
		expect(actions.saveLinkMyBenefitsDataSuccess(linkMyBenefitsData)).toMatchObject(expectedAction);
	},60000);
	it('should create an action for saving data failure', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.SAVE_LINK_BENEFITS_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.saveLinkMyBenefitsDataFailure(err)).toMatchObject(expectedAction);
    },60000);
    it('should create an action to fetch validate fetchAppSummaryAPIData data inValid', () => {
		const expectedAction = {
			type: types.VALIDATE_LINK_BENEFITS_DATA_INVALID,
			payload: {
				data: 'test'
			}
		};
		expect(actions.validateLinkMyBenefitsDataInvalid('test')).toMatchObject(expectedAction);
    },60000);
    
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const linkMyBenefitsData = linkBenefitsData.data;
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
			{ type: types.FETCH_LINK_BENEFITS_DATA_BEGIN },
			{
                type: types.FETCH_LINK_BENEFITS_DATA_SUCCESS,
                payload: {
					linkMyBenefitsData
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchLinkMyBenefitsData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    }, 60000); 
    
    test('creates FETCH_USER_REPORT_CHANGES_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=LinkMyBenefits';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_LINK_BENEFITS_DATA_BEGIN },
			{
				type: types.FETCH_LINK_BENEFITS_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchLinkMyBenefitsData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);

	test('creates retrievedSavedApplicationData SAVE_LINK_BENEFITS_DATA_FAILURE when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/linkBenefits`;
        const linkMyBenefitsData ={};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{
				type: types.SAVE_LINK_BENEFITS_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.saveLinkMyBenefitsData(languageId, linkMyBenefitsData)).catch((error) => {
            // return of async actions
            expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
		});
	},60000);
}); 

describe('Reducers checking for link my benefits',() => {
	it('should return the initial state', () => {
		expect(linkMyBenefitsReducer(undefined, {})).toEqual(initialState.linkMyBenefitsReducer);
	},60000);

	it('should handle FETCH_LINK_BENEFITS_DATA_BEGIN', () => {
		expect(
			linkMyBenefitsReducer({}, {
				type: types.FETCH_LINK_BENEFITS_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
                error: null
			}
		);
	},60000);
	it('should handle FETCH_LINK_BENEFITS_DATA_SUCCESS', () => {
		expect(
			linkMyBenefitsReducer({}, {
				type: types.FETCH_LINK_BENEFITS_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
				linkMyBenefitsData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_LINK_BENEFITS_DATA_FAILURE', () => {
		expect(
			linkMyBenefitsReducer({}, {
				type: types.FETCH_LINK_BENEFITS_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				linkMyBenefitsData: {},
				error: 'my test error'
			}
		);
	},60000);

    it('should handle SAVE_LINK_BENEFITS_DATA_BEGIN', () => {
		expect(
			linkMyBenefitsReducer({}, {
				type: types.SAVE_LINK_BENEFITS_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
                error: null
			}
		);
    },60000);
    
	it('should handle SAVE_LINK_BENEFITS_DATA_SUCCESS', () => {
		expect(
			linkMyBenefitsReducer({}, {
				type: types.SAVE_LINK_BENEFITS_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
                invalidData: {},
				linkMyBenefitsDataJson: 'my test'
			}
		);
	},60000);

	it('should handle SAVE_LINK_BENEFITS_DATA_FAILURE', () => {
		expect(
			linkMyBenefitsReducer({}, {
				type: types.SAVE_LINK_BENEFITS_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
                linkMyBenefitsDataJson: {},
				error: 'my test error'
            }
		);
    },60000);
    
    it('should handle VALIDATE_LINK_BENEFITS_DATA_INVALID', () => {
		expect(
			linkMyBenefitsReducer({}, {
				type: types.VALIDATE_LINK_BENEFITS_DATA_INVALID,
				payload: {
					data: 'my test'
				}
			})
		).toMatchObject(
			{
				loading: false,
                invalidData: 'my test',
                linkMyBenefitsDataJson: {}
			}
		);
    },60000);
    
});
