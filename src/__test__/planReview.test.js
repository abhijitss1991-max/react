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
import { loginService } from '../actions/login/loginService';
import PlanSelectionComponent from '../components/planSelection/planSelectionComponent';
import * as actions from '../actions/planProviderReview/planProviderReviewAction';
import * as types from '../actions/actionTypes';
import loginReducer from '../reducers/login/loginReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';

import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import {fetchProviderReviewJsonService} from '../actions/planProviderReview/planProviderReviewService';



Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let planSelectionData = {};
const validData = {};
//const defaultLangId = languageId;

const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let planReviewData = {};
/*****Service */

jest.mock('axios');


describe('Select plan Services : ', () => {
    test('Fetch the label JSON Service', async () => {
			planReviewData = mockdata.planReview;
	    axios.post.mockResolvedValue(planReviewData);
		await fetchProviderReviewJsonService(languageId, stateId).then(res => {
			expect(planReviewData.data).toEqual(res)
			planReviewData = res;
		})
       
    })
});
/************************* */


describe('actions test', () => {
	// Actions for fetch configPublis JSon
 const	planProviderData = planReviewData;
	it('should create an action to fetch login data begin', () => {
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN
		};
		expect(actions.fetchProviderReviewJsonDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch login data success', () => {
		
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS,
			payload: {...planProviderData}
		};
		expect(actions.fetchProviderReviewJsonDataSuccess(planProviderData)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch login data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_FAIL,
				payload: { error }
		};
		expect(actions.fetchProviderReviewJsonFailure(error)).toMatchObject(expectedAction);
    }, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const planProviderData = planReviewData;;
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
			{ type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN },
			{
				type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS, payload: {
					planProviderData
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPlanProviderReviewJsonData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); 

