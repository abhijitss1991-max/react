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
import  CommonAPIService  from '../actions/dashboardNotificationList/notificationListService';
import DashboardNotificationListActions from '../actions/dashboardNotificationList/dashboardNotificationListActions';
import * as types from '../actions/actionTypes';
import inboxNotificationListReducer from '../reducers/dashboardNotificationList/dashboardNotificationListReducer';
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
let notificationListData = {};
let fetchNotificationList = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/notificationListMockData.json");

describe('Select  Dashboard Notification list Services : ', () => {
    test('Fetch the  Dashboard Notification list Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
        notificationListData = await CommonAPIService.dashboardNotificationListService(languageId, stateId);
        expect(notificationListData.statusCode).toBe(200);
		notificationListData = notificationListData.data;
		expect(notificationListData.config).not.toBeNull();
		expect(notificationListData.content).not.toBeNull();

		axios.post = jest.fn().mockResolvedValue(data);
        fetchNotificationList = await CommonAPIService.fetchNotificationList();
        expect(fetchNotificationList.statusCode).toBe(200);
		fetchNotificationList = notificationListData.data;
		/* expect(fetchNotificationList.config).not.toBeNull();
		expect(fetchNotificationList.content).not.toBeNull(); */

    })
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
    const notificationListDataMock = notificationListData;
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
            {type: types.LOAD_NOTIFICATION_LIST},
			{
                type: types.GET_NOTIFICATION_LIST,
                payload: {
					notificationListDataMock
				}
			}
		];
		const store = mockStore({});

		DashboardNotificationListActions.loadNotificationListPage(store.dispatch,languageId);
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		
    }, 60000); 
    
    test('creates ERROR_NOTIFICATION_LIST when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=DashboardNotificationList';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
            {type: types.LOAD_NOTIFICATION_LIST},
			{
				type: types.ERROR_NOTIFICATION_LIST, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		DashboardNotificationListActions.loadNotificationListPage(store.dispatch,languageId);
			//expect.assertions(1);
			//Promise.reject(error);
            //expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		
    },60000);

    test('creates retrievedSavedApplicationData ERROR_NOTIFICATION_LIST_DATA when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/fetchNotifications`;
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
            {type: types.LOAD_NOTIFICATION_LIST_DATA},
			{
                type: types.ERROR_NOTIFICATION_LIST_DATA,
                 payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		DashboardNotificationListActions.fetchNotificationList(store.dispatch);
            // return of async actions
           // expect.assertions(1);
			//Promise.reject(error);
            //expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		//});
        },60000);
        
        test('creates formdata  RESET_PERSON_LIST when fetching data has been done', () => {
            const expectedActions = [
                {
                    type: types.GET_NOTIFICATION_LIST,
                    payload: null
                }
            ];
            const store = mockStore({});
            DashboardNotificationListActions.clearNotificationList(store.dispatch);
                expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
            
        },60000);
}); 

describe('Reducers checking for report changes',() => {
	it('should return the initial state', () => {
		expect(inboxNotificationListReducer(undefined, {})).toEqual(initialState.inboxNotificationListReducer);
	},60000);

	it('should handle LOAD_NOTIFICATION_LIST', () => {
		expect(
			inboxNotificationListReducer({}, {
				type: types.LOAD_NOTIFICATION_LIST
			})
		).toMatchObject(
			{
                notificationListPageData: {},
                error: false,
                loading: true
			}
		);
	},60000);
	it('should handle GET_NOTIFICATION_LIST', () => {
		expect(
			inboxNotificationListReducer({}, {
				type: types.GET_NOTIFICATION_LIST,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
                error: false,
				notificationListPageData: 'my test'
			}
		);
	},60000);
	it('should handle ERROR_NOTIFICATION_LIST', () => {
		expect(
			inboxNotificationListReducer({}, {
				type: types.ERROR_NOTIFICATION_LIST,
				payload: {
					error: true
				}
			})
		).toMatchObject(
			{
				notificationListPageData: {},
                error: true,
                loading: false
			}
		);
	},60000);


    it('should handle LOAD_NOTIFICATION_LIST_DATA', () => {
		expect(
			inboxNotificationListReducer({}, {
                type: types.LOAD_NOTIFICATION_LIST_DATA,
                payload: null
			})
		).toMatchObject(
			{
                fetchNotificationGridData: [],
                error: false,
                loading: true
			}
		);
	},60000);
	it('should handle FETCH_NOTIFICATION_LIST_DATA', () => {
		expect(
			inboxNotificationListReducer({}, {
				type: types.FETCH_NOTIFICATION_LIST_DATA,
				payload: 'some data'
			})
		).toMatchObject(
			{
                fetchNotificationGridData: 'some data',
                error: false,
                loading: false
			}
		);
	},60000);
	it('should handle ERROR_NOTIFICATION_LIST_DATA', () => {
		expect(
			inboxNotificationListReducer({}, {
				type: types.ERROR_NOTIFICATION_LIST_DATA,
				payload: null
			})
		).toMatchObject(
			{
				//fetchNotificationGridData: [],
                error: true,
                loading: false
			}
		);
    },60000);
    
    it('should handle GET_ATTACHMENT_DETAILS', () => {
		expect(
			inboxNotificationListReducer({}, {
				type: types.GET_ATTACHMENT_DETAILS,
				payload: 'some data'
			})
		).toMatchObject(
			{
				notificationAttachment: 'some data',
                error: true,
                loading: false
			}
		);
    },60000);
    
    
});
