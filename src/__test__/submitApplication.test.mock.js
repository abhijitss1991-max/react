import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { submitApplicationService } from '../actions/submitApplication/submitApplicationService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import SubmitAppFormPage from '../components/submitApp/submitApp';
import * as actions from '../actions/submitApplication/submitApplicationActions';
import * as types from '../actions/actionTypes';
import submitApplicationReducer from '../reducers/submitApplication/submitApplicationReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';


const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let submitApplicationPageData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const cstState = {
    showSubmitModal: false,
    showSuccessModal:false,
    formErrors: null,
    formDataSet: null,
    formValid: false,
    isFormSubmited: false,
    retrieveData: null,
    defaultLangId: 'en',
    isApplicableTANFAndSNAF: false,
    showSubmitApplicationShowSaveAsDraftModal: false,
    lastSaved: '',
    TANFAndSNAF: [
        'mayNeedParticipateInEmploymentAndTrainingOrWorkforceProgram',
        'exemptFromWorkRegistrationRequirements',
        'willAcceptBonaFideOfferOfSuitableEmployment'
    ]
};

//ForgotPasswordForm component render testing
describe('submitApplicationPageData component testing', () => {
	test('submitApplicationPageData should not be null', async () => {
		submitApplicationPageData = await submitApplicationService(languageId,stateId);
		expect(submitApplicationPageData.statusCode).toBe(200);
    },60000);

    test('submitApplication should have config and content section', () => {
        expect(submitApplicationPageData.data.content.submitApplication.config).not.toBeNull();
        expect(submitApplicationPageData.data.content.submitApplication.config).toBeDefined();
        expect(submitApplicationPageData.data.content.submitApplication.content).not.toBeNull();
        expect(submitApplicationPageData.data.content.submitApplication.content).toBeDefined();
    },60000);

    test('submitApplication content section testing', () => {
        let applicationDataSavedSuccessfulModal = submitApplicationPageData.data.content.submitApplication.content.applicationDataSavedSuccessfulModal;
        expect(applicationDataSavedSuccessfulModal).not.toBeNull();
        expect(applicationDataSavedSuccessfulModal).toBeDefined();
        let applicationDataDrafSavedSuccessfulModal = submitApplicationPageData.data.content.submitApplication.content.applicationDataDrafSavedSuccessfulModal;
        expect(applicationDataDrafSavedSuccessfulModal).not.toBeNull();
        expect(applicationDataDrafSavedSuccessfulModal).toBeDefined();
    });

    test('submitApplication Component should render correctly', () => {
        render(
            <Router>
                <SubmitAppFormPage
                    {...submitApplicationPageData.data.content.submitApplication}
                    componentState={cstState}
                    showSubmitApplicationShowSaveAsDraftModal={false}
                    submitApplicationSaveAsDraftModalOnClick={() => {}}
                    hideSubmitApplicationShowSaveAsDraftModal={() => {}}
                    handleChange={() => {}}
                    onClicksaveAsDraftButton={() => {}}
                    onClickBackButton={() => {}}
                    onClickNextButton={() => {}}
                    currentPageIndex={1}
                />
            </Router>
        );
    },60000);

    test('submitApplication Component should all required props', () => {
        const component = shallow(
            <Router>
                <SubmitAppFormPage
                    {...submitApplicationPageData.data.content.submitApplication}
                    componentState={cstState}
                    showSubmitApplicationShowSaveAsDraftModal={false}
                    submitApplicationSaveAsDraftModalOnClick={() => {}}
                    hideSubmitApplicationShowSaveAsDraftModal={() => {}}
                    handleChange={() => {}}
                    onClicksaveAsDraftButton={() => {}}
                    onClickBackButton={() => {}}
                    onClickNextButton={() => {}}
                    currentPageIndex={1}
                />
            </Router>
        );
        expect(component.debug()).toMatchSnapshot();
    },60000);
});    

//Actions test for  submitApplication
describe('Actions test for submitApplication',() => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_SUBMIT_APPLICATION_DATA_BEGIN
		};
		expect(actions.fetchSubmitApplicationDataBegin()).toEqual(expectedAction);
	},60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_SUBMIT_APPLICATION_DATA_SUCCESS,
			payload: {
				data: 'test'
			}
		};
		expect(actions.fetchSubmitApplicationDataSuccess('test')).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_SUBMIT_APPLICATION_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchSubmitApplicationDataFailure(err)).toMatchObject(expectedAction);
	},60000);

    // Actions for fetch saveSubmitApplicationData JSon
    it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.SAVE_SUBMIT_APPLICATION_DATA_BEGIN
		};
		expect(actions.saveSubmitApplicationDataBegin()).toEqual(expectedAction);
    },60000);
    
	it('should create an action to fetch validate saveSubmitApplicationData data success', () => {
		const expectedAction = {
			type: types.SAVE_SUBMIT_APPLICATION_DATA_SUCCESS,
			payload: {
				data: submitApplicationPageData
			}
		};
		expect(actions.saveSubmitApplicationDataSuccess(submitApplicationPageData)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch validate saveSubmitApplicationData data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.SAVE_SUBMIT_APPLICATION_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.saveSubmitApplicationDataFailure(err)).toMatchObject(expectedAction);
    },60000);

    // Actions for fetch saveAsDraftSubmitAppData JSon
    it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_BEGIN
		};
		expect(actions.saveAsDraftSubmitAppDataBegin()).toEqual(expectedAction);
    },60000);
    
	it('should create an action to fetch validate saveAsDraftSubmitAppData data success', () => {
		const expectedAction = {
			type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_SUCCESS,
			payload: {
				data: submitApplicationPageData
			}
		};
		expect(actions.saveAsDraftSubmitAppDataSuccess(submitApplicationPageData)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch validate saveAsDraftSubmitAppData data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.saveAsDraftSubmitAppDataFailure(err)).toMatchObject(expectedAction);
    },60000);

    it('should create an action to fetch validate validateSubmitApplicationData data success', () => {
		const expectedAction = {
			type: types.VALIDATE_SUBMIT_APPLICATION_DATA_INVALID,
			payload: {
				data: submitApplicationPageData
			}
		};
		expect(actions.validateSubmitApplicationDataInvalid(submitApplicationPageData)).toMatchObject(expectedAction);
	},60000);
});    

