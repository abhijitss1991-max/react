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
import  CommonButtonRenderer  from '../components/dashboardMyBenefitsComponent/commonButtonRenderer';
import  ErrorMessage  from '../components/errorMessage/errorMessage';
import  {Disclaimer}  from '../components/disclaimer/disclaimer';
import  CommonAPIService  from '../actions/benefitsDashboard/benefitsService';
import BenefitsServiceActions from '../actions/benefitsDashboard/benefitsDashboardActions';
import * as types from '../actions/actionTypes';
import benefitsReducer from '../reducers/benefitsDashboard/benefitsDashboardReducer';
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
let benefitsDashboardData = {};
let BenefitsHistoryData = {};
let paymentHistoryData = {};
let fetchBenefitsPremiumPaymentlist  = {};
let fetchBenefitsHealthCarelist = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/benefitsDashboardMockData.json");

const data2 = require("./__mocks__/benefitsHistoryMockData.json");

const data3 = require("./__mocks__/paymentHistoryMockData.json");

describe('Select benefits Dashboard Services : ', () => {
    test('Fetch the benefits Dashboard Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
        benefitsDashboardData = await CommonAPIService.benefitsDashboardService(languageId, stateId);
        expect(benefitsDashboardData.statusCode).toBe(200);
		benefitsDashboardData = benefitsDashboardData.data;
		expect(benefitsDashboardData.config).not.toBeNull();
		expect(benefitsDashboardData.content).not.toBeNull();

        axios.post = jest.fn().mockResolvedValue(data2);
        BenefitsHistoryData = await CommonAPIService.fetchBenefitsHistoryList(languageId, stateId);
        expect(BenefitsHistoryData.statusCode).toBe(200);
		BenefitsHistoryData = BenefitsHistoryData.data;
		expect(BenefitsHistoryData.config).not.toBeNull();
		expect(BenefitsHistoryData.content).not.toBeNull();

        axios.post = jest.fn().mockResolvedValue(data3);
        paymentHistoryData = await CommonAPIService.fetchPaymentHistoryList(languageId, stateId);
		//paymentDetailsData = data;
		expect(paymentHistoryData.statusCode).toBe(200);
		paymentHistoryData = paymentHistoryData.data;
		expect(paymentHistoryData.config).not.toBeNull();
		expect(paymentHistoryData.content).not.toBeNull();
		//
		axios.post = jest.fn().mockResolvedValue(data3);
		fetchBenefitsPremiumPaymentlist = await CommonAPIService.fetchBenefitsPremiumPaymentlist();
		//paymentDetailsData = data;
		expect(fetchBenefitsPremiumPaymentlist.statusCode).toBe(200);
		fetchBenefitsPremiumPaymentlist = fetchBenefitsPremiumPaymentlist.data;
		expect(fetchBenefitsPremiumPaymentlist.config).not.toBeNull();
		expect(fetchBenefitsPremiumPaymentlist.content).not.toBeNull();

		axios.post = jest.fn().mockResolvedValue(data3);
		fetchBenefitsHealthCarelist = await CommonAPIService.fetchBenefitsHealthCarelist();
		//paymentDetailsData = data;
		expect(fetchBenefitsHealthCarelist.statusCode).toBe(200);
		fetchBenefitsHealthCarelist = fetchBenefitsHealthCarelist.data;
		expect(fetchBenefitsHealthCarelist.config).not.toBeNull();
		expect(fetchBenefitsHealthCarelist.content).not.toBeNull();
		})
		
		it('dashboard Component should have all the required props with DashboardInboxDocumentsContent component', () => {
			//const htmlToReactParser = new htmlToReact.Parser();
			const props = {
				"buttonData": [
						{
								"ref": "reportChanges",
								"name": "reportChanges",
								"className": "btn-dark small",
								"id": "223",
								"href": "#",
								"text": "REPORT CHANGES",
								"isDisabled": false,
								"target": "/user/reportchanges"
						},
						{
								"ref": "planSelection",
								"name": "selectPlanProvider",
								"className": "btn-outline-dark small",
								"id": "223",
								"href": "#",
								"text": "SELECT PLAN/PROVIDER",
								"isDisabled": false,
								"target": "/user/selectPlanProvider"
						},
						{
								"name": "printThisPage",
								"className": "btn-outline-dark small",
								"id": "223",
								"href": "#",
								"text": "Print this page",
								"isDisabled": false,
								"target": ""
						}
				],
				"isDisabled": false
			}
			const component = mount(
				<Router>
					<CommonButtonRenderer
						{...props}
						onClick = {()=>{}}
						onClickHandler = {()=>{}}>
						
					</CommonButtonRenderer>
				</Router>
			);
			expect(component.debug()).toMatchSnapshot();
		}, 60000);

		it('Error Message', () => {
			//const htmlToReactParser = new htmlToReact.Parser();
			const props = {"text": "ssdsd"};
			const errorMsg = mount(
				<Router>
					<ErrorMessage
						{...props} >
						
					</ErrorMessage>
				</Router>
			);
			expect(errorMsg.debug()).toMatchSnapshot();
		}, 60000);

		it('Error Message', () => {
			//const htmlToReactParser = new htmlToReact.Parser();
			const disclaimerProps = {"textAlign": "center", "fieldLabel" : "xyz"};
			const disclaimer = mount(
				<Router>
					<Disclaimer
						{...disclaimerProps} />
						
					
				</Router>
			);
			expect(disclaimer.debug()).toMatchSnapshot();
		}, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
    const benefitsDashboardDataMock = benefitsDashboardData;
    const BenefitsHistoryDataMock = BenefitsHistoryData;
    const paymentHistoryDataMock = paymentHistoryData;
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
            {type: types.LOAD_BENEFITS},
			{
                type: types.GET_BENEFITS,
                payload: {
					benefitsDashboardDataMock
				}
			}
		];
		const store = mockStore({});

		BenefitsServiceActions.loadBenefitsHealthCarePage(store.dispatch,languageId);
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		
    }, 60000); 
    
    test('creates ERROR_BENEFITS when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=MyBenefitDashboard';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{
				type: types.LOAD_BENEFITS, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		BenefitsServiceActions.loadBenefitsHealthCarePage(store.dispatch,languageId);
			//expect.assertions(1);
			//Promise.reject(error);
            //expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		
    },60000);

    test('creates  when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=BenefitsHistory';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
            {type: types.LOAD_HEALTHCARE_HISTORY_CONFIG_DATA},
			{
                type: types.FETCH_HEALTHCARE_HISTORY_CONFIG_DATA,
                payload: {
					BenefitsHistoryDataMock
				}
			}
		];
		const store = mockStore({});
        BenefitsServiceActions.fetchBenefitsHistoryList(store.dispatch,languageId);
		//return store.dispatch(BenefitsServiceActions.fetchBenefitsHistoryList(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		//});
    }, 60000); 
    
    test('creates ERROR_HEALTHCARE_HISTORY_CONFIG_DATA when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=BenefitsHistory';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{
				type: types.LOAD_HEALTHCARE_HISTORY_CONFIG_DATA, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

        BenefitsServiceActions.fetchBenefitsHistoryList(store.dispatch,languageId);
		//return store.dispatch(BenefitsServiceActions.fetchBenefitsHistoryList('','')).catch((error) => {
			//expect.assertions(1);
			//Promise.reject(error);
            //expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		//});
    },60000);

    test('creates  when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=PaymentHistory';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
            {type: types.LOAD_PAYMENT_HISTORY_CONFIG_DATA},
			{
                type: types.FETCH_PAYMENT_HISTORY_CONFIG_DATA,
                payload: {
					paymentHistoryDataMock
				}
			}
		];
        const store = mockStore({});
        
        BenefitsServiceActions.fetchPremiumPaymentHistoryList(store.dispatch,languageId);
		//return store.dispatch(BenefitsServiceActions.fetchPremiumPaymentHistoryList(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		//});
    }, 60000); 
    
    test('creates ERROR_PAYMENT_HISTORY_CONFIG_DATA when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=PaymentHistory';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{
				type: types.LOAD_PAYMENT_HISTORY_CONFIG_DATA, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

        BenefitsServiceActions.fetchPremiumPaymentHistoryList(store.dispatch,languageId);
		//return store.dispatch(BenefitsServiceActions.fetchPremiumPaymentHistoryList('','')).catch((error) => {
			//expect.assertions(1);
			//Promise.reject(error);
            //expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		//});
    },60000);

    test('creates retrievedSavedApplicationData ERROR_HEALTHCARE_APPLICATION_LIST_DATA when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/retrieveBenefitList`;
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
            {type: types.LOAD_HEALTHCARE_APPLICATION_LIST_DATA},
			{
                type: types.ERROR_HEALTHCARE_APPLICATION_LIST_DATA,
                 payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		BenefitsServiceActions.fetchBenefitsHealhtcareList(store.dispatch);
            // return of async actions
           // expect.assertions(1);
			//Promise.reject(error);
            //expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		//});
		},60000);
		
		test('creates retrievedSavedApplicationData ERROR_PREMIUM_PAYMENT_DATA when fetching data has been done', () => {
			const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/fetchPremiumDetails`;
			fetchMock.getOnce(endpoint, {
				resData: {
					statusCode: 500,
					success: false,
					data: 'do something'
				},
				headers: { 'content-type': 'application/json' }
			});
	
			const expectedActions = [
							{type: types.LOAD_PREMIUM_PAYMENT_DATA},
				{
									type: types.ERROR_PREMIUM_PAYMENT_DATA,
									 payload: {
						data: {}
					}
				}
			];
			const store = mockStore({});
			BenefitsServiceActions.fetchBenefitsPremiumPaymentlist(store.dispatch);
							// return of async actions
						 // expect.assertions(1);
				//Promise.reject(error);
							//expect(error).rejects.toMatch('error');
							expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
			//});
			},60000);

}); 

describe('Reducers checking for report changes',() => {
	it('should return the initial state', () => {
		expect(benefitsReducer(undefined, {})).toEqual(initialState.benefitsReducer);
	},60000);

	it('should handle LOAD_BENEFITS', () => {
		expect(
			benefitsReducer({}, {
				type: types.LOAD_BENEFITS
			})
		).toMatchObject(
			{
                benefitsHealthcarePageData: {},
                error: false,
                loading: true
			}
		);
	},60000);
	it('should handle GET_BENEFITS', () => {
		expect(
			benefitsReducer({}, {
				type: types.GET_BENEFITS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
                error: false,
				benefitsHealthcarePageData: 'my test'
			}
		);
	},60000);
	it('should handle ERROR_BENEFITS', () => {
		expect(
			benefitsReducer({}, {
				type: types.ERROR_BENEFITS,
				payload: {
					error: true
				}
			})
		).toMatchObject(
			{
				benefitsHealthcarePageData: {},
                error: true,
                loading: false
			}
		);
	},60000);


    it('should handle LOAD_HEALTHCARE_APPLICATION_LIST_DATA', () => {
		expect(
			benefitsReducer({}, {
                type: types.LOAD_HEALTHCARE_APPLICATION_LIST_DATA,
                payload: null
			})
		).toMatchObject(
			{
                benefitsHealthCareList: [],
                error: false,
                loading: true
			}
		);
	},60000);
	it('should handle FETCH_HEALTHCARE_APPLICATION_LIST_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.FETCH_HEALTHCARE_APPLICATION_LIST_DATA,
				payload: 'some data'
			})
		).toMatchObject(
			{
                benefitsHealthCareList: 'some data',
                error: false,
                loading: false
			}
		);
	},60000);
	it('should handle ERROR_HEALTHCARE_APPLICATION_LIST_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.ERROR_HEALTHCARE_APPLICATION_LIST_DATA,
				payload: null
			})
		).toMatchObject(
			{
				//benefitsHealthCareList: [],
                error: true,
                loading: false
			}
		);
    },60000);
    
    it('should handle LOAD_PAYMENT_HISTORY_CONFIG_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.LOAD_PAYMENT_HISTORY_CONFIG_DATA,
				payload: null
			})
		).toMatchObject(
			{
				paymrntHistoryPageData: [],
                error: false,
                loading: true
			}
		);
    },60000);
    
    it('should handle FETCH_PAYMENT_HISTORY_CONFIG_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.FETCH_PAYMENT_HISTORY_CONFIG_DATA,
				payload: 'some data'
			})
		).toMatchObject(
			{
                paymrntHistoryPageData: 'some data',
                error: false,
                loading: false
			}
		);
	},60000);
	it('should handle ERROR_PAYMENT_HISTORY_CONFIG_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.ERROR_PAYMENT_HISTORY_CONFIG_DATA,
				payload: null
			})
		).toMatchObject(
			{
				paymrntHistoryPageData: [],
                error: true,
                loading: false
			}
		);
    },60000);

    it('should handle FETCH_HEALTHCARE_HISTORY_CONFIG_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.FETCH_HEALTHCARE_HISTORY_CONFIG_DATA,
				payload: 'some data'
			})
		).toMatchObject(
			{
                benefitsHistoryPageData: 'some data',
                error: false,
                loading: false
			}
		);
    },60000);
    
	it('should handle ERROR_HEALTHCARE_HISTORY_CONFIG_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.ERROR_HEALTHCARE_HISTORY_CONFIG_DATA,
				payload: null
			})
		).toMatchObject(
			{
				benefitsHistoryPageData: [],
                error: true,
                loading: false
			}
		);
    },60000);

    it('should handle LOAD_PREMIUM_PAYMENT_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.LOAD_PREMIUM_PAYMENT_DATA,
				payload: null
			})
		).toMatchObject(
			{
				benefitsPaymentDetailsData: {},
                error: false,
                loading: true
			}
		);
    },60000);
    
    it('should handle FETCH_PREMIUM_PAYMENT_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.FETCH_PREMIUM_PAYMENT_DATA,
				payload: 'some data'
			})
		).toMatchObject(
			{
                benefitsPaymentDetailsData: 'some data',
                error: false,
                loading: false
			}
		);
	},60000);
	it('should handle ERROR_PREMIUM_PAYMENT_DATA', () => {
		expect(
			benefitsReducer({}, {
				type: types.ERROR_PREMIUM_PAYMENT_DATA,
				payload: null
			})
		).toMatchObject(
			{
				benefitsPaymentDetailsData: {},
                error: true,
                loading: false
			}
		);
    },60000);
});
