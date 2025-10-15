import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import {voterRegistrationService}  from '../actions/voterRegistration/voterRegistrationService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import VoterRegistrationPage from '../components/voterRegister/voterRegister';
import * as actions from '../actions/voterRegistration/voterRegistrationActions';
import * as types from '../actions/actionTypes';
import voterRegistrationReducer from '../reducers/voterRegistration/voterRegistrationReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import axios from "axios";
jest.mock("axios");

const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let voterRegistrationPageData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const data = require('./__mocks__/voterRegistrationMockData.json');

//voterRegistration component render testing
describe('voterRegistration component testing', () => {
	test('voterRegistration should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
    voterRegistrationPageData = await voterRegistrationService(languageId,stateId);
		expect(voterRegistrationPageData.statusCode).toBe(200);
    },60000);
});  

describe('VoterRegistrationPage Component render section testing' , () => {
	test('VoterRegistrationPage Component should render correctly', () => {
		render(
			<Router>
				<VoterRegistrationPage
					{...voterRegistrationPageData.data.content.voterRegistration}
					formDataSet={
						{
							isRegisteredVote: '',
							goingToRegister: ''
						}
					}
					handleChange={() => {}}
					onClickBackToHomeButton={() => {}}
					currentPageIndex={1}
					meMyHouseholdFormData={{ lastSaved: '' }}
					showSurveyModal={false}
					onHandleClose={() => {}}
					onSurveyModalButtonClick={() => {}}
					showWarningModal={false}
					errors={{
						isRegisteredVote: '',
						goingToRegister: ''
					}}
					isTakeSuvey={''}
				/>
			</Router>
		);
	}, 60000);

	test('Should create instance of VoterRegistrationPage component', () => {
		const voterRegistrationFormInstance = new VoterRegistrationPage(
			{
				...voterRegistrationPageData.data.content.voterRegistration,
					formDataSet: {
						isRegisteredVote: '',
						goingToRegister: ''
					},
					handleChange: () => {},
					onClickBackToHomeButton: () => {},
					currentPageIndex: 1,
					meMyHouseholdFormData: { lastSaved: '' },
					showSurveyModal: false,
					onHandleClose: () => {},
					onSurveyModalButtonClick: () => {},
					showWarningModal: false,
					errors: {
						isRegisteredVote: '',
						goingToRegister: ''
					},
					isTakeSuvey: ''
			}
		);
	});	
});
//Actions test for  voterRegistration
describe('Actions test for voterRegistration',() => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_VOTER_REGISTRATION_DATA_BEGIN
		};
		expect(actions.fetchVoterRegistrationDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
            type: types.FETCH_VOTER_REGISTRATION_DATA_SUCCESS,
			payload: {
				data: 'test'
			}
		};
		expect(actions.fetchVoterRegistrationDataSuccess('test')).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_VOTER_REGISTRATION_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchVoterRegistrationDataFailure(err)).toMatchObject(expectedAction);
	},60000);
});

//Service call checking for voterRegistration
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
    });
    test('creates FETCH_VOTER_REGISTRATION_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=VoterRegistration';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_VOTER_REGISTRATION_DATA_BEGIN },
			{
				type: types.FETCH_VOTER_REGISTRATION_DATA_SUCCESS, payload: {
					data: {
						userId: 'rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchVoterRegistrationData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates FETCH_VOTER_REGISTRATION_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=VoterRegistration';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_VOTER_REGISTRATION_DATA_BEGIN },
			{
				type: types.FETCH_VOTER_REGISTRATION_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchVoterRegistrationData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});

	},60000);
});    



//Reducers Checking for voterRegistration
describe('Reducers checking for voterRegistration',() => {
	it('should return the initial state', () => {
		expect(voterRegistrationReducer(undefined, {})).toEqual(initialState.voterRegistrationReducer);
	},60000);
	it('should handle FETCH_VOTER_REGISTRATION_DATA_BEGIN', () => {
		expect(
			voterRegistrationReducer({}, {
				type: types.FETCH_VOTER_REGISTRATION_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_VOTER_REGISTRATION_DATA_SUCCESS', () => {
		expect(
			voterRegistrationReducer({}, {
				type: types.FETCH_VOTER_REGISTRATION_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				voterRegistrationData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_VOTER_REGISTRATION_DATA_FAILURE', () => {
		expect(
			voterRegistrationReducer({}, {
				type: types.FETCH_VOTER_REGISTRATION_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				voterRegistrationData: {},
				error: 'my test error'
			}
		);
    },60000); 
});    