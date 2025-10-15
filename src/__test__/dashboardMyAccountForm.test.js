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
import { myAccountService } from '../actions/dashboardMyAccount/dashboardMyAccountService';
import DashboardMyAccountForm from '../components/dashboardMyAccountForm/dashboardMyAccountForm';
import * as actions from '../actions/dashboardMyAccount/dashboardMyAccountActions';
import * as types from '../actions/actionTypes';
import dashboardMyAccountReducer from '../reducers/dashboardMyAccount/dashboardMyAccountReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let myAccountData = {};
const validData = {};
//const defaultLangId = languageId;
const data = require("./__mocks__/DashboardMyAccountMock.json");

const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
describe('DashboardMyAccountForm Component Testing: ', () => {
	test('dashboardMyAccountService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		myAccountData = await myAccountService(languageId, stateId);
		//myAccountData = data;
		expect(myAccountData.statusCode).toBe(200);
		myAccountData = myAccountData.data;
		expect(myAccountData.config).not.toBeNull();
		expect(myAccountData.content).not.toBeNull();
	}, 60000);

	it('DashboardMyAccountForm Component should have all the required props', () => {

		const invalidData = {
			message: '',
			remainAttempts: ''
		};
		const componentState = {
			formErrors: null,
			formValid: false,
			isFormSubmited: false,
			showSubmitModal: false,
			retrieveData: {
				userId: 'bernardj2019',
				consumerAccountId: 7,
				firstName: 'John',
				lastName: 'Bernard',
				zipCode: '500089',
				emailId: 'johnbnard@gmail.com',
				mobileNumber: '9987698760',
				contactMode: { emailId: false, mobileNumber: true },
				accessStatus: 'unlocked',
				voterRegistrationInd: 'VR948849',
				voterRegistrationDate: '10-19-2019',
				passwordExpirationDate: '12-19-2019'
			}
		};
		console.log("myAccountData----", myAccountData.content.main);
		const component = mount(
			<Provider store={store}>
				<Router>
					<DashboardMyAccountForm
						{...myAccountData.content.main}
						onClickRedirection={() => { }}
						componentState={componentState}
					/>
				</Router>
			</Provider>
		);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);
	test('DashboardMyAccountForm Component should render correctly', () => {
		const invalidData = {
			message: '',
			remainAttempts: ''
		};

		const validData = {
			statusCode: 200,
			success: true,
			data: 'do something'
		};

		const componentState = {
			formErrors: null,
			formValid: false,
			isFormSubmited: false,
			showSubmitModal: false,
			retrieveData: {
				userId: 'bernardj2019',
				consumerAccountId: 7,
				firstName: 'John',
				lastName: 'Bernard',
				zipCode: '500089',
				emailId: 'johnbnard@gmail.com',
				mobileNumber: '9987698760',
				contactMode: { emailId: false, mobileNumber: true },
				accessStatus: 'unlocked',
				voterRegistrationInd: 'VR948849',
				voterRegistrationDate: '10-19-2019',
				passwordExpirationDate: '12-19-2019'
			}
		};
		render(
			<Provider store={store}>
				<Router>
					<DashboardMyAccountForm
						{...myAccountData.content.main}
						onClickRedirection={() => { }}
						componentState={componentState}
					/>
				</Router>
			</Provider>
		);

	}, 60000);
});

