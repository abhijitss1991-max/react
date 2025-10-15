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
import { readNotificationJSONService } from '../actions/notificationsInbox/notificationsInboxService';
import * as actions from '../actions/notificationsInbox/notificationsInboxActions';
import * as types from '../actions/actionTypes';
import notificationsInboxReducer from '../reducers/notificationsInbox/notificationsInboxReducer';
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
let readNotificationsData = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/readNotificationsMockData.json");

describe('Select report changes Services : ', () => {
    test('Fetch the report changes Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
		readNotificationsData = await readNotificationJSONService(languageId, stateId);
		//readNotificationsData = data;
		expect(readNotificationsData.statusCode).toBe(200);
		readNotificationsData = readNotificationsData.data;
		expect(readNotificationsData.config).not.toBeNull();
		expect(readNotificationsData.content).not.toBeNull();
    })
});

describe('actions test', () => {
	// Actions for fetch configPublis JSon
	it('should create an action to fetch link benefits data begin', () => {
		const expectedAction = {
			type: types.FETCH_NOTIFICATIONS_INBOX_DATA_BEGIN
		};
		expect(actions.fetchNotificationsInboxDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch link benefits data success', () => {
		const data = readNotificationsData.data;		
		const expectedAction = {
			type: types.FETCH_NOTIFICATIONS_INBOX_DATA_SUCCESS,
			payload: {data}
		};
		expect(actions.fetchNotificationsInboxDataSuccess(data)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch link benefits data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_NOTIFICATIONS_INBOX_DATA_FAILURE,
				payload: { error }
		};
		expect(actions.fetchNotificationsInboxDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);

    it('should create an action to fetch link benefits data error', () => {
		const data = readNotificationsData.data;
		const expectedAction = {
			type: types.FETCH_NOTIFICATIONS_INBOX_DATA_INVALID,
            payload: {data}
		};
		expect(actions.fetchNotificationsInboxDataInvalid(data)).toMatchObject(expectedAction);
    }, 60000);

    it('should create an action to fetch link benefits data begin', () => {
		const expectedAction = {
			type: types.UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN
		};
		expect(actions.uploadDocumentScanResultBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch link benefits data success', () => {
		const data = readNotificationsData.data;		
		const expectedAction = {
			type: types.UPLOAD_DOCUMENT_SCAN_RESULT_SUCCESS,
			payload: {data}
		};
		expect(actions.uploadDocumentScanResultSuccess(data)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch link benefits data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.UPLOAD_DOCUMENT_SCAN_RESULT_FAILURE,
				payload: { error }
		};
		expect(actions.uploadDocumentScanResultFailure(error)).toMatchObject(expectedAction);
    }, 60000);

});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const readNotificationsDataMock = readNotificationsData;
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
			{ type: types.FETCH_NOTIFICATIONS_INBOX_DATA_BEGIN },
			{
                type: types.FETCH_NOTIFICATIONS_INBOX_DATA_SUCCESS,
                payload: {
					readNotificationsDataMock
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.readNotificationJSONData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    }, 60000); 
    
    test('creates FETCH_NOTIFICATIONS_INBOX_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=ReadNotifications';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_NOTIFICATIONS_INBOX_DATA_BEGIN },
			{
				type: types.FETCH_NOTIFICATIONS_INBOX_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.readNotificationJSONData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);

    test('creates  GET_NOTIFICATION_LIST when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/readMessage`;
        const notificationData ={};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{
				type: types.GET_NOTIFICATION_LIST, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.fectchNotificationsInboxData(notificationData)).then(() => {
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);
    
    test('creates  FETCH_NOTIFICATIONS_INBOX_DATA_FAILURE when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/readMessage`;
        const notificationData ={};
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
				type: types.FETCH_NOTIFICATIONS_INBOX_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.fectchNotificationsInboxData(notificationData)).catch((error) => {
            // return of async actions
            expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
		});
    },60000);
    
    test('creates  read Attachment failure when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/readAttachment`;
        const attachmentData ={};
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
				type: types.FETCH_NOTIFICATIONS_INBOX_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.fectchNotificationsAttachmentData(attachmentData)).catch((error) => {
            // return of async actions
            expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
		});
    },60000);

    test('creates  scan result failure when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/getDocumentScanResult`;
        const attachmentData ={};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
            { type: types.UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN },
			{
				type: types.UPLOAD_DOCUMENT_SCAN_RESULT_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.downloadAttachmentScanResult(attachmentData)).catch((error) => {
            // return of async actions
            //expect.assertions(1);
			//Promise.reject(error);
            //expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);
}); 

describe('Reducers checking for notification inbox Success Data',() => {
	it('should return the initial state', () => {
		expect(notificationsInboxReducer(undefined, {})).toEqual(initialState.notificationsInboxReducer);
	},60000);

	it('should handle FETCH_NOTIFICATIONS_INBOX_DATA_BEGIN', () => {
		expect(
			notificationsInboxReducer({}, {
				type: types.FETCH_NOTIFICATIONS_INBOX_DATA_BEGIN
			})
		).toMatchObject(
			{
                loading: true,
			    error: null
			}
		);
	},60000);
	it('should handle FETCH_NOTIFICATIONS_INBOX_DATA_SUCCESS', () => {
		expect(
			notificationsInboxReducer({}, {
				type: types.FETCH_NOTIFICATIONS_INBOX_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
				notificationsInboxData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_ADDRESS_SUGGESTIONS_DATA_FAILURE', () => {
		expect(
			notificationsInboxReducer({}, {
				type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				notificationsInboxData: {},
				error: 'my test error'
			}
		);
	},60000);

});
