import React from 'react';
import '../matchMedia.mock';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import { shallow, configure } from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import DashboardPlanProvider from '../components/dashboardPlanProvider/dashboardPlanProvider';
import ButtonRender from '../components/dashboardPlanProvider/buttonRender';
import PlanProviderTableComponent from '../components/dashboardPlanProvider/planProviderTableComponent';
import * as actions from '../actions/planProviderDashboard/planProviderDashboardAction';
import * as types from '../actions/actionTypes';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import {planProviderDashboardService, fetchHealthcareBenefitsService} from '../actions/planProviderDashboard/planProviderDashboardService';
import planProviderReducer from '../reducers/planProviderReducer/planProviderReducer';
import { initialState } from '../reducers/initialState';
import  {benefitsReducer} from '../reducers/benefitsDashboard/benefitsDashboardReducer'
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let providerProviderDashboardLabelData = {};
let benefitsForPlanAndProviderSelection = {};
const reducerObject = {
	planProviderDashboardJsonData: {},
	benefitsForPlanAndProviderSelection: [],
	helthcareBenefitsData : {},
	loading: false,
	error: null
}
let planProviderTableComponent = "";
/*****Service */

jest.mock('axios');


describe('Select plan Provider dashboard Services : ', () => {
    test('Fetch the plan Provider dashboard label JSON Service', async () => {
		providerProviderDashboardLabelData = mockdata.providerProviderDashboardLabelData.data;
	    axios.post.mockResolvedValue(providerProviderDashboardLabelData);
		await planProviderDashboardService(languageId, stateId).then(res => {
			expect(providerProviderDashboardLabelData.data).toEqual(res)
			providerProviderDashboardLabelData = res;
		})
       
    })
});
/************************* */

describe('plan provider dashboard component testing', () => {
    test('plan provider dashboard should render', async () => {
		
		const providerProviderDashboardLabelData  =  mockdata.providerProviderDashboardLabelData.data;
		console.log("providerProviderDashboardLabelData", providerProviderDashboardLabelData)
        const component = mount(
            <Router><Provider store={store}>
               <DashboardPlanProvider 
                handleStep = {()=>{}}
                setTabData={{}} 
                planProviderData = {providerProviderDashboardLabelData}
                healthcareBenefitsData = {[]}
                selectedHealthcareBenefits = {[]}
                />

            </Provider> </Router>);
	}, 60000);

	test('plan provider dashboard should render', async () => {
		const providerProviderDashboardLabelData  =  mockdata.providerProviderDashboardLabelData.data;
		//
		const storeNew = mockStore({		
			benefitsReducer:{benefitsHealthCareList:{activeBenefits:{healthcareBenefits:["test"],
			snapBenefits:["test"], tanfBenefits:["test"]}}},
			planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[]},
			benefitsForPlanAndProviderSelection:[{}]}
		});
		const component = mount(
            <Router><Provider store={storeNew}>
               <DashboardPlanProvider 
                handleStep = {()=>{}}
                setTabData={{}} 
                planProviderData = {providerProviderDashboardLabelData}
                healthcareBenefitsData = {mockdata.benefitsForPlanAndProviderSelection.data}
                selectedHealthcareBenefits = {mockdata.benefitsForPlanAndProviderSelection.data}
                />

            </Provider> </Router>);
	}, 60000);
	test('plan provider dashboard should render', async () => {
		const providerProviderDashboardLabelData  =  mockdata.providerProviderDashboardLabelData.data;
		//
		const storeNew = mockStore({		
			benefitsReducer:{benefitsHealthCareList:{activeBenefits:{healthcareBenefits:["test"],
			snapBenefits:["test"], tanfBenefits:["test"]}}},
			planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[]},
			benefitsForPlanAndProviderSelection:[{}]}
		});
		const component = mount(
            <Router><Provider store={storeNew}>
               <DashboardPlanProvider 
                handleStep = {()=>{}}
                setTabData={{}} 
                planProviderData = {providerProviderDashboardLabelData.content}
                healthcareBenefitsData = {mockdata.benefitsForPlanAndProviderSelection.data}
                selectedHealthcareBenefits = {mockdata.benefitsForPlanAndProviderSelection.data}
                />

            </Provider> </Router>);
	}, 60000);

	
	
	test('plan provider dashboard ButtonRender should render', async () => {
		const providerProviderDashboardLabelData  =  mockdata.providerProviderDashboardLabelData.data;	
        const component = mount(
            <Router><Provider store={store}>
               <ButtonRender
					buttonData={providerProviderDashboardLabelData.content.navigationButton}
					onClickHandler={()=>{}}
					selectedMemberCount = {0}
					isDisabled={false}

													/> 

            </Provider> </Router>);
	}, 60000);
	
	test('plan provider dashboard PlanProviderTableComponent should render', async () => {
		const providerProviderDashboardLabelData  =  mockdata.providerProviderDashboardLabelData.data;
 planProviderTableComponent = mount(
            <Router><Provider store={store}>
               <PlanProviderTableComponent
				result={[]}
				setResult={()=>{}}
				planProviderData={providerProviderDashboardLabelData}
				tableHeaderData={providerProviderDashboardLabelData.content.benefitDetail.table.headers}
				benefitHeading={providerProviderDashboardLabelData.content.benefitDetail.config.headerText}
				isSelectableColumnRow={false}
				planStatus={providerProviderDashboardLabelData.planStatus}
				getSelectedMemberList={()=>{}}
				selectedHealthCareBenefits={[]}
				enablePlanProviderChangebtn={false} />

            </Provider> </Router>);
	}, 60000);
	
	test('plan provider dashboard PlanProviderTableComponent should render', async () => {
		const providerProviderDashboardLabelData  =  mockdata.providerProviderDashboardLabelData.data;
	const component = mount(
		<Router><Provider store={store}>
		   <PlanProviderTableComponent
			result={mockdata.benefitsForPlanAndProviderSelection.data}
			setResult={()=>{}}
			planProviderData={providerProviderDashboardLabelData}
			tableHeaderData={providerProviderDashboardLabelData.content.benefitDetail.table.headers}
			benefitHeading={providerProviderDashboardLabelData.content.benefitDetail.config.headerText}
			isSelectableColumnRow={false}
			planStatus={providerProviderDashboardLabelData.planStatus}
			getSelectedMemberList={()=>{}}
			selectedHealthCareBenefits={mockdata.benefitsForPlanAndProviderSelection.data}
			enablePlanProviderChangebtn={false} />

		</Provider> </Router>);
}, 60000);
});

