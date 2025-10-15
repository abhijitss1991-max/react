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
import { benefitsPaymentDetailsService, submitPayementData } from '../actions/premiumPaymentDetails/premiumPaymentDetailsService';
import * as actions from '../actions/premiumPaymentDetails/premiumPaymentDetailsAction';
import * as types from '../actions/actionTypes';
import premiumPaymentReducer from '../reducers/premiumPaymentDetailsReducer/premiumPaymentDetailsReducer';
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
let paymentDetailsData = {};
/*****Service */

jest.mock('axios');
const data = require("./__mocks__/premiumPaymentsMockData.json");

describe('Select payment Details Services : ', () => {
    test('Fetch the payment Details Service', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
        paymentDetailsData = await benefitsPaymentDetailsService(languageId, stateId);
		//paymentDetailsData = data;
		expect(paymentDetailsData.statusCode).toBe(200);
		paymentDetailsData = paymentDetailsData.data;
		expect(paymentDetailsData.config).not.toBeNull();
		expect(paymentDetailsData.content).not.toBeNull();
    })
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const paymentDetailsDataMock = paymentDetailsData;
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
            {type: types.LOAD_PAYMENT_DETAILS},
			{
                type: types.GET_PAYMENT_DETAILS,
                payload: {
					paymentDetailsDataMock
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.loadPaymentDetailsPage(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    }, 60000); 
    
    test('creates ERROR_PAYMENT_DETAILS when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=PaymentDetails';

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
				type: types.ERROR_PAYMENT_DETAILS, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.loadPaymentDetailsPage('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);

    test('creates retrievedSavedApplicationData SAVE_LINK_BENEFITS_DATA_FAILURE when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/submitPayment`;
        const paymentDetails ={};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
            {type: types.LOAD_SUBMIT_PAYMENT},
			{
                type: types.ERROR_SUBMIT_PAYMENT,
                 payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.submitPayment(paymentDetails)).catch((error) => {
            // return of async actions
            expect.assertions(1);
			Promise.reject(error);
            expect(error).rejects.toMatch('error');
		});
    },60000);
    
    test('creates formdata  GET_PAYMENT_FORM_DATA when fetching data has been done', () => {
		
        const formData ={};
		
		const expectedActions = [
			{
                type: types.GET_PAYMENT_FORM_DATA,
                 payload: {
					formData: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.setFormData(formData)).then(() => {
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

}); 

describe('Reducers checking for report changes',() => {
	it('should return the initial state', () => {
		expect(premiumPaymentReducer(undefined, {})).toEqual(initialState.premiumPaymentReducer);
	},60000);

	it('should handle LOAD_PAYMENT_DETAILS', () => {
		expect(
			premiumPaymentReducer({}, {
				type: types.LOAD_PAYMENT_DETAILS
			})
		).toMatchObject(
			{
                benefitsPaymentDetailsData: {},
				loading: true,
                error: false
			}
		);
	},60000);
	it('should handle GET_PAYMENT_DETAILS', () => {
		expect(
			premiumPaymentReducer({}, {
				type: types.GET_PAYMENT_DETAILS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
                error: false,
				benefitsPaymentDetailsData: 'my test'
			}
		);
	},60000);
	it('should handle ERROR_PAYMENT_DETAILS', () => {
		expect(
			premiumPaymentReducer({}, {
				type: types.ERROR_PAYMENT_DETAILS,
				payload: {
					error: true
				}
			})
		).toMatchObject(
			{
				benefitsPaymentDetailsData: {},
				error: true,
                loading: false
			}
		);
	},60000);


    it('should handle LOAD_SUBMIT_PAYMENT', () => {
		expect(
			premiumPaymentReducer({}, {
                type: types.LOAD_SUBMIT_PAYMENT,
                payload: null
			})
		).toMatchObject(
			{
                //submitPaymentData: {},
                error: false,
                loading: true
			}
		);
	},60000);
	it('should handle GET_SUBMIT_PAYMENT', () => {
		expect(
			premiumPaymentReducer({}, {
				type: types.GET_SUBMIT_PAYMENT,
				payload: {}
			})
		).toMatchObject(
			{
                error: false,
                loading: false,
				submitPaymentData: {}
			}
		);
	},60000);
	it('should handle ERROR_SUBMIT_PAYMENT', () => {
		expect(
			premiumPaymentReducer({}, {
				type: types.ERROR_SUBMIT_PAYMENT,
				payload: null
			})
		).toMatchObject(
			{
				submitPaymentData: {},
                error: true,
                loading: false
			}
		);
    },60000);
    
    it('should handle GET_PAYMENT_FORM_DATA', () => {
		expect(
			premiumPaymentReducer({}, {
				type: types.GET_PAYMENT_FORM_DATA,
				payload: 'some data'
			})
		).toMatchObject(
			{
				paymentFormData: 'some data'
			}
		);
	},60000);
});
