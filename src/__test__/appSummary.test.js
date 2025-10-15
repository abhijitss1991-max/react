import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { appSummaryService } from '../actions/appSummary/appSummaryService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import ApplicationSummaryFormPage from '../components/applicationSummary/applicationSummary';
import * as actions from '../actions/appSummary/appSummaryActions';
import * as types from '../actions/actionTypes';
import appSummaryReducer from '../reducers/appSummary/appSummaryReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import { authToken } from './config_test';
import axios from "axios";
jest.mock("axios");


const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let appSummaryPageData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
import * as ApplicationSummaryConstantJSON from "../resources/json/enApplicationSummaryConstantJSON.json";
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const data = require('./__mocks__/appSummaryMockData.json');
//jest.mock('axios', () => jest.fn(() => Promise.resolve({ data: 'data' })));


//applicationSummary component render testing
describe('applicationSummary component testing', () => {

    const cstState = {
		retrieveData: null,
		householdSaveData: {
			applicationState: {
				expeditedSnapProgram: 'YES'
			}
		},
		snapProgram: true
	}
	test('appSummaryPageData should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		appSummaryPageData = await appSummaryService(languageId,stateId);
		expect(appSummaryPageData.statusCode).toBe(200);
        appSummaryPageData = appSummaryPageData.data;
    },60000);
    
	test('appSummaryPageData should have config and content section',() =>{
		expect(appSummaryPageData.content.summaryDetails.config).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.config).toBeDefined();
		expect(appSummaryPageData.content.summaryDetails.content).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content).toBeDefined();
    },60000);
	
	test('appSummaryPageData should have pages and controls section',() => {
		expect(appSummaryPageData.content.summaryDetails.content.pages).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.pages).toBeDefined();
		expect(appSummaryPageData.content.summaryDetails.content.controls).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.controls).toBeDefined();
	},60000);

	test('appSummaryPageData pages content section testing',() => {
		expect(appSummaryPageData.content.summaryDetails.content.pages[0].id).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.pages[0].id).toBeDefined();
		expect(appSummaryPageData.content.summaryDetails.content.pages[0].sections).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.pages[0].sections).toBeDefined();

		appSummaryPageData.content.summaryDetails.content.pages[0].sections[0].subSections.map(subSection => {
			expect(subSection.id).not.toBeNull();
			expect(subSection.id).toBeDefined();
			expect(subSection.name).not.toBeNull();
			expect(subSection.name).toBeDefined();
			expect(subSection.fields).not.toBeNull();
			expect(subSection.fields).toBeDefined();
		});
	},60000);

   test('appSummaryPageData controls content section testing', () => {
		expect(appSummaryPageData.content.summaryDetails.content.controls[0].config).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.controls[0].config).toBeDefined();
		expect(appSummaryPageData.content.summaryDetails.content.controls[0].content).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.controls[0].content).toBeDefined();
		expect(appSummaryPageData.content.summaryDetails.content.controls[1].config).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.controls[1].config).toBeDefined();
		expect(appSummaryPageData.content.summaryDetails.content.controls[1].content).not.toBeNull();
		expect(appSummaryPageData.content.summaryDetails.content.controls[1].content).toBeDefined();
   });

   test('appSummaryPageData component should render properly',() => {
        const lastSaved={
            lastSaved:''
        };
        render(
            <Router>
                <ApplicationSummaryFormPage
                    {...appSummaryPageData.content.summaryDetails}
                    onClicksaveAsDraftButton={() => {}}
                    onClickBackButton={() => {}}
                    onClickNextButton={() => {}}
                    onClickRedirection={() => {}}
                    currentPageIndex={1}
                    meMyHouseholdFormData={lastSaved}
					componentState={cstState}
					householdSaveData={cstState.householdSaveData}
                />
            </Router>
        );
   },60000);

   test('appSummaryPageData component should have all required props', () => {
        const lastSaved={
            lastSaved:''
        };
        const component = shallow(
            <Router>
                <ApplicationSummaryFormPage
                    {...appSummaryPageData.content.summaryDetails}
                    onClicksaveAsDraftButton={() => {}}
                    onClickBackButton={() => {}}
                    onClickNextButton={() => {}}
                    onClickRedirection={() => {}}
                    currentPageIndex={1}
                    meMyHouseholdFormData={lastSaved}
                    componentState={cstState}
                />
            </Router>
        );
        expect(component.debug()).toMatchSnapshot();
   },60000);

   test('Instance of appSummaryPageData component should created',() => {
        const lastSaved={
            lastSaved:''
        };
        const appSummaryInstance = new ApplicationSummaryFormPage(
            {...appSummaryPageData.content.summaryDetails,
                    onClicksaveAsDraftButton: () => {},
                    onClickBackButton: () => {},
                    onClickNextButton: () => {},
                    onClickRedirection: () => {},
                    currentPageIndex: 1,
                    meMyHouseholdFormData: lastSaved,
                    componentState: cstState}
        );
   },60000);
});   

