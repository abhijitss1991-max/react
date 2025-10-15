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
import {userReportChangesService} from '../actions/reportChanges/reportChangesService';
import * as actions from '../actions/reportChanges/reportChangesActions';
import * as types from '../actions/actionTypes';
import reportChangesReducer from '../reducers/reportChanges/reportChangesReducer';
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
let reportChangesData = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/reportChangesMockData.json");

describe('Select report changes Services : ', () => {
    test('Fetch the report changes Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
		reportChangesData = await userReportChangesService(languageId, stateId);
		//updateSecurityQuestionsData = data;
		expect(reportChangesData.statusCode).toBe(200);
		reportChangesData = reportChangesData.data;
		expect(reportChangesData.config).not.toBeNull();
		expect(reportChangesData.content).not.toBeNull();
	})
});
describe('actions test', () => {
	// Actions for fetch configPublis JSon
	it('should create an action to fetch report changes data begin', () => {
		const expectedAction = {
			type: types.FETCH_USER_REPORT_CHANGES_DATA_BEGIN
		};
		expect(actions.fetchUserReportChangesDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch report changes data success', () => {
		const userReportChangesData = reportChangesData.data;		
		const expectedAction = {
			type: types.FETCH_USER_REPORT_CHANGES_DATA_SUCCESS,
			payload: {userReportChangesData}
		};
		expect(actions.fetchUserReportChangesDataSuccess(userReportChangesData)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch report changes data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_USER_REPORT_CHANGES_DATA_FAILURE,
				payload: { error }
		};
		expect(actions.fetchUserReportChangesDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const reportChangesDataMock = reportChangesData;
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
			{ type: types.FETCH_USER_REPORT_CHANGES_DATA_BEGIN },
			{
                type: types.FETCH_USER_REPORT_CHANGES_DATA_SUCCESS,
                payload: {
					reportChangesDataMock
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchUserReportChangesData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    }, 60000); 
    
    test('creates FETCH_USER_REPORT_CHANGES_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=ReportChanges';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_USER_REPORT_CHANGES_DATA_BEGIN },
			{
				type: types.FETCH_USER_REPORT_CHANGES_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchUserReportChangesData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);

}); 

describe('Reducers checking for report changes',() => {
	it('should return the initial state', () => {
		expect(reportChangesReducer(undefined, {})).toEqual(initialState.reportChangesReducer);
	},60000);

	it('should handle FETCH_USER_REPORT_CHANGES_DATA_BEGIN', () => {
		expect(
			reportChangesReducer({}, {
				type: types.FETCH_USER_REPORT_CHANGES_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
                error: null
			}
		);
	},60000);
	it('should handle FETCH_USER_REPORT_CHANGES_DATA_SUCCESS', () => {
		expect(
			reportChangesReducer({}, {
				type: types.FETCH_USER_REPORT_CHANGES_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
				userReportChangesData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_USER_REPORT_CHANGES_DATA_FAILURE', () => {
		expect(
			reportChangesReducer({}, {
				type: types.FETCH_USER_REPORT_CHANGES_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				userReportChangesData: {},
				error: 'my test error'
			}
		);
	},60000);

});
