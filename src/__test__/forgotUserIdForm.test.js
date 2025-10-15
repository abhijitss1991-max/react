import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { forgotUserIdService } from '../actions/forgotUserId/forgotUserIdService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import ForgotUserIdFormPage from '../components/forgotUserIdForm/forgotUserIdForm';
import { ForgotUserIdForm } from '../components/forgotUserIdForm/forgotUserIdForm';
import * as actions from '../actions/forgotUserId/forgotUserIdActions';
import * as types from '../actions/actionTypes';
import forgotUserIdReducer from '../reducers/forgotUserId/forgotUserIdReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';


const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let forgotUserIdPageData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

const cststate = {
	forgotUserIdFormData: {
		answer0: '',
		answer1: '',
		answer2: '',
		q0: '',
		q1: '',
		q2: '',
		firstName: '',
		lastName: '',
		emailId: ''
	},
	errors: {},
	isInvalid: {},
	label: '',
	currentPage: 0,
	validate: false,
	show: false,
	userId: '',
	showWrongUserInfo: false,
	showWrongSecurityQuestionsInfo: false,
	resetUserIdSuccess: false
};

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = require('./__mocks__/forgetUserIdMockData.json');

//ForgotUserId component render testing
describe('forgotUserIdForm component testing', () => {
	test('forgotUserIdPageData should not be null', async () => {
		//forgotUserIdPageData = await forgotUserIdService(languageId,stateId);
		forgotUserIdPageData = data;
		expect(forgotUserIdPageData.statusCode).toBe(200);
		forgotUserIdPageData = forgotUserIdPageData.data;
	},60000);
	test('forgotUserIdPageData should have config and content section',() =>{
		expect(forgotUserIdPageData.config).not.toBeNull();
		expect(forgotUserIdPageData.config).toBeDefined();
		expect(forgotUserIdPageData.content).not.toBeNull();
		expect(forgotUserIdPageData.content).toBeDefined();
	},60000);
	test('forgotUserId config section should not be null',() =>{
		expect(forgotUserIdPageData.content.forgotUserId.config.theme).not.toBeNull();
		expect(forgotUserIdPageData.content.forgotUserId.config.theme).toBeDefined();
	},60000);
	test('forgotUserId content section should not be null',() =>{
		expect(forgotUserIdPageData.content.forgotUserId.content).not.toBeNull();
		expect(forgotUserIdPageData.content.forgotUserId.content).toBeDefined();
	},60000);
	it('forgotUserIdForm Component should have all the required props', () => {
		console.log("forgotUserIdPageData---", forgotUserIdPageData.content.forgotUserId.content.pages);
		const component = shallow(
			<Router>
				<ForgotUserIdFormPage
					{...forgotUserIdPageData.content.forgotUserId}
					{...cststate}
					onSubmitButtonClicked = {() => { }}
					onHandleChanged = {() => { }}
					modalClose = {() => { }}
					handleClose = {() => { }}
				/>
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	},60000);
	test('forgotUserIdForm Component should render correctly', () => {
		render(
			<Router>
				<ForgotUserIdFormPage
					{...forgotUserIdPageData.content.forgotUserId}
					onSubmitButtonClicked = {() => { }}
					onHandleChanged = {() => { }}
					modalClose = {() => { }}
					handleClose = {() => { }}
					{...cststate}
				/>
			</Router>
		);
	},60000);

	test('Should create instance of forgotUserIdForm component',() => {
		const forgotUserIdFormInstance = new ForgotUserIdForm(
			{...forgotUserIdPageData.content.forgotUserId,
				onSubmitButtonClicked: () => { },
				onHandleChanged: () => { },
				modalClose: () => { },
				handleClose: () => { },
				currentPage:1,
				history: {
					push: () => {}
				},
				...cststate}
		);

		const event = {
			preventDefault: () => {}
		};

		//onClickSubmit is called
		const onClickSubmitMock = jest.fn(() => forgotUserIdFormInstance
			.onClickSubmit(event));

		onClickSubmitMock();
		expect(onClickSubmitMock).toHaveBeenCalled();

		//modalClose is called
		expect(forgotUserIdFormInstance.modalClose).toBeInstanceOf(Function);

		const modalCloseMock = jest.fn(() => forgotUserIdFormInstance.modalClose());

		modalCloseMock();
		expect(modalCloseMock).toHaveBeenCalled();

	},60000);
});

//Actions testing for ForgotUserIdForm
describe('Actions test for forgotUserIdForm',() => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_FORGOT_USERID_DATA_BEGIN
		};
		expect(actions.fetchForgotUserIdDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_FORGOT_USERID_DATA_SUCCESS,
			payload: {
				forgotUserIdData: forgotUserIdPageData
			}
		};
		expect(actions.fetchForgotUserIdDataSuccess(forgotUserIdPageData)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_FORGOT_USERID_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchForgotUSerIdDataFailure(err)).toMatchObject(expectedAction);
	},60000);

	// Actions for fetch validateForgotUserIdData JSon
	it('should create an action to fetch validate forgotUserId data success', () => {
		const expectedAction = {
			type: types.VALIDATE_USER_INFO_SUCCESS,
			payload: {
				validatedUserInfoData: forgotUserIdPageData
			}
		};
		expect(actions.validatedUserInfoSuccess(forgotUserIdPageData)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch validate forgotUserId data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.VALIDATE_USER_INFO_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.validatedUserInfoFaliure(err)).toMatchObject(expectedAction);
	},60000);

	// Actions for fetch validateForgotUserIdSeccurityQuestions Data JSon
	it('should create an action to fetch validate forgotUserIdSecurityQuestions data success', () => {
		const expectedAction = {
			type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_SUCCESS,
			payload: {
				validatedUserIdSecurityQuestionsData: forgotUserIdPageData
			}
		};
		expect(actions.validatedUserIdSecurityQuestionsSuccess(forgotUserIdPageData)).toMatchObject(expectedAction);
	},60000);

	it('should create an action to fetch validate forgotUserIdSecurityQuestions data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.validatedUserIdSecurityQuestionsFailure(err)).toMatchObject(expectedAction);
	},60000);

});

