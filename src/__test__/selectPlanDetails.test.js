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
import * as actions from '../actions/planSelection/plansDetailsAction';
import * as types from '../actions/actionTypes';
import loginReducer from '../reducers/login/loginReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';

import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import {planService} from '../actions/planSelection/planService';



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
let planSelectionDetailsData = {};
/*****Service */

jest.mock('axios');


describe('Select plan Services : ', () => {
    test('Fetch the label JSON Service', async () => {
		planSelectionDetailsData = mockdata.planDetailsData;
	    axios.post.mockResolvedValue(planSelectionDetailsData);
		await planService(languageId, stateId).then(res => {
			expect(planSelectionDetailsData.data).toEqual(res)
			planSelectionDetailsData = res;
		})
       
    })
});
/************************* */

/*
describe('login component testing', () => {
    test('login should render', async () => {
        //Storage.setItem('roleCodes', ["REPORTS", "ACCOUNTMANAGEMENT", "JSONEDITOR"]);
        //const loginData = mockdata.loginData;
        planSelectionData = mockdata.planSelectionData;
        const component = mount(
            <Router><Provider store={store}>
                <PlanSelectionComponent                    
                    planSelection = {planSelectionData} 
                    handleStep ={() => { }}
                    lastStep = "0" 
                    currentStep = "0"
                    selectedData={{}}
                />

            </Provider> </Router>);
    }, 60000);
});*/

describe('actions test', () => {
	// Actions for fetch configPublis JSon
	const planDetailsData = planSelectionDetailsData;
	it('should create an action to fetch login data begin', () => {
		const expectedAction = {
			type: types.FETCH_PLANS_DETAILS_DATA_BEGIN
		};
		expect(actions.fetchPlanDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch login data success', () => {
		
		const expectedAction = {
			type: types.FETCH_PLANS_DETAILS_DATA_SUCCESS,
			payload: {planDetailsData}
		};
		expect(actions.fetchPlanDataSuccess(planDetailsData)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch login data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_PLANS_DETAILS_DATA_FAILURE,
				payload: { error }
		};
		expect(actions.fetchPlanDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const planDetailsData = planSelectionDetailsData;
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
			{ type: types.FETCH_PLANS_DETAILS_DATA_BEGIN },
			{
				type: types.FETCH_PLANS_DETAILS_DATA_SUCCESS, payload: {
					planDetailsData
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.getPlanData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); 


