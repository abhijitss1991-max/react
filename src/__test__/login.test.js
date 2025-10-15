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
import LoginForm from '../components/loginForm/loginForm';
import * as actions from '../actions/login/loginActions';
import * as types from '../actions/actionTypes';
import loginReducer from '../reducers/login/loginReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let loginData = {};
const validData = {};
const data = require("./__mocks__/loginMock.json");
//const defaultLangId = languageId;
import axios from "axios";
jest.mock("axios");
const Logindata = require('./__mocks__/loginMockData.json');
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Login Component Testing: ', () => {


	test('loginService data should not be null', async() => {
		//loginData = await loginService(languageId, stateId);
		axios.post = jest.fn().mockResolvedValue(Logindata);
		loginData = await loginService(languageId, stateId);
		//expect(axios.post).toHaveBeenCalledWith(endpoint + queryparams, params,{ httpsAgent: agent, headers });
		expect(axios.post).toHaveBeenCalledTimes(1);

		//loginData = Logindata;
		expect(loginData.statusCode).toBe(200);
		loginData = loginData.data;
		expect(loginData.config).not.toBeNull();
		expect(loginData.content).not.toBeNull();
	},60000);

	it('LoginForm Component should have all the required props', () => {

		const invalidData = {
			message: '',
			remainAttempts: ''
		};
		const componentState = {
			formErrors: null,
			formValid: false,
			isFormSubmited: false,
			showSubmitModal: false
		};
		const component = mount(
			<Provider store={store}>
				<Router>
					<LoginForm
						{...loginData.content.login}
						onSubmitModalButtonClick={() => { }}
						onShowSubmitModal={() => { }}
						showSubmitModal={false}
						handleChange={() => { }}
						onClickSubmit={() => { }}
						invalidData={invalidData}
						componentState={componentState}
					/>
				</Router>
			</Provider>
		);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);
	test('LoginForm Component should render correctly', () => {
		const invalidData = {
			message: '',
			remainAttempts: ''
		};

		const validData = {
			// statusCode: 200,
			// success: true,
			// data: 'do something'
			userId: 'bernardj2019',
			consumerAccountId: 7,
			firstName: 'John',
			lastName: 'Bernard',
			zipCode: '500089',
			emailId: 'johnbnard@gmail.com',
			mobileNumber: '9987698760',
			contactMode: { emailId: false, phoneNumber: true },
			accessStatus: 'unlocked',
			voterRegistrationInd: 'VR948849',
			voterRegistrationDate: '10-19-2019',
			passwordExpirationDate: '12-19-2019'
		};
		const componentState = {
			formErrors: null,
			formValid: false,
			isFormSubmited: false,
			showSubmitModal: false
		};

		render(
			<Provider store={store}>
				<Router>
					<LoginForm
						{...loginData.content.login}
						onShowChangePasswordModal={() => { }}
						onSubmitModalButtonClick={() => { }}
						onShowSubmitModal={() => { }}
						showSubmitModal={false}
						handleChange={() => { }}
						onClickSubmit={() => { }}
						invalidData={invalidData}
						validData={validData}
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
			type: types.FETCH_LOGIN_DATA_BEGIN
		};
		expect(actions.fetchLoginDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_LOGIN_DATA_SUCCESS,
			payload: {
				data: loginData
			}
		};
		expect(actions.fetchLoginDataSuccess(loginData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_LOGIN_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchLoginDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch validateLoginData JSon
	it('should create an action to fetch validate Login data begin', () => {
		const expectedAction = {
			type: types.VALIDATE_LOGIN_DATA_BEGIN
		};
		expect(actions.validateLoginDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch validate Login data success', () => {
		const expectedAction = {
			type: types.VALIDATE_LOGIN_DATA_SUCCESS,
			payload: {
				data: validData
			}
		};
		expect(actions.validateLoginDataSuccess(loginData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch validate Login data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.VALIDATE_LOGIN_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.validateLoginDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	it('should create an action to fetch invalid Login data error', () => {
		const expectedAction = {
			type: types.VALIDATE_LOGIN_DATA_INVALID,
			payload: {
				data: validData
			}
		};
		expect(actions.validateLoginDataInvalid(validData)).toMatchObject(expectedAction);
	}, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test('creates VALIDATE_LOGIN_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/login`;
		const loginData = {
			userId: 'rahul2911',
			password: 'Password@1234'
		};
		fetchMock.getOnce(jest.fn(endpoint), {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.VALIDATE_LOGIN_DATA_BEGIN },
			{
				type: types.VALIDATE_LOGIN_DATA_SUCCESS, payload: {
					data: {
						// statusCode: 200,
						// success: true,
						// data: 'do something'
						userId: 'bernardj2019',
						consumerAccountId: 7,
						firstName: 'John',
						lastName: 'Bernard',
						zipCode: '500089',
						emailId: 'johnbnard@gmail.com',
						mobileNumber: '9987698760',
						contactMode: { emailId: false, phoneNumber: true },
						accessStatus: 'unlocked',
						voterRegistrationInd: 'VR948849',
						voterRegistrationDate: '10-19-2019',
						passwordExpirationDate: ''
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateLoginData(languageId, loginData)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test('creates FETCH_LOGIN_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=login';

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_LOGIN_DATA_BEGIN },
			{
				type: types.FETCH_LOGIN_DATA_SUCCESS, payload: {
					data: {
						userId: 'bernardj2019',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchLoginData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test('creates FETCH_LOGIN_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=login';

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_LOGIN_DATA_BEGIN },
			{
				type: types.FETCH_LOGIN_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchLoginData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	}, 60000);
});

describe('login Reducer', () => {
	it('should return the initial state', () => {
		expect(loginReducer(undefined, {})).toEqual(initialState.loginReducer);
	}, 60000);

	it('should handle FETCH_LOGIN_DATA_BEGIN', () => {
		expect(
			loginReducer({}, {
				type: types.FETCH_LOGIN_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				invalidData: null,
				error: null
			}
		);
	}, 60000);
	it('should handle FETCH_LOGIN_DATA_SUCCESS', () => {
		expect(
			loginReducer({}, {
				type: types.FETCH_LOGIN_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				loginData: 'my test'
			}
		);
	}, 60000);
	it('should handle FETCH_LOGIN_DATA_FAILURE', () => {
		expect(
			loginReducer({}, {
				type: types.FETCH_LOGIN_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				loginData: {},
				error: 'my test error'
			}
		);
	}, 60000);

	it('should handle VALIDATE_LOGIN_DATA_BEGIN', () => {
		expect(
			loginReducer({}, {
				type: types.VALIDATE_LOGIN_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				invalidData: null,
				validData: null,
				error: null
			}
		);
	}, 60000);
	it('should handle VALIDATE_LOGIN_DATA_SUCCESS', () => {
		expect(
			loginReducer({}, {
				type: types.VALIDATE_LOGIN_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				validData: {}
			}
		);
	}, 60000);
	it('should handle VALIDATE_LOGIN_DATA_FAILURE', () => {
		expect(
			loginReducer({}, {
				type: types.VALIDATE_LOGIN_DATA_FAILURE,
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
	it('should handle VALIDATE_LOGIN_DATA_INVALID', () => {
		expect(
			loginReducer({}, {
				type: types.VALIDATE_LOGIN_DATA_INVALID,
				payload: {
					data: 'my test invalid data'
				}
			})
		).toMatchObject(
			{
				loading: false,
				invalidData: 'my test invalid data'
			}
		);
	}, 60000);

});


//login content section testing
describe('login content section testing', () => {
	test('login content section should have modals', () => {
		const modals = loginData.content.login.content.modal;
		expect(modals.length).toBeGreaterThan(0);
		modals.map(function (modal) {
			expect(modal.invalidCredential).not.toBeNull();
			expect(modal.passwordExpiry).not.toBeNull();
			expect(modal.passwordExpired).not.toBeNull();
			expect(modal.accountLocked).not.toBeNull();
			expect(modal.invalidUser).not.toBeNull();
		});
	}, 60000);
	test('login content section should have primaryButton', () => {
		const primaryButtons = loginData.content.login.
			content.primaryButton;
		primaryButtons.map(function (primaryButton) {
			expect(primaryButton.href).not.toBeNull();
			expect(primaryButton.name).not.toBeNull();
		});
	}, 60000);
	test('login content passwordExpiry modal section should have secondaryButton', () => {
		const secondaryButton = loginData.content.login.content.modal[1].passwordExpiry.secondaryButton;
		expect(secondaryButton.href).not.toBeNull();
		expect(secondaryButton.href).toBeDefined();
		expect(secondaryButton.name).not.toBeNull();
		expect(secondaryButton.name).toBeDefined();
	}, 60000);

});
