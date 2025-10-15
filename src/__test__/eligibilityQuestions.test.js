
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import { shallow } from 'enzyme';
import * as actions from '../actions/eligibilityQuestions/eligibilityQuestionsActions';
import * as types from '../actions/actionTypes';
import eligibilityQuestionsReducer from '../reducers/eligibilityQuestions/eligibilityQuestionsReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import {eligibilityQuestionsService} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let eligibilityQuestionsPageData = {};
import Adapter from 'enzyme-adapter-react-16';
import Enzyme from 'enzyme';
import axios from "axios";


jest.mock("axios");

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const data = require("./__mocks__/eligibilityQuestionsMockDataAxios.json");


describe('EligibilityQuestionsService Container Testing: ', () => {
	test('EligibilityQuestionsService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		eligibilityQuestionsPageData = await eligibilityQuestionsService(languageId, stateId);
		expect(eligibilityQuestionsPageData.statusCode).toBe(200);
		//eligibilityQuestionsPageData = data.data;
		expect(eligibilityQuestionsPageData.errno).toBeUndefined();
		expect(eligibilityQuestionsPageData).not.toBeNull();
		expect(eligibilityQuestionsPageData).toBeDefined();
	}, 60000);

	test('EligibilityQuestionsService should have config and content section',
		() => {
			eligibilityQuestionsPageData = eligibilityQuestionsPageData.data;
			expect(eligibilityQuestionsPageData.config).not.toBeNull();
			expect(eligibilityQuestionsPageData.config).toBeDefined();
			expect(eligibilityQuestionsPageData.content).not.toBeNull();
			expect(eligibilityQuestionsPageData.content).toBeDefined();
		}, 60000);
	it('Rendering without crashing', () => {
		expect(eligibilityQuestionsPageData).toMatchSnapshot();
	}, 60000);
});

//Actions test for  EligibilityQuestions
describe('Actions test for EligibilityQuestions',() => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_BEGIN
		};
		expect(actions.fetchEligibilityQuestionsDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS,
			payload: {
				data: 'test'
			}
		};
		expect(actions.fetchEligibilityQuestionsDataSuccess('test')).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchEligibilityQuestionsDataFailure(err)).toMatchObject(expectedAction);
	},60000);

	//Actions test for setAnswerData
	it('should create an setAnswerData action to fetch config data success', () => {
		const expectedAction = {
			type: types.SET_ANSWER_DATA,
			payload: {}
		};
		expect(actions.setAnswerData()).toMatchObject(expectedAction);
	},60000);

	//Actions test for setErrorData
	it('should create an setErrorData action to fetch config data success', () => {
		const expectedAction = {
			type: types.SET_ERROR_DATA,
			payload: {}
		};
		expect(actions.setErrorData()).toMatchObject(expectedAction);
	},60000);

	//Actions test for setCurPagePositionData
	it('should create an setCurPagePositionData action to fetch config data success', () => {
		const expectedAction = {
			type: types.SET_CURRENT_PAGE_POSITION_DATA,
			payload: {}
		};
		expect(actions.setCurPagePositionData()).toMatchObject(expectedAction);
	},60000);

	//Actions test for setProgressData
	it('should create an setProgressData action to fetch config data success', () => {
		const expectedAction = {
			type: types.SET_PROGRESS_DATA,
			payload: {}
		};
		expect(actions.setProgressData()).toMatchObject(expectedAction);
	},60000);

	//Actions test for setCurPageSizeData
	it('should create an setCurPageSizeData action to fetch config data success', () => {
		const expectedAction = {
			type: types.SET_CURRENT_PAGE_SIZE_DATA,
			payload: {}
		};
		expect(actions.setCurPageSizeData()).toMatchObject(expectedAction);
	},60000);

	//Actions test for setBannerTextData
	it('should create an setBannerTextData action to fetch config data success', () => {
		const expectedAction = {
			type: types.SET_BANNER_TEXT_DATA,
			payload: {}
		};
		expect(actions.setBannerTextData()).toMatchObject(expectedAction);
	},60000);

	//Actions test for resetAllQuestionData
	it('should create an resetAllQuestionData action to fetch config data success', () => {
		const expectedAction = {
			type: types.RESET_ALL_QUESTION_DATA,
			payload: {}
		};
		expect(actions.resetAllQuestionData()).toMatchObject(expectedAction);
	},60000);
});	

