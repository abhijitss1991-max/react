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
import { selectProviderService } from '../actions/selectProvider/selectProviderService';
import SelectProviderComponent from '../components/selectProvider/selectProviderComponent';
import ProviderFilter from '../components/selectProvider/providerFilter'
import Googlemap from '../components/selectProvider/map/googlemap' 
import Map from '../components/selectProvider/map/map' 
import ProviderTiles from '../components/selectProvider/map/providertiles'
import ProviderCard from '../components/selectProvider/providerCard'
import * as actions from '../actions/selectProvider/selectProviderActions';
import * as types from '../actions/actionTypes';
import selectProviderReducer from '../reducers/selectProvider/selectProviderReducer';
import planAndProviderSearchReducer from '../reducers/planAndProviderSearch/planAndProviderSearchReducer'
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import axios from 'axios';
import planProviderReducer from '../reducers/planProviderReducer/planProviderReducer';
/* import selectPlanAndProviderSearchReducer from '../reducers/planAndProviderSearch/planAndProviderSearchReducer';
import planSelectionReducer from '../reducers/plansSelectionReducer/plansSelectionReducer'; */

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let selectProviderLabelData = {};
let ProviderDetails = {};
const validData = {};
const data = {authToken:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJhdXRodXNlcjEiLCJjb25zdW1lckFjY291bnRJZCI6MzA3MSwiaWF0IjoxNjM2NTQ0NjI3LCJleHAiOjE2MzY1NDU4Mjd9.HXhBF1hOADLXuDWzi7cz_pX5chZfpruN9RoQJB2-Jr0",userId:"authuser1",consumerAccountId:"3071"}

//const defaultLangId = languageId;

const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
//selectProviderLabelData = mockdata.selectProviderLabelData;
ProviderDetails = mockdata.ProviderDetails;

const reducerObject = {
	"error": null,
  "loading": false,
  "providerSearchData": {},
  "selectProviderServiceData": {}
}
const reducerObjectPlanAndProviderSearchReducer = {
		"storeSelectedBenifitId": 0,
		"selectPlanAndProviderData": {}
}
jest.mock('axios');
// Label data through service
describe('Select plan Services : ', () => {
	test('Fetch the label JSON Service', async () => {
		selectProviderLabelData = mockdata.selectProviderLabelData;
		axios.post.mockResolvedValue(selectProviderLabelData);
	await selectProviderService(languageId, stateId).then(res => {
		expect(selectProviderLabelData.data).toEqual(res)
		selectProviderLabelData = res;
	})
		 
	})
});

describe('Select Provider component testing', () => {
     /* test('selectProvider data should not be null', async () => {
		 selectProviderData = await selectProviderService(languageId, stateId);
		 expect(selectProviderData.statusCode).toBe(200);
		 }, 60000); */

		
    
    test('selectProviderData should have config and content section', () => {
		expect(selectProviderLabelData.selectProvider.config).not.toBeNull();
		expect(selectProviderLabelData.selectProvider.config).toBeDefined();
		expect(selectProviderLabelData.selectProvider.content).not.toBeNull();
		expect(selectProviderLabelData.selectProvider.content).toBeDefined();
    }, 60000);
    test('selectProviderData should have welcomeIntroduction section', () => {

		expect(selectProviderLabelData.selectProvider.content.primaryFields).not.toBeNull();
		expect(selectProviderLabelData.selectProvider.content.primaryFields).toBeDefined();
	}, 60000);
	// Test component render
    test('Select Provider render', async () => {
			const storeNew = mockStore({selectProviderReducer, planProviderReducer, 
				planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[]}, 
				benefitsForPlanAndProviderSelection:[{}]},
				selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:[]}},
				planSelectionReducer:{storePlan:{},planDetailsData:{}}
				});
        
        const component = mount(
            <Router>
                <Provider store={storeNew}>
                    <SelectProviderComponent 
                        selectProviderLabelData = {selectProviderLabelData} 
                        handleStep={() => { }}  
                        lastStep="0"
                        currentStep="0"
                        nextStepVal="0"
                        createProviderSearch={() => { }}
                        formDataSet = "null"
                        handleChange = {() => { }}
                        selectedData={() => { }}
                        getSelectedProviderData = {() => { }}
                        selectProviderServiceData = {() => { }}
                        showMap = "false"
                        saveSelectedProviderData = {() => { }}
                        providerSelectId = "0"
                        checkSearchFilter = "true"
                        latLngCenter = "0"
                        clearSearchData = "false"
                        serachBtnDis = "true"
                        >
		
												</SelectProviderComponent>
                </Provider>
            </Router>);
		}, 60000);
		
	test('provider filter render', async () => {
			//const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{}}});
				
				const component = mount(
						<Router>
								<Provider store={store}>
								 <ProviderFilter
                            selectProvider={selectProviderLabelData &&
                            selectProviderLabelData}
                            message = {selectProviderLabelData &&
                            selectProviderLabelData.messages}
                            createProviderSearch={() => { }}
                            formDataSet={() => { }}
                            handleChange={() => { }}
                            getSelectedProviderData={() => { }}
                            checkSearchFilter = {() => { }}
                            clearSearchData = {() => { }}
                            serachBtnDis = {() => { }}
                        />
												
								</Provider>
						</Router>);
	}, 60000);


