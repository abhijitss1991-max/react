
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
import { helpService } from '../actions/help/helpService';
import helpReducer from '../reducers/help/helpReducer';
import * as types from '../actions/actionTypes';
import { initialState } from '../reducers/initialState';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let helpPageData = {};
import Adapter from 'enzyme-adapter-react-16';
import Enzyme from 'enzyme';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('HelpPage Section Testing: ', () => {
	test('HelpPage data should not be null', async () => {
		try {
			helpPageData = await helpService(languageId, stateId);
			expect(helpPageData.statusCode).toBe(200);
			helpPageData = helpPageData.data;
			expect(helpPageData.errno).toBeUndefined();
			expect(helpPageData).not.toBeNull();
			expect(helpPageData).toBeDefined();
		}
		catch (err) {
			expect(err).toBeDefined();
		}
	}, 60000);

	test('HelpPage header section should have config and content section',
		() => {
			let helpPageData = {config:{}, content:{}};
			//console.log("helpPageData", helpPageData);
			expect(helpPageData.config).not.toBeNull();
			expect(helpPageData.config).toBeDefined();
			expect(helpPageData.content).not.toBeNull();
			expect(helpPageData.content).toBeDefined();
		}, 60000);
	it('Rendering without crashing', () => {
		expect(helpPageData).toMatchSnapshot();
	}, 60000);
});

//Reducers Checking for help
describe('Reducers checking for help',() => {
	it('should return the initial state', () => {
		expect(helpReducer(undefined, {})).toEqual(initialState.helpReducer);
	},60000);

	it('should handle FETCH_HELP_PAGE_DATA_BEGIN', () => {
		expect(
			helpReducer({}, {
				type: types.FETCH_HELP_PAGE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_HELP_PAGE_DATA_SUCCESS', () => {
		expect(
			helpReducer({}, {
				type: types.FETCH_HELP_PAGE_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				helpPageData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_HELP_PAGE_DATA_FAILURE', () => {
		expect(
			helpReducer({}, {
				type: types.FETCH_HELP_PAGE_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				helpPageData: [],
				error: 'my test error'
			}
		);
	},60000);
});