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
import { getPersonList } from '../actions/userDashboard/personListService';
import * as actions from '../actions/personList/personListAction';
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
let persionListData = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/personListMockData.json");

describe('Select person list Services : ', () => {
    test('Fetch the person list Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
		persionListData = await getPersonList(languageId, stateId);
        //readNotificationsData = data;
        console.log("sdsd",persionListData);
		expect(persionListData.statusCode).toBe(200);
		persionListData = persionListData.data;
		expect(persionListData.config).not.toBeNull();
		expect(persionListData.content).not.toBeNull();
    })
});

describe('actions test', () => {
	// Actions for fetch configPublis JSon
	it('should create an action to fetch link benefits data begin', () => {
        const persons = persionListData.data;
		const expectedAction = {
            type: types.SET_PERSON_LIST,
            payload: {persons: persons}
		};
		expect(actions.setPersonList(persons)).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch link benefits data success', () => {
		const expectedAction = {
			type: types.RESET_PERSON_LIST,
			payload: {persons: []}
		};
		expect(actions.resetPersonList()).toMatchObject(expectedAction);
	}, 60000); 
	
	/* it('should create an action to fetch link benefits data error', () => {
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
    }, 60000); */

});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
    const persons = persionListData.data;
    test('creates formdata  SET_PERSON_LIST when fetching data has been done', () => {
        const expectedActions = [
            {
                type: types.SET_PERSON_LIST,
                payload: {persons: persons}
            }
        ];
        const store = mockStore({});
        store.dispatch(actions.setPersonListData(persons));
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
        
    },60000);

    test('creates formdata  RESET_PERSON_LIST when fetching data has been done', () => {
        const expectedActions = [
            {
                type: types.RESET_PERSON_LIST,
                payload: {persons: []}
            }
        ];
        const store = mockStore({});
        store.dispatch(actions.resetPersonListData());
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
        
    },60000);
});