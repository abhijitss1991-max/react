import React from 'react';
import '../matchMedia.mock';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import PlanProviderReviewComponent from '../components/planProviderReviewComponent/planProviderReviewComponent';
import * as actions from '../actions/planProviderReview/planProviderReviewAction';
import * as types from '../actions/actionTypes';
import configureMockStore from 'redux-mock-store';
import planProviderReviewReducer from '../reducers/planProviderReview/planProviderReviewReducer';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import {fetchProviderReviewJsonService, submitPlanAndProviderSelectionService} from '../actions/planProviderReview/planProviderReviewService';
import planSelectionReducer from '../reducers/plansSelectionReducer/plansSelectionReducer';
import planProviderReducer from '../reducers/planProviderReducer/planProviderReducer'
import selectProviderReducer from '../reducers/selectProvider/selectProviderReducer'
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
let planProviderReviewDetails = {};
let benefitsForPlanAndProviderSelection = {};
const reducerObject = {
	"planProviderReviewJsonData": {},
	"submitPlanProviderData": {}
}

/*****Service */

jest.mock('axios');


describe('Select plan Provider dashboard review Services : ', () => {
    test('Fetch the plan Provider dashboard review label JSON Service', async () => {
		planProviderReviewDetails = mockdata.planProviderReviewDetails;
	    axios.post.mockResolvedValue(planProviderReviewDetails);
		await fetchProviderReviewJsonService(languageId, stateId).then(res => {
			expect(planProviderReviewDetails.data).toEqual(res)
			planProviderReviewDetails = res;
		})
       
    })
});

describe('Select plan Provider dashboard review Services : ', () => {
    test('Fetch the plan Provider dashboard review label JSON Service', async () => {
		planProviderReviewDetails = mockdata.planProviderReviewDetails;
	    axios.post.mockResolvedValue(planProviderReviewDetails);
		await submitPlanAndProviderSelectionService(languageId, stateId).then(res => {
			expect(planProviderReviewDetails.data).toEqual(res)
			planProviderReviewDetails = res;
		})
       
    })
});
/************************* */

 describe('plan provider dashboard review component testing', () => {
    test('plan provider dashboard review should render', async () => {
			console.log("planProviderReviewDetails-------",  mockdata.planProviderReviewDetails.data)
        const planProviderReviewDetails  =  mockdata.planProviderReviewDetails.data;    
        const store = mockStore({planProviderReducer:{benefitsForPlanAndProviderSelection:[]}});
        const component = mount(
            <Router><Provider store={store}>
               <PlanProviderReviewComponent 
              handleStep = {()=>{}}
              lastStep={0}
              currentStep={0}
              nextStepVal = {0}
              setTabData={0} 
              reviewChangeScreen = {mockdata.planProviderReviewDetails.data}
              approvedHealthCareData = {{benefitsForPlanAndProviderSelection:[]}} 
              submitDataStatus = {()=>{}} 
							onModalButtonClick = {() => {}}
							onHide = {() => {}}
							onSecondaryButtonClick = {() => {}}
							renderModal = {mockdata.planProviderReviewDetails.data.confirmationModal}
							onClick = {() => {}}
							/>
						</Provider> </Router>);
						component.find('#customPlanAndProviderPopup').simulate('click');
    }, 60000);
});

describe('actions test', () => {
    let planProviderData = planProviderReviewDetails;
	// Actions for fetch configPublis JSon
	it('should create an action to fetch dashboard review label data', () => {
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN
		};
		expect(actions.fetchProviderReviewJsonDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch dashboard review page  label data', () => {
		const planProviderData = planProviderReviewDetails;		
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS,
	        payload: { ...planProviderData }
		};
		expect(actions.fetchProviderReviewJsonDataSuccess(planProviderData)).toMatchObject(expectedAction);
    }, 60000); 
    it('should create an action to error in fetch dashboard label data', () => {
		const error = 'Error occured';			
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_FAIL,
	        payload: { error }
		};
		expect(actions.fetchProviderReviewJsonFailure(error)).toMatchObject(expectedAction);
    }, 60000); 
    it('should create an action to fetch dashboard submit data', () => {
		const planProviderData = planProviderReviewDetails;		
		const expectedAction = {
			type: types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_SUCCESS,
		    payload: { ...planProviderData }
		};
		expect(actions.submitPlanProviderReviewDataSuccess(planProviderData)).toMatchObject(expectedAction);
    }, 60000); 
    it('should create an action to  dashboard submit data error', () => {
		const error = 'Error occured';		
		const expectedAction = {
			type: types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_FAIL,
	        payload: { ...error }
		};
		expect(actions.submitPlanProviderReviewDataFailure(error)).toMatchObject(expectedAction);
    }, 60000); 
});



describe('fetching the labes', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const planProviderData  = planProviderReviewDetails;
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
			{ type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN},
			{
				type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS,
	            payload: { ...planProviderData }
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPlanProviderReviewJsonData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); 

describe('fetching the labes', () => {
	afterEach(() => {
		fetchMock.restore();
	});
    const planProviderData  = planProviderReviewDetails;
    const error = 'Error occured';
	test('creates SUBMIT_PLAN_PROVIDER_REVIEW_DATA_SUCCESS when fetching data has been done', () => {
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
				type: types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_SUCCESS,
	            payload: { ...planProviderData }
            },
            { type: types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_FAIL,
                payload: { ...error }}
		];
		const store = mockStore({});

		return store.dispatch(actions.submitPlanAndProviderSelectionAction(planProviderData)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); 




 /* Reducers checking for planProviderReducer*/
 describe('Reducers checking for planProviderReviewReducer',() => {
	it('should return the initial state', () => {
		expect(planProviderReviewReducer(reducerObject, {})).toEqual(initialState.planProviderReviewReducer);
	},60000);
	it('should handle FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN', () => {
		expect(
			planProviderReviewReducer({}, {
				type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS', () => {
		expect(
			planProviderReviewReducer({}, {
				type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				planProviderReviewJsonData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_PLAN_PROVIDER_REVIEW_JSON_FAIL', () => {
		expect(
			planProviderReviewReducer({}, {
				type: types.FETCH_PLAN_PROVIDER_REVIEW_JSON_FAIL,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				planProviderReviewJsonData: {},
				error: 'my test error'
			}
		);
	},60000);
	it('should handle SUBMIT_PLAN_PROVIDER_REVIEW_DATA_SUCCESS', () => {
		expect(
			planProviderReviewReducer({}, {
				type: types.SUBMIT_PLAN_PROVIDER_REVIEW_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				submitPlanProviderData: 'my test'
			}
		);
	},60000);
});
