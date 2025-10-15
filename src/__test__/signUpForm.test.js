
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
import { signUpService } from '../actions/signUp/signUpService';
import SignUpForm from '../components/signUpForm/signUpForm';
import * as actions from '../actions/signUp/signUpActions';
import * as types from '../actions/actionTypes';
import signUpReducer from '../reducers/signUp/signUpReducer';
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
let signUpData = {};

const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const data = require("./__mocks__/createAccountMockData.json");

describe('Material UI Form element Input Component Testing: ', () => {
	test('signUpService data should not be null', async() => {
		axios.post = jest.fn().mockResolvedValue(data);
		signUpData = await signUpService(languageId, stateId);
		//signUpData = data;
		expect(signUpData.statusCode).toBe(200);
		expect(signUpData.data.config).not.toBeNull();
		expect(signUpData.data.content).not.toBeNull();
	},60000);

	it('Form element SignUpForm Component should have all the required props', () => {
		const invalidData = {
			message: '',
			remainAttempts: '',
			errors: [{msg: ''}]
		};
		const componentState = {
			showSubmitModal: false,
			passwordStrength: '',
			passwordStrengthProgress: 0,
			benifitToggle: true,
			formErrors: null,
			formDataSet: null,
			formValid: false,
			isFormSubmited: false
		};
		const component = mount(
			<Provider store={store}>
				<Router>
					<SignUpForm
						{...signUpData.data.content.createAccount}
						onSubmitModalButtonClick={() => {}}
						onShowSubmitModal={() => {}}
						showSubmitModal={false}
						componentState={componentState}
						handleChange={() => {}}
						onClickSubmit={() => {}}
						onToggleButton={() => {}}
						invalidData={invalidData}
					/>
				</Router>
			</Provider>
		);
		expect(component.debug()).toMatchSnapshot();
	},60000);
	test('Form element SignUpForm Component should render correctly', () => {
		const invalidData = {
			message: '',
			remainAttempts: '',
			errors: [{msg: ''}]
		};
		const componentState = {
			showSubmitModal: false,
			passwordStrength: '',
			passwordStrengthProgress: 0,
			benifitToggle: true,
			formErrors: null,
			formDataSet: null,
			formValid: false,
			isFormSubmited: false
		};
		render(
			<Provider store={store}>
				<Router>
					<SignUpForm
						{...signUpData.data.content.createAccount}
						onSubmitModalButtonClick={() => {}}
						onShowSubmitModal={() => {}}
						showSubmitModal={false}
						componentState={componentState}
						handleChange={() => {}}
						onClickSubmit={() => {}}
						onToggleButton={() => {}}
						invalidData={invalidData}
					/>
				</Router>
			</Provider>
		);
	},60000);
});

describe('actions test', () => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_SIGN_UP_DATA_BEGIN
		};
		expect(actions.fetchSignUpDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_SIGN_UP_DATA_SUCCESS,
			payload: {
				data: signUpData.data
			}
		};
		expect(actions.fetchSignUpDataSuccess(signUpData.data)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_SIGN_UP_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchSignUpDataFailure(err)).toMatchObject(expectedAction);
	},60000);

	// Actions for fetch validateLoginData JSon
	it('should create an action to fetch validate Login data begin', () => {
		const expectedAction = {
			type: types.SAVE_SIGN_UP_DATA_BEGIN
		};
		expect(actions.saveSignUpDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch validate Login data success', () => {
		const expectedAction = {
			type: types.SAVE_SIGN_UP_DATA_SUCCESS,
			payload: {
				data: signUpData.data
			}
		};
		expect(actions.saveSignUpDataSuccess(signUpData.data)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch validate Login data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.SAVE_SIGN_UP_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.saveSignUpDataFailure(err)).toMatchObject(expectedAction);
	},60000);

	it('should create an action to fetch invalid Login data error', () => {
		const expectedAction = {
			type: types.VALIDATE_SIGN_UP_DATA_INVALID,
			payload: {
				data: signUpData.data
			}
		};
		expect(actions.validateSignUpDataInvalid(signUpData.data)).toMatchObject(expectedAction);
	},60000);
});

describe('sign up Reducer', () => {
	it('should return the initial state', () => {
		expect(signUpReducer(undefined, {})).toEqual(initialState.signUpReducer);
	},60000);

	it('should handle FETCH_SIGN_UP_DATA_BEGIN', () => {
		expect(
			signUpReducer({}, {
				type: types.FETCH_SIGN_UP_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_SIGN_UP_DATA_SUCCESS', () => {
		expect(
			signUpReducer({}, {
				type: types.FETCH_SIGN_UP_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				signUpData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_SIGN_UP_DATA_FAILURE', () => {
		expect(
			signUpReducer({}, {
				type: types.FETCH_SIGN_UP_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				signUpData: {},
				error: 'my test error'
			}
		);
	},60000);

	it('should handle SAVE_SIGN_UP_DATA_BEGIN', () => {
		expect(
			signUpReducer({}, {
				type: types.SAVE_SIGN_UP_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle SAVE_SIGN_UP_DATA_SUCCESS', () => {
		expect(
			signUpReducer({}, {
				type: types.SAVE_SIGN_UP_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				signUpDataJson: 'my test'
			}
		);
	},60000);
	it('should handle SAVE_SIGN_UP_DATA_FAILURE', () => {
		expect(
			signUpReducer({}, {
				type: types.SAVE_SIGN_UP_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				signUpDataJson: {},
				error: 'my test error'
			}
		);
	},60000);
	it('should handle VALIDATE_SIGN_UP_DATA_INVALID', () => {
		expect(
			signUpReducer({}, {
				type: types.VALIDATE_SIGN_UP_DATA_INVALID,
				payload: {
					data: 'my test invalid data'
				}
			})
		).toMatchObject(
			{
				loading: false,
				invalidData: 'my test invalid data',
				signUpDataJson: {}
			}
		);
	},60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test('creates SAVE_SIGN_UP_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/signup`;
		const signUpData = {
			userId: 'rahul2911',
			password: 'Password@1234'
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
			{ type: types.SAVE_SIGN_UP_DATA_BEGIN },
			{
				type: types.SAVE_SIGN_UP_DATA_SUCCESS, payload: {
					data: {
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
						passwordExpireDays: 8
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.saveSignUpData(languageId, signUpData)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates SAVE_SIGN_UP_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/signup`;
		const signUpData = {
			userId: 'rahul2911',
			password: 'Password@1234'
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
			{ type: types.SAVE_SIGN_UP_DATA_BEGIN },
			{
				type: types.SAVE_SIGN_UP_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];

		const store = mockStore({});
		setTimeout(function() {
			done();
		},2000)
		return store.dispatch(actions.saveSignUpData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	},60000);

	test('creates FETCH_SIGN_UP_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=createAccount';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_SIGN_UP_DATA_BEGIN },
			{
				type: types.FETCH_SIGN_UP_DATA_SUCCESS, payload: {
					data: {
						userId: 'bernardj2019',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchSignUpData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates FETCH_SIGN_UP_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=createAccount';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_SIGN_UP_DATA_BEGIN },
			{
				type: types.FETCH_SIGN_UP_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchSignUpData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	},60000);
});