//Service call checking for eligibilityQuestions
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test('creates FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS when fetching data has been done', async () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=EligibilityQuestions';

		// fetchMock.getOnce(endpoint+queryparams, {
		// 	resData: {
		// 		statusCode: 200,
		// 		success: true,
		// 		data: 'do something'
		// 	},
		// 	headers: { 'content-type': 'application/json' }
		// });

		axios.post = jest.fn().mockResolvedValue(data);
		eligibilityQuestionsPageData = await eligibilityQuestionsService(languageId,stateId);
		expect(axios.post).toHaveBeenCalledTimes(1);

		const expectedActions = [
			{ type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_BEGIN },
			{
				type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS, payload: {
					data: {
						userId: 'sunnyb1410',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchEligibilityQuestionsData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);
});	

//Reducers Checking for eligibilityQuestions
describe('Reducers checking for eligibilityQuestions',() => {
	const questionAnsjson = {
		sizeOfHousehold: 0,
		anyoneDisabledInHousehold: 'yes',
		anyoneEnrolledInCollege: 'no',
		anyonePregnantInHousehold: 'yes',
		anyoneUSCitizenInHousehold: 'yes',
		doMembersPurchaseAndPrepareMeals: 'no',
		monthlyIncomeFromOtherSources: 50,
		monthlyIncomeOfHousehold: 20,
		monthlySpentOnHeatingAndCooling: 35,
		monthlySpentOnRentOrMortage: 45,
		numberOfBabiesExcepted: 2,
		numberOfPeopleAgeAbove64: 3,
		numberOfPeopleAgeBelow18: 2,
		numberOfPeopleAgeBetween19and59: 2,
		numberOfPeopleAgeBetween60and64: 3
	};
	it('should return the initial state', () => {
		expect(eligibilityQuestionsReducer(undefined, {})).toEqual(initialState.eligibilityQuestionsReducer);
	},60000);

	it('should handle FETCH_ELIGIBILITY_QUESTIONS_DATA_BEGIN', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				pageData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_ELIGIBILITY_QUESTIONS_DATA_FAILURE', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.FETCH_ELIGIBILITY_QUESTIONS_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				pageData: {},
				error: 'my test error'
			}
		);
	},60000);

	//Reducers checking for SET_ANSWER_DATA
	it('should handle SET_ANSWER_DATA', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.SET_ANSWER_DATA,
				payload: 'my test'
			})
		).toMatchObject(
			{
				questionsAnsJson: {}
			}
		);
	},60000);

	//Reducers checking for SET_ERROR_DATA
	it('should handle SET_ERROR_DATA', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.SET_ERROR_DATA,
				payload: 'my test'
			})
		).toMatchObject(
			{
				questionsErrorJson: {}
			}
		);
	},60000);

	//Reducers checking for SET_PROGRESS_DATA
	it('should handle SET_PROGRESS_DATA', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.SET_PROGRESS_DATA,
				payload: {
					progress:'my test'
				}
			})
		).toMatchObject(
			{
				progress: 'my test'
			}
		);
	},60000);

	//Reducers checking for SET_CURRENT_PAGE_POSITION_DATA
	it('should handle SET_CURRENT_PAGE_POSITION_DATA', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.SET_CURRENT_PAGE_POSITION_DATA,
				payload: {
					curPagePosition:'my test'
				}
			})
		).toMatchObject(
			{
				curPagePosition: 'my test'
			}
		);
	},60000);

	//Reducers checking for SET_CURRENT_PAGE_SIZE_DATA
	it('should handle SET_CURRENT_PAGE_SIZE_DATA', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.SET_CURRENT_PAGE_SIZE_DATA,
				payload: {
					curPageSize:'my test'
				}
			})
		).toMatchObject(
			{
				curPageSize: 'my test'
			}
		);
	},60000);

	//Reducers checking for SET_IS_INIT_ANSWER_DATA
	it('should handle SET_IS_INIT_ANSWER_DATA', () => {
		expect(
			eligibilityQuestionsReducer({}, {
				type: types.SET_IS_INIT_ANSWER_DATA,
				payload: {
					isInitAnswer:'my test'
				}
			})
		).toMatchObject(
			{
				isInitAnswer: 'my test'
			}
		);
	},60000);

	//Reducers checking for SET_BANNER_TEXT_DATA
	it('should handle SET_BANNER_TEXT_DATA', () => {
		const pageData = {
			pageData: {
				data: {
					content: {
						banner: {
							content: {
								headline: {
									text: 'Welcome'
								},
								paragraph: {
									text: 'World'
								}
							}
						}
					}
				}
			}
		}
		expect(
			eligibilityQuestionsReducer({...pageData}, {
				type: types.SET_BANNER_TEXT_DATA,
				payload: {
					headline:'Welcome',
					text: 'World'
				}
			})
		).toMatchObject(
			{
				...pageData
			}
		);
	},60000);

	//Reducers checking for RESET_ALL_QUESTION_DATA
	it('should handle RESET_ALL_QUESTION_DATA', () => {
		expect(eligibilityQuestionsReducer({}, {
			type: types.RESET_ALL_QUESTION_DATA
		})).toEqual(initialState.eligibilityQuestionsReducer);
	},60000);
});