//Service call checking for ForgotUserIdForm
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test('creates VALIDATE_USER_ID_SECURITY_QUESTIONS_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/fuquestioncheck`;
		const userInfo = {
			firstName: 'Rahul',
			lastName: 'Saha',
			emailId: 'rahul.saha@optimizeitsystms.com',
			questionId: 2,
			answer: 'answer2'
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
			{
				type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_SUCCESS, payload: {
					data: {
						userId: 'Rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateUserIdSecurityQuestionsData(userInfo)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates VALIDATE_USER_ID_SECURITY_QUESTIONS_FAILURE when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/fuquestioncheck`;
		const userInfo = {
			firstName: 'Rahul',
			lastName: 'Saha',
			emailId: 'rahul.saha@optimizeitsystms.com',
			questionId: 2,
			answer: 'answer2'
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{
				type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateUserIdSecurityQuestionsData('')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	},60000);

	test('creates VALIDATE_USER_INFO_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/forgotuserid`;
		const userInfo = {
			firstName: 'Rahul',
			lastName: 'Saha',
			emailId: 'rahul.saha@optimizeitsystms.com'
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
			{
				type: types.VALIDATE_USER_INFO_SUCCESS, payload: {
					data: {
						userId: 'Rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateUserInfoData(userInfo)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates VALIDATE_USER_INFO_FAILURE when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/forgotuserid`;
		const userInfo = {
			firstName: 'Rahul',
			lastName: 'Saha',
			emailId: 'rahul.saha@optimizeitsystms.com'
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{
				type: types.VALIDATE_USER_INFO_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateUserInfoData('')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	},60000);

	test('creates FETCH_FORGOT_USERID_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=forgotUserId';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_FORGOT_USERID_DATA_BEGIN },
			{
				type: types.FETCH_FORGOT_USERID_DATA_SUCCESS, payload: {
					data: {
						userId: 'Rahul2911'
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchForgotUserIdData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates FETCH_FORGOT_USERID_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=forgotUserId';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_FORGOT_USERID_DATA_BEGIN },
			{
				type: types.FETCH_FORGOT_USERID_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchForgotUserIdData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
	},60000);
});

//Reducers checking for ForgotUserIdForm
describe('Reducers checking for forgotUserIdForm',() => {
	it('should return the initial state', () => {
		expect(forgotUserIdReducer(undefined, {})).toEqual(initialState.forgotUserIdReducer);
	},60000);

	it('should handle FETCH_FORGOT_USERID_DATA_BEGIN', () => {
		expect(
			forgotUserIdReducer({}, {
				type: types.FETCH_FORGOT_USERID_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_FORGOT_USERID_DATA_SUCCESS', () => {
		expect(
			forgotUserIdReducer({}, {
				type: types.FETCH_FORGOT_USERID_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				forgotUserIdData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_FORGOT_USERID_DATA_FAILURE', () => {
		expect(
			forgotUserIdReducer({}, {
				type: types.FETCH_FORGOT_USERID_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				forgotUserIdData: {},
				error: 'my test error'
			}
		);
	},60000);

	it('should handle VALIDATE_USER_INFO_SUCCESS', () => {
		expect(
			forgotUserIdReducer({}, {
				type: types.VALIDATE_USER_INFO_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				validatedUserInfoData: 'my test'
			}
		);
	},60000);
	it('should handle VALIDATE_USER_INFO_FAILURE', () => {
		expect(
			forgotUserIdReducer({}, {
				type: types.VALIDATE_USER_INFO_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				validatedUserInfoData: {},
				error: 'my test error'
			}
		);
	},60000);

	it('should handle VALIDATE_USER_ID_SECURITY_QUESTIONS_SUCCESS', () => {
		expect(
			forgotUserIdReducer({}, {
				type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				validatedUserIdSecurityQuestionsData: 'my test'
			}
		);
	},60000);

	it('should handle VALIDATE_USER_ID_SECURITY_QUESTIONS_FAILURE', () => {
		expect(
			forgotUserIdReducer({}, {
				type: types.VALIDATE_USER_ID_SECURITY_QUESTIONS_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				validatedUserIdSecurityQuestionsData: {},
				error: 'my test error'
			}
		);
	},60000);
});

//ForgotUserIdForm content section testing
describe('forgotUserIdForm content section testing',() =>{
	test('forgotUserId content section should have pages',() =>{
		const pages = forgotUserIdPageData.content.forgotUserId.content.pages;
		expect(pages).not.toBeNull();
		expect(pages).toBeDefined();
		expect(pages.length).toBeGreaterThan(0);
		pages.map(function (page) {
			expect(page.content).not.toBeNull();
			expect(page.content).toBeDefined();
			expect(page.content.headline).toBeDefined();
			expect(page.content.headline).not.toBeNull();
			expect(page.content.headline.text).not.toBeNull();
			expect(page.content.headline.iconDetails.url).not.toBeNull();
			expect(page.content.headline.iconDetails.url).toBeDefined();
			page.content.primaryField.map(function (field) {
				expect(field.fieldType).not.toBeNull();
				expect(field.fieldType).toBeDefined();
				expect(field.fieldLabel).not.toBeNull();
				expect(field.fieldLabel).toBeDefined();
				expect(field.validations).toBeDefined();
				expect(field.name).not.toBeNull();
				expect(field.name).toBeDefined();
			});
		});
	},60000);
	test('forgotUserId content section should have modal',() =>{
		const modals = forgotUserIdPageData.content.forgotUserId.content.modal;
		expect(modals.length).toBeGreaterThan(0);
		modals.map(function (modal) {
			expect(modal.accountLockedModal).not.toBeNull();
			expect(modal.wrongUserIdModal).not.toBeNull();
			expect(modal.userRecoveredModal).not.toBeNull();
		});
	},60000);
	test('forgotUserId content section should have primaryButton',() =>{
		const primaryButtons = forgotUserIdPageData.content.forgotUserId.
			content.primaryButton;
		primaryButtons.map(function (primaryButton) {
			expect(primaryButton.href).not.toBeNull();
			expect(primaryButton.name).not.toBeNull();
		});
	},60000);
	test('forgotUserId content section should have backToLoginLink',() =>{
		const backToLoginLinks =
		forgotUserIdPageData.content.forgotUserId.content.backToLoginLink;
		backToLoginLinks.map(function (backToLoginLink) {
			expect(backToLoginLink.href).not.toBeNull();
			expect(backToLoginLink.href).toBeDefined();
			expect(backToLoginLink.name).not.toBeNull();
			expect(backToLoginLink.name).toBeDefined();
		});
	},60000);
	test('forgotUserId content section should have questions',() =>{
		const questions = forgotUserIdPageData.content.forgotUserId.content.questions;
		questions.map(function (question) {
			expect(question.value).not.toBeNull();
			expect(question.value).toBeDefined();
		});
	},60000);
});
