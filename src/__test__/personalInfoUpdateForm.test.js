import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Storage from '../utils/storage';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import { personalInfoUpdateService } from '../actions/personalInfoUpdate/personalInfoUpdateService';
import PersonalInfoUpdateForm from '../components/personalInfoUpdateForm/personalInfoUpdateForm';
import * as actions from '../actions/personalInfoUpdate/personalInfoUpdateActions';
import * as types from '../actions/actionTypes';
import personalInfoUpdateReducer from '../reducers/personalInfoUpdate/personalInfoUpdateReducer';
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
let personalInfoUpdateData = {};
const validData = {};
const invalidData = {};
const defaultLangId = languageId;

const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const data = require('./__mocks__/personalInfoMockData.json');

//const data = require("./__mocks__/personalInfoUpdateMock.json");

describe('PersonalInfoUpdateForm Component Testing: ', () => {
	test('personalInfoUpdateService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		personalInfoUpdateData = await personalInfoUpdateService(languageId, stateId);
		//personalInfoUpdateData = data;
		expect(personalInfoUpdateData.statusCode).toBe(200);
		personalInfoUpdateData = personalInfoUpdateData.data;
		expect(personalInfoUpdateData.config).not.toBeNull();
		expect(personalInfoUpdateData.content).not.toBeNull();
	}, 60000);

	it('PersonalInfoUpdateForm Component should have all the required props', () => {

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
				contactMode: { emailId: false, phoneNumber: true },
				accessStatus: 'unlocked',
				voterRegistrationInd: 'VR948849',
				voterRegistrationDate: '10-19-2019',
				passwordExpirationDate: '12-19-2019'
			}
		};
		const component = mount(
			<Provider store={store}>
				<Router>
					<PersonalInfoUpdateForm
						{...personalInfoUpdateData.content.personalInfo}
						onClickRedirection={() => { }}
						componentState={componentState}
						invalidData={invalidData}
					/>
				</Router>
			</Provider>
		);
		expect(component.debug()).toMatchSnapshot();
		/* expect(component.contactMode[0].toUpperCase).toBeInstanceOf(Function);
		expect(component.contactMode[0].toUpperCase).toEqual('YES'); */
	}, 60000);
	test('PersonalInfoUpdateForm Component should render correctly', () => {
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
				contactMode: { emailId: false, phoneNumber: true },
				accessStatus: 'unlocked',
				voterRegistrationInd: 'VR948849',
				voterRegistrationDate: '10-19-2019',
				passwordExpirationDate: '12-19-2019'
			}
		};

		render(
			<Provider store={store}>
				<Router>
					<PersonalInfoUpdateForm
						{...personalInfoUpdateData.content.personalInfo}
						onClickRedirection={() => { }}
						componentState={componentState}
						invalidData={invalidData}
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
			type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_BEGIN
		};
		expect(actions.fetchPersonalInfoUpdateDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_SUCCESS,
			payload: {
				data: personalInfoUpdateData
			}
		};
		expect(actions.fetchPersonalInfoUpdateDataSuccess(personalInfoUpdateData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchPersonalInfoUpdateDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch personalInfoUpdate JSon
	it('should create an action to fetch personalInfoUpdate data begin', () => {
		const expectedAction = {
			type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_BEGIN
		};
		expect(actions.savePersonalInfoUpdateDataBegin()).toEqual(expectedAction);
	}, 60000);

	it('should create an action to fetch personalInfoUpdate data success', () => {
		const expectedAction = {
			type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_SUCCESS,
			payload: {
				data: validData
			}
		};
		expect(actions.savePersonalInfoUpdateDataSuccess(personalInfoUpdateData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch personalInfoUpdate data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.savePersonalInfoUpdateDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	it('should create an action to fetch invalid personalInfoUpdate API data error', () => {
		const expectedAction = {
			type: types.VALIDATE_PERSONAL_INFO_UPDATE_DATA_INVALID,
			payload: {
				data: validData
			}
		};
		expect(actions.validatePersonalInfoUpdateDataInvalid(validData)).toMatchObject(expectedAction);
	}, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	test('creates FETCH_PERSONAL_INFO_UPDATE_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=PersonalInfo';

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_BEGIN },
			{
				type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_SUCCESS, payload: {
					data: {
						userId: 'bernardj2019',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPersonalInfoUpdateData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);
	test('creates FETCH_PERSONAL_INFO_UPDATE_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=PersonalInfo';

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});
		const expectedActions = [
			{ type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_BEGIN },
			{
				type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_FAILURE,
				payload: {
					data: {	}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function () {
			//console.log('inside timeout');
			done();
		}, 20000);
		return store.dispatch(actions.fetchPersonalInfoUpdateData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	}, 60000);
	test('creates SAVE_PERSONAL_INFO_UPDATE_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/updatePersonalInfo`;
		const post_data = {
			authToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJyYWh1bDI5MTEiLCJpYXQiOjE1NzY0MjkxMjMsImV4cCI6MTU3NjUxNTUyM30.6rNL-GuKrD42lmhxoGlayqMul1axGhKuRfzOvMaNhWA',
			consumerAccountId: 7,
			password: 'Password@1234',
			lastName: 'Bernard',
			zipCode: '700065',
			email: 'rahul.saha@optimizeitsystms.com',
			mobileNumber: '9051255380',
			contactMode: {
				emailId: 'Yes',
				mobileNumber: 'No'
			}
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
			{ type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_BEGIN },
			{
				type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_SUCCESS, payload: {
					data: {
						statusCode: 200,
						success: true,
						data: 'do something'
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.savePersonalInfoUpdateData(languageId, post_data)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test('creates VALIDATE_PERSONAL_INFO_UPDATE_DATA_INVALID when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/updatePersonalInfo`;
		const authToken = null;
		const consumerAccountId = 7;
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 401,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_BEGIN },
			{
				type: types.VALIDATE_PERSONAL_INFO_UPDATE_DATA_INVALID, payload: {
					data: {
						statusCode: 401,
						success: true,
						data: 'do something'
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.savePersonalInfoUpdateData(authToken, consumerAccountId, languageId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

});

describe('personalInfoUpdate Reducer', () => {
	it('should return the initial state', () => {
		expect(personalInfoUpdateReducer(undefined, {})).toEqual(initialState.personalInfoUpdateReducer);
	}, 60000);

	it('should handle FETCH_PERSONAL_INFO_UPDATE_DATA_BEGIN', () => {
		expect(
			personalInfoUpdateReducer({}, {
				type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true
			}
		);
	}, 60000);
	it('should handle FETCH_PERSONAL_INFO_UPDATE_DATA_SUCCESS', () => {
		expect(
			personalInfoUpdateReducer({}, {
				type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				personalInfoUpdateData: 'my test'
			}
		);
	}, 60000);
	it('should handle FETCH_PERSONAL_INFO_UPDATE_DATA_FAILURE', () => {
		expect(
			personalInfoUpdateReducer({}, {
				type: types.FETCH_PERSONAL_INFO_UPDATE_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				personalInfoUpdateData: {},
				error: 'my test error'
			}
		);
	}, 60000);

	it('should handle SAVE_PERSONAL_INFO_UPDATE_DATA_BEGIN', () => {
		expect(
			personalInfoUpdateReducer({}, {
				type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	}, 60000);
	it('should handle SAVE_PERSONAL_INFO_UPDATE_DATA_SUCCESS', () => {
		expect(
			personalInfoUpdateReducer({}, {
				type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false
			}
		);
	}, 60000);
	it('should handle SAVE_PERSONAL_INFO_UPDATE_DATA_FAILURE', () => {
		expect(
			personalInfoUpdateReducer({}, {
				type: types.SAVE_PERSONAL_INFO_UPDATE_DATA_FAILURE,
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
	it('should handle VALIDATE_PERSONAL_INFO_UPDATE_DATA_INVALID', () => {
		expect(
			personalInfoUpdateReducer({}, {
				type: types.VALIDATE_PERSONAL_INFO_UPDATE_DATA_INVALID,
				payload: { invalidData: 'my test invalid data' }
			})
		).toMatchObject(
			{
				//error: null,
				loading: false,
				//saveDataPersonatInfoUpdate: {},
				invalidData: { invalidData: 'my test invalid data' }
			}
		);
	}, 60000);

});
/*
//login content section testing
describe('personalInfoUpdate content section testing', () => {
	test('personalInfoUpdate content section should have modals', () => {
		const modals = personalInfoUpdateData.content.login.content.modal;
		expect(modals.length).toBeGreaterThan(0);
		modals.map(function (modal) {
			expect(modal.invalidCredential).not.toBeNull();
			expect(modal.passwordExpiry).not.toBeNull();
			expect(modal.passwordExpired).not.toBeNull();
			expect(modal.accountLocked).not.toBeNull();
			expect(modal.invalidUser).not.toBeNull();
		});
	}, 60000);
	test('personalInfoUpdate content section should have primaryButton', () => {
		const primaryButtons = personalInfoUpdateData.content.login.
			content.primaryButton;
		primaryButtons.map(function (primaryButton) {
			expect(primaryButton.href).not.toBeNull();
			expect(primaryButton.name).not.toBeNull();
		});
	}, 60000);
	test('personalInfoUpdate content passwordExpiry modal section should have secondaryButton', () => {
		const secondaryButton = personalInfoUpdateData.content.login.content.modal[1].passwordExpiry.secondaryButton;
		expect(secondaryButton.href).not.toBeNull();
		expect(secondaryButton.href).toBeDefined();
		expect(secondaryButton.name).not.toBeNull();
		expect(secondaryButton.name).toBeDefined();
	}, 60000);

}); */