describe('actions test', () => {
    let planProviderData = providerProviderDashboardLabelData;
	// Actions for fetch configPublis JSon
	it('should create an action to fetch dashboard label data', () => {
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN
		};
		expect(actions.fetchPlanProviderDashboardDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch dashboard label data', () => {
		const planProviderData =  mockdata.providerProviderDashboardLabelData.data;		
		const expectedAction = {
			type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_SUCCESS,
	        payload: { planProviderData }
		};
		expect(actions.fetchPlanProviderDashboardDataSuccess(planProviderData)).toMatchObject(expectedAction);
    }, 60000); 
});

describe('Select plan Provider dashboard Services : ', () => {
    test('Fetch the plan Provider dashboard member Service', async () => {
		benefitsForPlanAndProviderSelection = mockdata.benefitsForPlanAndProviderSelection;
	    axios.post.mockResolvedValue(benefitsForPlanAndProviderSelection);
		await fetchHealthcareBenefitsService().then(res => {
			expect(benefitsForPlanAndProviderSelection.data).toEqual(res)
			benefitsForPlanAndProviderSelection = res;
		})
       
    })
});

describe('actions test', () => {
    let healthcareBenefitData = benefitsForPlanAndProviderSelection;
	// Actions for fetch configPublis JSon
	it('should create an action to store meneber data', () => {
		const expectedAction = {
			type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD,
	        payload: { ...healthcareBenefitData }
		};
		expect(actions.fetchHealthCareBenefits()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch test fail member data', () => {
        //const planProviderData = providerProviderDashboardLabelData;
        const error = 'Error occured';		
		const expectedAction = {
			type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD_FAIL,
	        payload: { error }
		};
		expect(actions.fetchHealthCareBenefitsFailure(error)).toMatchObject(expectedAction);
    }, 60000); 
});
describe('actions test', () => {
    let selectedData = mockdata.selectedMember.benefitsForPlanAndProviderSelection;
	// Actions for fetch configPublis JSon
	it('should create an action to store selected members', () => {
		const expectedAction = {
			type: types.STORE_SELECTED_HEALTHCARE_BENEFITS_MEMBER,
	        payload: [ ...selectedData ]
		};
		expect(actions.storeSelectedMember(selectedData)).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to to store all selected members', () => {
        let allSelectedData = mockdata.selectedMember.benefitsForPlanAndProviderSelection;
        const error = 'Error occured';		
		const expectedAction = {
			type: types.STORE_ALL_SELECTED_BENEFITS_MEMBER,
		    payload: [...allSelectedData]
		};
		expect(actions.storeAllSelectedMember(allSelectedData)).toMatchObject(expectedAction);
    }, 60000); 
});

describe('actions test', () => {
    let selectedData = mockdata.selectedMember.benefitsForPlanAndProviderSelection;
	// Actions for fetch configPublis JSon
	it('should create an action to reset all members', () => {
		const expectedAction = {
			type: types.RESET_ALL_SELECTED_BENEFITS_MEMBER
		};
		expect(actions.resetAllSelectedMember()).toEqual(expectedAction);
	}, 60000);
	
	it('Store current tab ids', () => {
        let currentTabIds = [0,0,0];
        	
		const expectedAction = {
			type: types.STORE_CURRENT_TAB_IDS,
		payload: [...currentTabIds]
		};
		expect(actions.storeCurrentTabIds(currentTabIds)).toMatchObject(expectedAction);
    }, 60000); 
    it('reset tab ids', () => {
        let allSelectedData = mockdata.selectedMember.benefitsForPlanAndProviderSelection;
        		
		const expectedAction = {
			type: types.RESET_ALL_CURRENT_TAB_IDS
		};
		expect(actions.resetCurrentTabIds()).toMatchObject(expectedAction);
    }, 60000);
});

describe('fetching the labes', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const providerProviderDashboardLabelData  = providerProviderDashboardLabelData;
	test('creates FETCH_PLAN_PROVIDER_DASHBOARD_JSON_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson`;
		
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN },
			{
				type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_SUCCESS, payload: {
					providerProviderDashboardLabelData
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPlanProviderDashboardData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); 

describe('fetching member data', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const providerProviderDashboardLabelData  = providerProviderDashboardLabelData;
	test('creates FETCH_HEALTHCARE_BENEFITS_DASHBOARD when fetching data has been done', () => {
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
				type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD, payload: {
					providerProviderDashboardLabelData
				}
            },
            {type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD_FAIL,
                payload: { error }}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchHealthcareBenefitsData()).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

}); 

// test for plan and provider reducer
describe('Reducers checking for plan and provider',() => {
	it('should return the initial state', () => {
		expect(planProviderReducer(reducerObject, {})).toEqual(initialState.planProviderReducer);
	},60000);
	it('should handle FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN', () => {
		expect(
			planProviderReducer({}, {
				type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN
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
			planProviderReducer({}, {
				type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				error: null,
				planProviderDashboardJsonData: 'my test'
			}
		);
	},60000);
it('should handle FETCH_HEALTHCARE_BENEFITS_DASHBOARD', () => {
		expect(
			planProviderReducer({}, {
				type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD,
				
					payload: 'my test'
				
			})
		).toMatchObject(
			{
				loading: false,
				error: null,
				helthcareBenefitsData:'my test'
			}
		);
	},60000);
		
	it('should handle STORE_ALL_SELECTED_BENEFITS_MEMBER', () => {
		expect(
			planProviderReducer({}, {
				type: types.STORE_ALL_SELECTED_BENEFITS_MEMBER,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				error: null,
				benefitsForPlanAndProviderSelection: "my test"
			}
		);
	},60000);
	it('should handle RESET_ALL_SELECTED_BENEFITS_MEMBER', () => {
		expect(
			planProviderReducer({}, {
				type: types.RESET_ALL_SELECTED_BENEFITS_MEMBER,
				payload: []
			})
		).toMatchObject(
			{
				
				benefitsForPlanAndProviderSelection: []
			}
		);
	},60000);
	it('should handle STORE_CURRENT_TAB_IDS', () => {
		expect(
			planProviderReducer({}, {
				type: types.STORE_CURRENT_TAB_IDS,
				payload:  'My test'
				
			})
		).toMatchObject(
			{
				loading: false,
				error: null,
				storeCurrentTabIds: "My test"
			}
		);
	},60000);
	it('should handle RESET_ALL_CURRENT_TAB_IDS', () => {
		expect(
			planProviderReducer({}, {
				type: types.RESET_ALL_CURRENT_TAB_IDS,
				payload:[]
				
			})
		).toMatchObject(
			{
				storeCurrentTabIds: []
			}
		);
	},60000);
});

  /* describe('function test', () => {
	let healthcareBenefitData = benefitsForPlanAndProviderSelection;
	
	// Actions for fetch configPublis JSon
	it('should excute changeDateFormat function', () => {
		
		const wrapper = shallow(<Provider store={store}>
			<PlanProviderTableComponent
			result={[]}
			setResult={()=>{}}
			planProviderData={providerProviderDashboardLabelData}
			tableHeaderData={providerProviderDashboardLabelData.content.benefitDetail.table.headers}
			benefitHeading={providerProviderDashboardLabelData.content.benefitDetail.config.headerText}
			isSelectableColumnRow={false}
			planStatus={providerProviderDashboardLabelData.planStatus}
			getSelectedMemberList={()=>{}}
			selectedHealthCareBenefits={mockdata.benefitsForPlanAndProviderSelection.data}
			enablePlanProviderChangebtn={false}
			  />

		 </Provider>);
		console.log("wrapper",wrapper)
		const instance = wrapper.instance();
		//expect(wrapper.state('memberList')).toBe(0);
		expect(wrapper.changeDateFormat ('11-11-2021', 'dateOfBirth')).equals("11-11-2021");
		
	  }, 60000);
	
	
}); */ 





