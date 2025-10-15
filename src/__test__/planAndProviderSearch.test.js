import React from 'react';
import '../matchMedia.mock';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';

import * as actions from '../actions/planAndProviderSearch/planAndProviderSearchActions';
import * as types from '../actions/actionTypes';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import {planAndProviderService} from '../actions/planAndProviderSearch/planAndProviderSearchService';
import selectPlanAndProviderSearchReducer from '../reducers/planAndProviderSearch/planAndProviderSearchReducer'
import { initialState } from '../reducers/initialState';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let planAndProviderSearch = {};
let benefitsForPlanAndProviderSelection = {};
const reducerObject = {
	storeSelectedBenifitId: 0,
	selectPlanAndProviderData: {}
}
/*****Service */

jest.mock('axios');


describe('Select plan Provider dashboard review Services : ', () => {
    test('Fetch the plan Provider dashboard review label JSON Service', async () => {
		planAndProviderSearch = mockdata.planAndProviderSearch;
	    axios.post.mockResolvedValue(planAndProviderSearch);
		await planAndProviderService(languageId, stateId).then(res => {
			expect(planAndProviderSearch.data).toEqual(res)
			planAndProviderSearch = res;
		})
       
    })
});

/* describe('Select plan Provider dashboard review Services : ', () => {
    test('Fetch the plan Provider dashboard review label JSON Service', async () => {
		planProviderReviewDetails = mockdata.planProviderReviewDetails;
	    axios.post.mockResolvedValue(planProviderReviewDetails);
		await submitPlanAndProviderSelectionService(languageId, stateId).then(res => {
			expect(planProviderReviewDetails.data).toEqual(res)
			planProviderReviewDetails = res;
		})
       
    })
}); */
/************************* */
 describe('actions test', () => {
    let data = planAndProviderSearch;
	// Actions for fetch configPublis JSon
	it('should create an action to fetch dashboard review label data', () => {
		const expectedAction = {
			type: types.FETCH_PLAN_AND_PROVIDER_DATA_BEGIN
		};
		expect(actions.fetchPlanAndProviderDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch dashboard review page  label data', () => {
        let data = planAndProviderSearch;		
		const expectedAction = {
			type: types.FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS,
	        payload: { data }
		};
		expect(actions.fetchPlanAndProviderSuccess(data)).toMatchObject(expectedAction);
    }, 60000); 
    it('should create an action to error in fetch dashboard label data', () => {
		const error = 'Error occured';			
		const expectedAction = {
			type: types.FETCH_PLAN_AND_PROVIDER_DATA_FAILURE,
	        payload: { error }
		};
		expect(actions.fetchPlanAndProviderFailure(error)).toMatchObject(expectedAction);
    }, 60000); 
    it('should create an action to fetch dashboard submit data', () => {
        let data = planAndProviderSearch;	
		const expectedAction = {
			type: types.STORE_SELECTED_BENIFIT_ID,
	        payload: { data }
		};
		expect(actions.storeSelectedBenifitId(data)).toMatchObject(expectedAction);
    }, 60000); 
    it('should create an action to  dashboard submit data error', () => {
        let data = planAndProviderSearch;		
		const expectedAction = {
			type: types.STORE_PROVIDER_SEARCH_FETCHED_DATA,
	payload: { data }
		};
		expect(actions.storeProviderSearchFetchedData(data)).toMatchObject(expectedAction);
    }, 60000);

    it('should create an action to  dashboard submit data error', () => {
        let data = planAndProviderSearch;		
		const expectedAction = {
			type: types.RESET_FETCH_PLAN_AND_PROVIDER_DATA,
	        payload: { data }
		};
		expect(actions.resetPlanAndProviderData(data)).toMatchObject(expectedAction);
    }, 60000);
});



describe('fetching the labes', () => {
	afterEach(() => {
		fetchMock.restore();
	});
    let data = planAndProviderSearch;
    const error = 'Error occured';	
	test('creates FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS when fetching data has been done', () => {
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
			
			{
				type: types.FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS,
	            payload: { data }
            },
            { type: types.FETCH_PLAN_AND_PROVIDER_DATA_FAILURE,
                payload: { error }}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPlanAndProviderrData({})).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); 
//Reducer testing
describe('Reducers checking for plan and provider search',() => {
	it('should return the initial state', () => {
		expect(selectPlanAndProviderSearchReducer(reducerObject, {})).toEqual(initialState.planAndProviderSearchReducer);
	},60000);
	it('should handle FETCH_PLAN_AND_PROVIDER_DATA_BEGIN', () => {
		expect(
			selectPlanAndProviderSearchReducer({}, {
				type: types.FETCH_PLAN_AND_PROVIDER_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
it('should handle FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS', () => {
		expect(
			selectPlanAndProviderSearchReducer({}, {
				type: types.FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				selectPlanAndProviderData: 'my test'
			}
		);
	},60000);

it('should handle FETCH_PLAN_AND_PROVIDER_DATA_FAILURE', () => {
		expect(
			selectPlanAndProviderSearchReducer({}, {
				type: types.FETCH_PLAN_AND_PROVIDER_DATA_FAILURE,
				
					payload: {
						error:"Error"
					}
				
			})
		).toMatchObject(
			{
			loading: false,
			error: "Error",
			selectPlanAndProviderData: {}
			}
		);
	},60000);
		
	it('should handle STORE_SELECTED_BENIFIT_ID', () => {
		expect(
			selectPlanAndProviderSearchReducer({}, {
				type: types.STORE_SELECTED_BENIFIT_ID,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				storeSelectedBenifitId: "my test"
			}
		);
	},60000);
	it('should handle STORE_PROVIDER_SEARCH_FETCHED_DATA', () => {
		expect(
			selectPlanAndProviderSearchReducer({}, {
				type: types.STORE_PROVIDER_SEARCH_FETCHED_DATA,
				payload: "My test"
			})
		).toMatchObject(
			{
				loading: false,
		providerSearchFetchedData: "My test"
			}
		);
	},60000);
	it('should handle RESET_FETCH_PLAN_AND_PROVIDER_DATA', () => {
		expect(
			selectPlanAndProviderSearchReducer({}, {
				type: types.RESET_FETCH_PLAN_AND_PROVIDER_DATA,
				payload:  'My test'
				
			})
		).toMatchObject(
			{
				selectPlanAndProviderData: "My test"
			}
		);
	},60000);
/*	it('should handle RESET_ALL_CURRENT_TAB_IDS', () => {
		expect(
			planProviderReducer({}, {
				type: types.RESET_ALL_CURRENT_TAB_IDS,
				payload:[]
				
			})
		).toMatchObject(
			{
				storeCurrentTabIds: []
			}
		);
	},60000);*/
});

