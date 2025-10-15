import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import configureMockStore from 'redux-mock-store';
import { homeService } from '../actions/home/homeService';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import axios from 'axios';
jest.mock("axios");
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const data = require('./__mocks__/homeMockDataAxios.json');
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});


describe('HomePage Header Section Testing: ', () => {
	test('HomePage data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		homePageData = await homeService(languageId, stateId);
		//console.log(homePageData)
		homePageData = homePageData.data;
		expect(homePageData.errno).toBeUndefined();
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
});