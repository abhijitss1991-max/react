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
import { updateSecurityQuestionsService } from '../actions/updateSecurityQuestions/updateSecurityQuestionsService';
import SecurityQuestionUpdateForm from '../components/securityQuestionUpdateForm/securityQuestionUpdateForm';
import * as actions from '../actions/updateSecurityQuestions/updateSecurityQuestionsActions';
import * as types from '../actions/actionTypes';
import updateSecurityQuestionsReducer from '../reducers/updateSecurityQuestions/updateSecurityQuestionsReducer';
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
let updateSecurityQuestionsData = {};
const validData = {};
//const defaultLangId = languageId;

const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

const data = require("./__mocks__/securityQuestionUpdateMock.json");

//const store = mockStore(initialState);
describe('securityQuestionUpdateForm Component Testing: ', () => {
	test('updateSecurityQuestionsService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		updateSecurityQuestionsData = await updateSecurityQuestionsService(languageId, stateId);
		//updateSecurityQuestionsData = data;
		expect(updateSecurityQuestionsData.statusCode).toBe(200);
		updateSecurityQuestionsData = updateSecurityQuestionsData.data;
		expect(updateSecurityQuestionsData.config).not.toBeNull();
		expect(updateSecurityQuestionsData.content).not.toBeNull();
		//console.log('updateSecurityQuestionsData =',updateSecurityQuestionsData);
	}, 60000);

	it('securityQuestionUpdateForm Component should have all the required props', () => {

		const invalidData = {
			message: '',
			remainAttempts: ''
		};
		const componentState = {
			passwordStrength: '',
			passwordStrengthProgress: 0,
			forgotPasswordFormData: {
				confirmNewPassword: '',
				currentPassword: '',
				newPassword: '',
				showNewPassword: false,
				showConfirmNewPassword: false
			},
			errors: {},
			isInvalid: {},
			passwordStrengthProgressColor: '',
			label: '',
			currentPage: 0,
			validate: false,
			show: false,
			showOldPasswordError: false,
			showInvalidCredentialModal: false,
			showSuccessModal: false,
			showErrorModal: false,
			showWarningModal: false,
			nextLocation: '',
			isBlocking: false,
			isSubmitted: false,
			formErrors: null,
			formDataSet: null,
			formValid: false,
			isFormSubmited: false,
			showSubmitModal: false,
			benifitToggle: true,
			isRedirectLogin: false
		};
		const component = mount(
			<Provider store={store}>
				<Router>
					<SecurityQuestionUpdateForm
						{...updateSecurityQuestionsData.content.securityQuestion}
						updateSecurityQuestions={updateSecurityQuestionsData.content.securityQuestion}
						onShowSubmitModal={() => {}}
						onClickSubmit={() => {}}
						onClickGoBack={() => {}}
						onToggleButton={() => {}}
						invalidData={invalidData}
						updateSecurityQuestionsData={updateSecurityQuestionsData.content}
						onSubmitButtonClicked={() => {}}
						handleChange={() => {}}
						handleBlur={() => {}}
						handleBlockedNavigation={() => {}}
						invalidCredentialModal={updateSecurityQuestionsData.content.securityQuestion.content.modal[0].invalidCredential}
						accountLockedModal={updateSecurityQuestionsData.content.securityQuestion.content.modal[1].accountLockedModal}
						onAccountLockedModalButtonClick={() => {}}
						onSubmitModalButtonClick={() => {}}
						show={false}
						showInvalidCredentialModal={false}
						showAccountLockedModal={false}
						showOldPasswordError={false}
						showSuccessModal={false}
						showErrorModal={false}
						showWarningModal={false}
						isBlocking={false}
						handleClose={() => {}}
						componentState={componentState}
					/>
				</Router>
			</Provider>
		);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);
	test('securityQuestionUpdateForm Component should render correctly', () => {
		const invalidData = {
			message: '',
			remainAttempts: ''
		};
		const componentState = {
			passwordStrength: '',
			passwordStrengthProgress: 0,
			forgotPasswordFormData: {
				confirmNewPassword: '',
				currentPassword: '',
				newPassword: '',
				showNewPassword: false,
				showConfirmNewPassword: false
			},
			errors: {},
			isInvalid: {},
			passwordStrengthProgressColor: '',
			label: '',
			currentPage: 0,
			validate: false,
			show: false,
			showOldPasswordError: false,
			showInvalidCredentialModal: false,
			showSuccessModal: false,
			showErrorModal: false,
			showWarningModal: false,
			nextLocation: '',
			isBlocking: false,
			isSubmitted: false,
			formErrors: null,
			formDataSet: null,
			formValid: false,
			isFormSubmited: false,
			showSubmitModal: false,
			benifitToggle: true,
			isRedirectLogin: false
		};
		render(
			<Provider store={store}>
				<Router>
					<SecurityQuestionUpdateForm
						{...updateSecurityQuestionsData.content.securityQuestion}
						updateSecurityQuestions={updateSecurityQuestionsData.content.securityQuestion}
						onShowSubmitModal={() => {}}
						onClickSubmit={() => {}}
						onClickGoBack={() => {}}
						onToggleButton={() => {}}
						invalidData={invalidData}
						updateSecurityQuestionsData={updateSecurityQuestionsData.content}
						onSubmitButtonClicked={() => {}}
						handleChange={() => {}}
						handleBlur={() => {}}
						handleBlockedNavigation={() => {}}
						invalidCredentialModal={updateSecurityQuestionsData.content.securityQuestion.content.modal[0].invalidCredential}
						accountLockedModal={updateSecurityQuestionsData.content.securityQuestion.content.modal[1].accountLockedModal}
						onAccountLockedModalButtonClick={() => {}}
						onSubmitModalButtonClick={() => {}}
						show={false}
						showInvalidCredentialModal={false}
						showAccountLockedModal={false}
						showOldPasswordError={false}
						showSuccessModal={false}
						showErrorModal={false}
						showWarningModal={false}
						isBlocking={false}
						handleClose={() => {}}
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
			type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_BEGIN
		};
		expect(actions.fetchUpdateSecurityQuestionsDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_SUCCESS,
			payload: {
				data: updateSecurityQuestionsData
			}
		};
		expect(actions.fetchUpdateSecurityQuestionsDataSuccess(updateSecurityQuestionsData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchUpdateSecurityQuestionsDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch validateupdateSecurityQuestionsData JSon
	it('should create an action to fetch validate updateSecurityQuestions data begin', () => {
		const expectedAction = {
			type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_BEGIN
		};
		expect(actions.saveUpdateSecurityQuestionsDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch validate updateSecurityQuestions data success', () => {
		const expectedAction = {
			type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_SUCCESS,
			payload: {
				data: validData
			}
		};
		expect(actions.saveUpdateSecurityQuestionsDataSuccess(updateSecurityQuestionsData)).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch validate updateSecurityQuestions data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.saveUpdateSecurityQuestionsDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	it('should create an action to fetch invalid updateSecurityQuestions data error', () => {
		const expectedAction = {
			type: types.VALIDATE_SECURITY_QUESTION_UPDATE_DATA_INVALID,
			payload: {
				data: validData
			}
		};
		expect(actions.validateUpdateSecurityQuestionsDataInvalid(validData)).toMatchObject(expectedAction);
	}, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test('creates SAVE_SECURITY_QUESTION_UPDATE_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/updateSecurityQuestionsAnswers`;
		const updateSecurityQuestionsData = {
			password: "Password@1234",
			questions:[{
				questionId: "1",
				answer:"answer1"
			},
			{
				questionId: "2",
				answer: "answer2"
			},
			{
				questionId: "3",
				answer: "answer3"
			}]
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
			{ type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_BEGIN },
			{
				type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_SUCCESS, payload: {
					data: {
						"userId": "rahul2911"
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.saveUpdateSecurityQuestionsData(languageId, updateSecurityQuestionsData)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test('creates FETCH_SECURITY_QUESTION_UPDATE_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=SecurityQuestion';

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_BEGIN },
			{
				type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_SUCCESS, payload: {
					data: {
						userId: 'rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchUpdateSecurityQuestionsData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);
});

describe('updateSecurityQuestions Reducer', () => {
	it('should return the initial state', () => {
		expect(updateSecurityQuestionsReducer(undefined, {})).toEqual(initialState.updateSecurityQuestionsReducer);
	}, 60000);

	it('should handle FETCH_SECURITY_QUESTION_UPDATE_DATA_BEGIN', () => {
		expect(
			updateSecurityQuestionsReducer({}, {
				type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	}, 60000);
	it('should handle FETCH_SECURITY_QUESTION_UPDATE_DATA_SUCCESS', () => {
		expect(
			updateSecurityQuestionsReducer({}, {
				type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_SUCCESS,
				payload: "my test"
			})
		).toMatchObject(
			{
				loading: false,
				updateSecurityQuestionsPageData: "my test"
			}
		);
	}, 60000);
	it('should handle FETCH_SECURITY_QUESTION_UPDATE_DATA_FAILURE', () => {
		expect(
			updateSecurityQuestionsReducer({}, {
				type: types.FETCH_SECURITY_QUESTION_UPDATE_DATA_FAILURE,
				payload: {
					error: "my test error"
				}
			})
		).toMatchObject(
			{
				loading: false,
				updateSecurityQuestionsPageData: {},
				error: "my test error"
			}
		);
	}, 60000);

	it('should handle SAVE_SECURITY_QUESTION_UPDATE_DATA_BEGIN', () => {
		expect(
			updateSecurityQuestionsReducer({}, {
				type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	}, 60000);
	it('should handle SAVE_SECURITY_QUESTION_UPDATE_DATA_SUCCESS', () => {
		expect(
			updateSecurityQuestionsReducer({}, {
				type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_SUCCESS,
				payload: "my test"
			})
		).toMatchObject(
			{
				loading: false,
				invalidData: {},
				updateSecurityQuestionsData: "my test"
			}
		);
	}, 60000);
	it('should handle SAVE_SECURITY_QUESTION_UPDATE_DATA_FAILURE', () => {
		expect(
			updateSecurityQuestionsReducer({}, {
				type: types.SAVE_SECURITY_QUESTION_UPDATE_DATA_FAILURE,
				payload: {
					error: "my test error"
				}
			})
		).toMatchObject(
			{
				loading: false,
				error: "my test error"
			}
		);
	}, 60000);
	it('should handle VALIDATE_SECURITY_QUESTION_UPDATE_DATA_INVALID', () => {
		expect(
			updateSecurityQuestionsReducer({}, {
				type: types.VALIDATE_SECURITY_QUESTION_UPDATE_DATA_INVALID,
				payload: "my test invalid data"
			})
		).toMatchObject(
			{
				loading: false,
				invalidData: "my test invalid data",
			}
		);
	}, 60000);

});


//updateSecurityQuestions content section testing
// describe('updateSecurityQuestions content section testing', () => {
// 	test('updateSecurityQuestions content section should have modals', () => {
// 		const modals = updateSecurityQuestionsData.content.updateSecurityQuestions.content.modal;
// 		expect(modals.length).toBeGreaterThan(0);
// 		modals.map(function (modal) {
// 			expect(modal.invalidCredential).not.toBeNull();
// 			expect(modal.passwordExpiry).not.toBeNull();
// 			expect(modal.passwordExpired).not.toBeNull();
// 			expect(modal.accountLocked).not.toBeNull();
// 			expect(modal.invalidUser).not.toBeNull();
// 		});
// 	}, 60000);
// 	test('updateSecurityQuestions content section should have primaryButton', () => {
// 		const primaryButtons = updateSecurityQuestionsData.content.updateSecurityQuestions.
// 			content.primaryButton;
// 		primaryButtons.map(function (primaryButton) {
// 			expect(primaryButton.href).not.toBeNull();
// 			expect(primaryButton.name).not.toBeNull();
// 		});
// 	}, 60000);
// 	test('updateSecurityQuestions content passwordExpiry modal section should have secondaryButton', () => {
// 		const secondaryButton = updateSecurityQuestionsData.content.updateSecurityQuestions.content.modal[1].passwordExpiry.secondaryButton;
// 		expect(secondaryButton.href).not.toBeNull();
// 		expect(secondaryButton.href).toBeDefined();
// 		expect(secondaryButton.name).not.toBeNull();
// 		expect(secondaryButton.name).toBeDefined();
// 	}, 60000);

// });
