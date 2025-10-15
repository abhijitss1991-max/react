
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CreateAccount from '../components/createAccount/createAccount';
import * as actions from '../actions/home/homeActions';
import { homeService } from '../actions/home/homeService';
import * as types from '../actions/actionTypes';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import axios from "axios";
import fetchMock from 'fetch-mock';
import thunk from 'redux-thunk';
import configureMockStore from 'redux-mock-store';

jest.mock("axios");

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = require('./__mocks__/homeMockDataAxios.json');

describe('HomePage Header Section Testing: ', () => {
	test('HomePage data should not be null', async () => {

		axios.post = jest.fn().mockResolvedValue(data);
		homePageData = await homeService(languageId,stateId);
		expect(axios.post).toHaveBeenCalledTimes(1);
		homePageData = homePageData.data;
		expect(homePageData.errno).toBeUndefined();
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
});

describe('HomePage createAccount section testing', () => {
	test('createAccount section should not be null', () => {
		expect(homePageData.content.createAccount).not.toBeNull();
		expect(homePageData.content.createAccount).toBeDefined();
		render(<CreateAccount />);
		render(
			<CreateAccount
				config={{}}
				content={{
					createLink: { text: '' },
					benefits: { headline: { text: '' }, items: [] }
				}}
				onClickCreateAccount={()=>{}}
			/>
		);
	}, 60000);
	test('createAccount section should have config and content part', () => {
		expect(homePageData.content.createAccount.config).not.toBeNull();
		expect(homePageData.content.createAccount.config).toBeDefined();
		expect(homePageData.content.createAccount.content).not.toBeNull();
		expect(homePageData.content.createAccount.content).toBeDefined();
		render(
			<CreateAccount
				{...homePageData.content.createAccount}
				onClickCreateAccount={()=>{}}
			/>);
	}, 60000);
});

describe('createAccount config and content section testing', () => {
	test('createAccount config theme should not be null', () => {
		expect(homePageData.content.createAccount.config.theme).not.toBeNull();
		expect(homePageData.content.createAccount.config.theme).toBeDefined();
	}, 60000);

	test('createAccount content createLink text should not be null', () => {
		expect(
			homePageData.content.createAccount.content.createLink.text
		).not.toBeNull();
		expect(
			homePageData.content.createAccount.content.createLink.text
		).toBeDefined();
	}, 60000);

	test('createAccount content benefits part should not be null', () => {
		expect(
			homePageData.content.createAccount.content.benefits.headline.text
		).not.toBeNull();
		expect(
			homePageData.content.createAccount.content.benefits.headline.text
		).toBeDefined();

		homePageData.content.createAccount.content
			.benefits.items.map(function (item) {
				expect(item.text).not.toBeNull();
				expect(item.text).toBeDefined();
				expect(item.iconDetails.url).not.toBeNull();
				expect(item.iconDetails.url).toBeDefined();
			});
	}, 60000);
	it('Rendering without crashing', () => {
		const createAccount = mount(
			<CreateAccount
				{...homePageData.content.createAccount}
				onClickCreateAccount={()=>{}}
			/>);
		expect(createAccount.debug()).toMatchSnapshot();
	}, 60000);
});

describe('async actions test', () => {	
	afterEach(() => {
		fetchMock.restore();
	});
	test('creates FETCH_HOME_PAGE_DATA_SUCCESS when fetching data has been done', async () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=Home';

		// fetchMock.getOnce(endpoint+queryparams, {
		// 	resData: {
		// 		statusCode: 200,
		// 		success: true,
		// 		data: 'do something'
		// 	},
		// 	headers: { 'content-type': 'application/json' }
		// });

		axios.post = jest.fn().mockResolvedValue(data);
		homePageData = await homeService(languageId,stateId);
		expect(axios.post).toHaveBeenCalledTimes(1);

		const expectedActions = [
			{ type: types.FETCH_HOME_PAGE_DATA_BEGIN },
			{
				type: types.FETCH_HOME_PAGE_DATA_SUCCESS, payload: {
					data:'test'
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchHomePageData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);
});	