test('google map render', async () => {
	const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{data:{providerId:1}}}});
		console.log("selectProviderLabelData", selectProviderLabelData);
		const component = mount(
				<Router>
						<Provider store={storeNew}>
							

										<Googlemap
														selectProviderLabelData={selectProviderLabelData}
														selectProviderServiceData={[]}
														saveSelectedProviderData={() => {}}
														latLngCenter = {() => { }}
										/>
										
						</Provider>
				</Router>);
}, 60000);
test('provider card render', async () => {
	//const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{}}});
		//console.log("ProviderDetails.data", ProviderDetails.data);
		const component = mount(
				<Router>
						<Provider store={store}>
							<ProviderCard 
								marker = {ProviderDetails.data} 
								providerId = {0} 
								setSelectedMarker={0}
								selectedMarkerId={0}
								selectProviderLabelData = {selectProviderLabelData}
								saveSelectedProviderData = {{}}
								selectLabel = {""}
																	/>							</Provider>
				</Router>);
}, 60000);

test('provider tiles card render', async () => {
	//const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{}}});
		//console.log("ProviderDetails.data", ProviderDetails.data);
		const component = mount(
			<Router>
						<Provider store={store}>
						<ProviderTiles
							markers={mockdata.markers.data}
							markerId={0}
							getTheStateOfMarker={()=>{}}
							setSelectedMarker={()=>{}}
							selectedMarkerId={0}
							selectProviderLabelData = {selectProviderLabelData}
							saveSelectedProviderData = {[]}
							latLngCenter = {0}
							selectLabel = {"select"}
        />

        </Provider>
				</Router>);
				
}, 60000);
test('provider tiles card render', async () => {
	//const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{}}});
		//console.log("ProviderDetails.data", ProviderDetails.data);
		const component = mount(
			<Router>
						<Provider store={store}>
						<Map latLngCenter = {{lat:0,lng:0}} 
						getTheStateOfMarker={() => {}}  
						markers={mockdata.markers.data} 
						setSelectedMarker={()=>{}} 
						mapZoomSize = {14} />
					

        </Provider>
				</Router>);
				
}, 60000);
});
// Action file testing
describe('actions test', () => {
	
	it('should create an action to fetch  data begin', () => {
		const expectedAction = {
			type: types.FETCH_SELECT_PROVIDER_DATA_BEGIN
		};
		expect(actions.fetchSelectProviderDataBegin()).toEqual(expectedAction);
	}, 60000);

	it('should create an action to fetch select provider data success', () => {
		const expectedAction = {
			type: types.FETCH_SELECT_PROVIDER_DATA_SUCCESS,
			payload: {data}
		};
		expect(actions.fetchSelectProviderDataSuccess(data)).toMatchObject(expectedAction);
	}, 60000);

	it('should create an action to fetch select provider data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_SELECT_PROVIDER_DATA_FAILURE,
				payload: { error }
		};
		expect(actions.fetchSelectProviderDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);
    it('should create an action to fetch select provider service data begin', () => {		
		const expectedAction = {
			type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_BEGIN
		};
		expect(actions.fetchSelectProviderServiceDataBegin(selectProviderLabelData)).toMatchObject(expectedAction);
    }, 60000);
    it('should create an action to fetch select provider service data success', () => {
		const expectedAction = {
			type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_SUCCESS,
			payload: {data}
		};
		expect(actions.fetchSelectProviderServiceDataSuccess(data)).toMatchObject(expectedAction);
    }, 60000);
    it('should create an action to fetch select provider service data success', () => {
        const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_FAILURE,
			payload: {error}
		};
		expect(actions.fetchSelectProviderServiceDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);
    it('should create an action to store Provider Search Data success', () => {
		const expectedAction = {
			type: types.STORE_PROVIDER_SEARCH_DATA
		};
		expect(actions.storeProviderSearchData()).toMatchObject(expectedAction);
    }, 60000);
    it('should create an action to reset Provider Search Data success', () => {
		const expectedAction = {
			type: types.RESET_PROVIDER_DATA
		};
		expect(actions.resetProviderData()).toMatchObject(expectedAction);
    }, 60000);
    it('should create an action to store selected Provider Data success', () => {
		const expectedAction = {
			type: types.STORE_SELECTED_PROVIDER_DATA
		};
		expect(actions.storeSelectedProviderData()).toMatchObject(expectedAction);
    }, 60000);
    it('should create an action to reset selected Provider Data success', () => {
		const expectedAction = {
			type: types.RESET_SELECTED_PROVIDER_DATA
		};
		expect(actions.resetSelectedProviderData()).toMatchObject(expectedAction);
    }, 60000);
});

// Reducers Checking for selectProvider
describe('Reducers checking for selectProvider',() => {
	it('should return the initial state', () => {
		expect(selectProviderReducer(reducerObject, {})).toEqual(initialState.selectProviderReducer);
	},60000);
	it('should handle FETCH_SELECT_PROVIDER_DATA_BEGIN', () => {
		expect(
			selectProviderReducer({}, {
				type: types.FETCH_SELECT_PROVIDER_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_SELECT_PROVIDER_DATA_SUCCESS', () => {
		expect(
			selectProviderReducer({}, {
				type: types.FETCH_SELECT_PROVIDER_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				selectProviderLabelData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_SELECT_PROVIDER_DATA_FAILURE', () => {
		expect(
			selectProviderReducer({}, {
				type: types.FETCH_SELECT_PROVIDER_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				selectProviderLabelData: {},
				error: 'my test error'
			}
		);
	},60000);
	/**********/
	it('should handle FETCH_SELECT_PROVIDER_SERVICE_DATA_BEGIN', () => {
		expect(
			selectProviderReducer({}, {
				type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_SELECT_PROVIDER_SERVICE_DATA_SUCCESS', () => {
		expect(
			selectProviderReducer({}, {
				type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				selectProviderServiceData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_SELECT_PROVIDER_SERVICE_DATA_FAILURE', () => {
		expect(
			selectProviderReducer({}, {
				type: types.FETCH_SELECT_PROVIDER_SERVICE_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				selectProviderServiceData: {},
				error: 'my test error'
			}
		);
	},60000);
	/***** */
	//Reducers checking for STORE_PROVIDER_SEARCH_DATA
	it('should handle STORE_PROVIDER_SEARCH_DATA', () => {
		expect(
			selectProviderReducer({}, {
				type: types.STORE_PROVIDER_SEARCH_DATA,
				payload: 'my test'
			})
		).toMatchObject(
			{
				providerSearchData: 'my test'
			}
		);
	},60000);
	//Reducers checking for RESET_SELECTED_PROVIDER_DATA
	it('should handle RESET_PROVIDER_DATA', () => {
		expect(
			selectProviderReducer({}, {
				type: types.RESET_PROVIDER_DATA,
			
			})
		).toMatchObject(
			{
				selectProviderServiceData: {},				
				providerSearchData: {}
			}
		);
	},60000);
	//Reducers checking for STORE_SELECTED_PROVIDER_DATA
	it('should handle STORE_SELECTED_PROVIDER_DATA', () => {
		expect(
			selectProviderReducer({}, {
				type: types.STORE_SELECTED_PROVIDER_DATA,
				payload: 'my test'
			})
		).toMatchObject(
			{
				selectedProviderData: 'my test'
			}
		);
	},60000);
	//Reducers checking for RESET_SELECTED_PROVIDER_DATA
	it('should handle RESET_SELECTED_PROVIDER_DATA', () => {
		expect(
			selectProviderReducer({}, {
				type: types.RESET_SELECTED_PROVIDER_DATA,
			
			})
		).toMatchObject(
			{
				selectedProviderData: {}
			}
		);
	},60000);
});

// Reducers Checking for planAndProviderSearchReducer
describe('Reducers checking for planAndProviderSearchReducer',() => {
	it('should return the initial state', () => {
		expect(planAndProviderSearchReducer(reducerObjectPlanAndProviderSearchReducer, {})).toEqual(initialState.planAndProviderSearchReducer);
	},60000);
	it('should handle FETCH_PLAN_AND_PROVIDER_DATA_BEGIN', () => {
		expect(
			planAndProviderSearchReducer({}, {
				type: types.FETCH_PLAN_AND_PROVIDER_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS', () => {
		expect(
			planAndProviderSearchReducer({}, {
				type: types.FETCH_PLAN_AND_PROVIDER_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				selectPlanAndProviderData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_PLAN_AND_PROVIDER_DATA_FAILURE', () => {
		expect(
			planAndProviderSearchReducer({}, {
				type: types.FETCH_PLAN_AND_PROVIDER_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				selectPlanAndProviderData: {},
				error: 'my test error'
			}
		);
	},60000);
	it('should handle STORE_SELECTED_BENIFIT_ID', () => {
		expect(
			planAndProviderSearchReducer({}, {
				type: types.STORE_SELECTED_BENIFIT_ID,
				payload: 'my test'
			})
		).toMatchObject(
			{
				storeSelectedBenifitId: 'my test'
			}
		);
	},60000);
	it('should handle STORE_PROVIDER_SEARCH_FETCHED_DATA', () => {
		expect(
			planAndProviderSearchReducer({}, {
				type: types.STORE_PROVIDER_SEARCH_FETCHED_DATA,
				payload: 'my test'
			})
		).toMatchObject(
			{
				providerSearchFetchedData: 'my test'
			}
		);
	},60000);
	it('should handle RESET_FETCH_PLAN_AND_PROVIDER_DATA', () => {
		expect(
			planAndProviderSearchReducer({}, {
				type: types.RESET_FETCH_PLAN_AND_PROVIDER_DATA,
				payload: 'my test'
			})
		).toMatchObject(
			{
				selectPlanAndProviderData: 'my test'
			}
		);
	},60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	//const selectProviderLabelData = selectProviderLabelData;
	test('creates  when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson`;
		const error = 'Error occured';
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
				type: types.FETCH_SELECT_PROVIDER_DATA_SUCCESS, payload: {
					data
				}
			},
			{type: types.FETCH_SELECT_PROVIDER_DATA_FAILURE,
	payload: { error }}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchSelectProviderData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

});


 
 
 