////Actions test for  applicationSummary
describe('Actions test for applicationSummary',() => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_APP_SUMMARY_DATA_BEGIN
		};
		expect(actions.fetchAppSummaryDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_APP_SUMMARY_DATA_SUCCESS,
			payload: {
				data: 'test'
			}
		};
		expect(actions.fetchAppSummaryDataSuccess('test')).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_APP_SUMMARY_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchAppSummaryDataFailure(err)).toMatchObject(expectedAction);
    },60000);
    
    // Actions for fetch fetchAppSummaryAPIData JSon
    it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_APP_SUMMARY_API_DATA_BEGIN
		};
		expect(actions.fetchAppSummaryAPIDataBegin()).toEqual(expectedAction);
    },60000);
	it('should create an action to fetch validate fetchAppSummaryAPIData data success', () => {
		const expectedAction = {
			type: types.FETCH_APP_SUMMARY_API_DATA_SUCCESS,
			payload: {
				data: appSummaryPageData
			}
		};
		expect(actions.fetchAppSummaryAPIDataSuccess(appSummaryPageData)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch validate fetchAppSummaryAPIData data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_APP_SUMMARY_API_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchAppSummaryAPIDataFailure(err)).toMatchObject(expectedAction);
    },60000);
    it('should create an action to fetch validate fetchAppSummaryAPIData data inValid', () => {
		const expectedAction = {
			type: types.FETCH_APP_SUMMARY_API_DATA_INVALID,
			payload: {
				data: 'test'
			}
		};
		expect(actions.fetchAppSummaryAPIDataInvalid('test')).toMatchObject(expectedAction);
    },60000);
    it('should create an action to fetch validate setAppSummaryActionData data', () => {
		const expectedAction = {
			type: types.SET_APP_SUMMARY_ACTION_DATA,
			payload: {
				data: 'test'
			}
		};
		expect(actions.setAppSummaryActionData('test')).toMatchObject(expectedAction);
	},60000);
});