describe('actions test', () => {

	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_MY_ACCOUNT_DATA_BEGIN
		};
		expect(actions.fetchMyAccountDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_MY_ACCOUNT_DATA_SUCCESS,
			payload: {
				data: myAccountData
			}
		};
		expect(actions.fetchMyAccountDataSuccess(myAccountData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_MY_ACCOUNT_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchMyAccountDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch dashboardMyAccount JSon
	it('should create an action to fetch dashboardMyAccount data begin', () => {
		const expectedAction = {
			type: types.FETCH_MY_ACCOUNT_API_DATA_BEGIN
		};
		expect(actions.fetchMyAccountAPIDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch dashboardMyAccount data success', () => {
		const expectedAction = {
			type: types.FETCH_MY_ACCOUNT_API_DATA_SUCCESS,
			payload: {
				data: validData
			}
		};
		expect(actions.fetchMyAccountAPIDataSuccess(myAccountData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch dashboardMyAccount data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_MY_ACCOUNT_API_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchMyAccountAPIDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	it('should create an action to fetch invalid dashboardMyAccount API data error', () => {
		const expectedAction = {
			type: types.FETCH_MY_ACCOUNT_API_DATA_INVALID,
			payload: {
				data: validData
			}
		};
		expect(actions.fetchMyAccountAPIDataInvalid(validData)).toMatchObject(expectedAction);
	}, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
/*
	test('creates FETCH_MY_ACCOUNT_API_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/retrieveProfileInfo`;
		const authToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJwcmFkZWVwZGV2IiwiaWF0IjoxNTc3MzY4MjMwLCJleHAiOjE1Nzc0NTQ2MzB9.JcobWH4UxBYHLDDwG8fWd6VE845TSUX79lx4gb651fc';
		const consumerAccountId = 851;
		const languageId = 'en';
		const myAccountData = {
			authToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJwcmFkZWVwZGV2IiwiaWF0IjoxNTc3MzY4MjMwLCJleHAiOjE1Nzc0NTQ2MzB9.JcobWH4UxBYHLDDwG8fWd6VE845TSUX79lx4gb651fc',
			consumerAccountId: 7
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_MY_ACCOUNT_API_DATA_BEGIN },
			{
				type: types.FETCH_MY_ACCOUNT_API_DATA_SUCCESS, payload: {
					data: {
						statusCode: 200,
						success: true,
						data: 'do something'
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchMyAccountAPIData(authToken, consumerAccountId, languageId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);
*/
	test('creates FETCH_MY_ACCOUNT_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=DashboardMyAccount';

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_MY_ACCOUNT_DATA_BEGIN },
			{
				type: types.FETCH_MY_ACCOUNT_DATA_SUCCESS, payload: {
					data: {
						userId: 'bernardj2019',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchMyAccountData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);
});

describe('dashboardMyAccount Reducer', () => {
	it('should return the initial state', () => {
		expect(dashboardMyAccountReducer(undefined, {})).toEqual(initialState.dashboardMyAccountReducer);
	}, 60000);

	it('should handle FETCH_MY_ACCOUNT_DATA_BEGIN', () => {
		expect(
			dashboardMyAccountReducer({}, {
				type: types.FETCH_MY_ACCOUNT_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true
			}
		);
	}, 60000);
	it('should handle FETCH_MY_ACCOUNT_DATA_SUCCESS', () => {
		expect(
			dashboardMyAccountReducer({}, {
				type: types.FETCH_MY_ACCOUNT_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				myAccountData: 'my test'
			}
		);
	}, 60000);
	it('should handle FETCH_MY_ACCOUNT_DATA_FAILURE', () => {
		expect(
			dashboardMyAccountReducer({}, {
				type: types.FETCH_MY_ACCOUNT_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				myAccountData: {},
				error: 'my test error'
			}
		);
	}, 60000);

	it('should handle FETCH_MY_ACCOUNT_API_DATA_BEGIN', () => {
		expect(
			dashboardMyAccountReducer({}, {
				type: types.FETCH_MY_ACCOUNT_API_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	}, 60000);
	it('should handle FETCH_MY_ACCOUNT_API_DATA_SUCCESS', () => {
		expect(
			dashboardMyAccountReducer({}, {
				type: types.FETCH_MY_ACCOUNT_API_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false
			}
		);
	}, 60000);
	it('should handle FETCH_MY_ACCOUNT_API_DATA_FAILURE', () => {
		expect(
			dashboardMyAccountReducer({}, {
				type: types.FETCH_MY_ACCOUNT_API_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				error: 'my test error'
			}
		);
	}, 60000);
	it('should handle FETCH_MY_ACCOUNT_API_DATA_INVALID', () => {
		expect(
			dashboardMyAccountReducer({}, {
				type: types.FETCH_MY_ACCOUNT_API_DATA_INVALID,
				payload: {
					data: 'my test invalid data',

				}
			})
		).toMatchObject(
			{
				error: null,
				loading: false,
				myAccountAPIData: {},
				myAccountAPIErrData: 'my test invalid data'
			}
		);
	}, 60000);

});

/* //login content section testing
describe('dashboardMyAccount content section testing', () => {
	test('dashboardMyAccount content section should have modals', () => {
		const modals = myAccountData.content.login.content.modal;
		expect(modals.length).toBeGreaterThan(0);
		modals.map(function (modal) {
			expect(modal.invalidCredential).not.toBeNull();
			expect(modal.passwordExpiry).not.toBeNull();
			expect(modal.passwordExpired).not.toBeNull();
			expect(modal.accountLocked).not.toBeNull();
			expect(modal.invalidUser).not.toBeNull();
		});
	}, 60000);
	test('dashboardMyAccount content section should have primaryButton', () => {
		const primaryButtons = myAccountData.content.login.
			content.primaryButton;
		primaryButtons.map(function (primaryButton) {
			expect(primaryButton.href).not.toBeNull();
			expect(primaryButton.name).not.toBeNull();
		});
	}, 60000);
	test('dashboardMyAccount content passwordExpiry modal section should have secondaryButton', () => {
		const secondaryButton = myAccountData.content.login.content.modal[1].passwordExpiry.secondaryButton;
		expect(secondaryButton.href).not.toBeNull();
		expect(secondaryButton.href).toBeDefined();
		expect(secondaryButton.name).not.toBeNull();
		expect(secondaryButton.name).toBeDefined();
	}, 60000);

}); */