//Service call checking for SubmitApplication
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});

    test('creates SubmitApplication when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=SubmitApplication';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_SUBMIT_APPLICATION_DATA_BEGIN },
			{
				type: types.FETCH_SUBMIT_APPLICATION_DATA_SUCCESS, payload: {
					data: {
						userId: 'rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchSubmitApplicationData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);
	
	test('creates SubmitApplication when fetching data has been done', (done) => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
	    let queryparams = `languageId=${languageId}`;
	    queryparams += `&stateId=${stateId}`;
	    queryparams += '&screenName=SubmitApplication';

		fetchMock.getOnce(endpoint+queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_SUBMIT_APPLICATION_DATA_BEGIN },
			{
				type: types.FETCH_SUBMIT_APPLICATION_DATA_FAILURE, payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		setTimeout(function() {
			done();
		},20000);

		return store.dispatch(actions.fetchSubmitApplicationData('','')).catch((error) => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch('error');
		});
    },60000);
    
	test('creates SAVE_SUBMIT_APPLICATION_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/submit`;
		const languageId='en';
		const signUpData={
			meMyHouseholdFormData: {
				memberHouseholdRelationshipDetails: []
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
            {type: types.SAVE_SUBMIT_APPLICATION_DATA_BEGIN},
			{
				    type: types.SAVE_SUBMIT_APPLICATION_DATA_SUCCESS, payload: {
					data: {
						languageId: 'en',
						signUpData: {
							meMyHouseholdFormData: {
								memberHouseholdRelationshipDetails: []
							}
						}
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.saveSubmitApplicationData(languageId,signUpData)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	},60000);

	test('creates SAVE_AS_DRAFT_SUBMIT_APP_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/save`;
		const meMyHouseholdFormPageData={
			meMyHouseholdFormData: {
				memberHouseholdRelationshipDetails: []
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
			{type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_BEGIN},
			{
				type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_SUCCESS, payload: {
					data: {
						userId: 'rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.submitApplicationSaveAsDraft(meMyHouseholdFormPageData)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
    },60000);
});    

//Reducers Checking for submitApplication
describe('Reducers checking for submitApplication',() => {
	it('should return the initial state', () => {
		expect(submitApplicationReducer(undefined, {})).toEqual(initialState.submitApplicationReducer);
	},60000);

	it('should handle FETCH_SUBMIT_APPLICATION_DATA_BEGIN', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.FETCH_SUBMIT_APPLICATION_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_SUBMIT_APPLICATION_DATA_SUCCESS', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.FETCH_SUBMIT_APPLICATION_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				submitAppData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_SUBMIT_APPLICATION_DATA_FAILURE', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.FETCH_SUBMIT_APPLICATION_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				submitAppData: {},
				error: 'my test error'
			}
		);
	},60000);

    it('should handle SAVE_SUBMIT_APPLICATION_DATA_BEGIN', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.SAVE_SUBMIT_APPLICATION_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
    },60000);
	it('should handle SAVE_SUBMIT_APPLICATION_DATA_SUCCESS', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.SAVE_SUBMIT_APPLICATION_DATA_SUCCESS,
				payload: {
					meMyHouseholdFormData: {
						memberHouseholdRelationshipDetails: []
					}	
				}
			})
		).toMatchObject(
			{
                loading: false,
                invalidData: {},
				submitAppDataJson: {
					meMyHouseholdFormData: {
						memberHouseholdRelationshipDetails: []
					}	
				}
			}
		);
	},60000);

	it('should handle SAVE_SUBMIT_APPLICATION_DATA_FAILURE', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.SAVE_SUBMIT_APPLICATION_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				submitAppDataJson: {},
				error: 'my test error'
			}
		);
    },60000);
    
    it('should handle SAVE_AS_DRAFT_SUBMIT_APP_DATA_BEGIN', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
    },60000);
	it('should handle SAVE_AS_DRAFT_SUBMIT_APP_DATA_SUCCESS', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
                saveAsDraftDataJson: 'my test',
                error: null
			}
		);
	},60000);

	it('should handle SAVE_AS_DRAFT_SUBMIT_APP_DATA_FAILURE', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.SAVE_AS_DRAFT_SUBMIT_APP_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				saveAsDraftDataJson: {},
				error: 'my test error'
			}
		);
	},60000);

	it('should handle VALIDATE_SUBMIT_APPLICATION_DATA_INVALID', () => {
		expect(
			submitApplicationReducer({}, {
				type: types.VALIDATE_SUBMIT_APPLICATION_DATA_INVALID,
				payload: {
                    data: 'my test'
                }
			})
		).toMatchObject(
			{
				loading: false,
                invalidData: 'my test',
                submitAppDataJson: {}
			}
		);
	},60000);

});