//Service call checking for applicationSummary
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
    });
    test('creates FETCH_APP_SUMMARY_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=ApplicationSummary';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_APP_SUMMARY_DATA_BEGIN },
			{
				type: types.FETCH_APP_SUMMARY_DATA_SUCCESS, payload: {
					data: {
						userId: 'rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchAppSummaryData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);
	
	test('creates FETCH_APP_SUMMARY_DATA_FAILURE when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=ApplicationSummary';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_APP_SUMMARY_DATA_BEGIN },
			{
				type: types.FETCH_APP_SUMMARY_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchAppSummaryData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
    },60000);
    
    test('creates FETCH_APP_SUMMARY_API_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/retrieve`;
		const consumerAccountId = 524;
		const trackingId = 102;
		const languageId ='en';
	
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_APP_SUMMARY_API_DATA_BEGIN },
			{
				type: types.FETCH_APP_SUMMARY_API_DATA_SUCCESS, payload: {
					data: {
						authToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJyYWh1bDI5MTEiLCJpYXQiOjE1NjkzMTA1NDAsImV4cCI6MTU2OTMxNDE0MH0.hlOMhvjpOxhM82BjUSR3nksJj7uVGI86HBIjQxbXi84',
						consumerAccountId: 7,
						trackingId: 102,
						languageId: 'en'
					}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.fetchAppSummaryAPIData(authToken,  consumerAccountId, trackingId, languageId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates retrievedSavedApplicationData FETCH_APP_SUMMARY_API_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/retrieve`;
		const consumerAccountId = 524;
		const trackingId = 102;
		const languageId ='en';
	
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_APP_SUMMARY_API_DATA_BEGIN },
			{
				type: types.FETCH_APP_SUMMARY_API_DATA_SUCCESS, payload: {
					data: {
						authToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJyYWh1bDI5MTEiLCJpYXQiOjE1NjkzMTA1NDAsImV4cCI6MTU2OTMxNDE0MH0.hlOMhvjpOxhM82BjUSR3nksJj7uVGI86HBIjQxbXi84',
						consumerAccountId: 7,
						trackingId: 102,
						languageId: 'en'
					}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.retrieveSavedApplicationData(authToken,  consumerAccountId, trackingId, languageId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);
});   

//Reducers Checking for applicationSummary
describe('Reducers checking for applicationSummary',() => {
	it('should return the initial state', () => {
		expect(appSummaryReducer(undefined, {})).toEqual(initialState.appSummaryReducer);
	},60000);

	it('should handle FETCH_APP_SUMMARY_DATA_BEGIN', () => {
		expect(
			appSummaryReducer({}, {
				type: types.FETCH_APP_SUMMARY_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
                error: null,
                summaryActionData: null
			}
		);
	},60000);
	it('should handle FETCH_APP_SUMMARY_DATA_SUCCESS', () => {
		expect(
			appSummaryReducer({}, {
				type: types.FETCH_APP_SUMMARY_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
                summaryActionData: null,
				summaryData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_APP_SUMMARY_DATA_FAILURE', () => {
		expect(
			appSummaryReducer({}, {
				type: types.FETCH_APP_SUMMARY_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				summaryData: {},
				error: 'my test error'
			}
		);
	},60000);

    it('should handle FETCH_APP_SUMMARY_API_DATA_BEGIN', () => {
		expect(
			appSummaryReducer({}, {
				type: types.FETCH_APP_SUMMARY_API_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
                error: null,
                summaryAPIErrData: {}
			}
		);
    },60000);
    
	it('should handle FETCH_APP_SUMMARY_API_DATA_SUCCESS', () => {
		expect(
			appSummaryReducer({}, {
				type: types.FETCH_APP_SUMMARY_API_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				summaryAPIData: 'my test'
			}
		);
	},60000);

	it('should handle FETCH_APP_SUMMARY_API_DATA_FAILURE', () => {
		expect(
			appSummaryReducer({}, {
				type: types.FETCH_APP_SUMMARY_API_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
                summaryAPIData: {},
                summaryAPIErrData: {},
				error: 'my test error'
            }
		);
    },60000);
    
    it('should handle FETCH_APP_SUMMARY_API_DATA_INVALID', () => {
		expect(
			appSummaryReducer({}, {
				type: types.FETCH_APP_SUMMARY_API_DATA_INVALID,
				payload: {
					data: 'my test'
				}
			})
		).toMatchObject(
			{
				loading: false,
                summaryAPIErrData: 'my test',
                summaryAPIData: {},
				error: null
			}
		);
    },60000);
    
    it('should handle SET_APP_SUMMARY_ACTION_DATA', () => {
		expect(
			appSummaryReducer({}, {
                type: types.SET_APP_SUMMARY_ACTION_DATA,
                payload: {
                    data: 'my test'
                }
			})
		).toMatchObject(
			{
                summaryActionData: 'my test'
			}
		);
    },60000);
});
