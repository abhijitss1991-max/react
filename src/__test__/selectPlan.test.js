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
import { loginService } from '../actions/login/loginService';
import PlanSelectionComponent from '../components/planSelection/planSelectionComponent';
import PlansBenefits from '../components/planSelection/plansBenefits';
import PlanCard from '../components/planSelection/planCard';
import BenefitsList from '../components/planSelection/benefitsList';
import PlanSlider from '../components/planSelection/planslider';
import PlansMemeber from '../components/planSelection/plansMember';
import SelectedBenefits from '../components/planSelection/selectedBenefits';
import * as actions from '../actions/planSelection/plansAndProviderActions';
import * as types from '../actions/actionTypes';
import loginReducer from '../reducers/login/loginReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import {shallow} from 'enzyme'
import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import {planSelectionService} from '../actions/planSelection/planSelectionService';
import planSelectionReducer from '../reducers/plansSelectionReducer/plansSelectionReducer';
import planProviderReducer from '../reducers/planProviderReducer/planProviderReducer';
import selectProviderReducer from '../reducers/selectProvider/selectProviderReducer';



Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let planSelectionLabelData = {};
const reducerObject = {
	"error": null,
  	"loading": false,
  	"benefitsForPlanAndProviderSelection": [],
	"helthcareBenefitsData" : {},
	"planProviderDashboardJsonData": {},
}
const reducerObjectPlanSelectionReducer = {
		"planSelectionData": {},
		"storeBenefits": {},
		"storePlan": {},
		"storeComparePlan": {},
		"planDetailsData": {},
		"storeSliderStatus": {},
		"loading": false,
		"error": null
}
/*****Service */

jest.mock('axios');


describe('Select plan Services : ', () => {
    test('Fetch the label JSON Service', async () => {
		planSelectionLabelData = mockdata.planSelectionData;
	    axios.post.mockResolvedValue(planSelectionLabelData);
		await planSelectionService(languageId, stateId).then(res => {
			expect(planSelectionLabelData.data).toEqual(res)
			planSelectionLabelData = res;
		})
       
    })
});
/************************* */

 describe('login component testing', () => {
    test('login should render', async () => {
		const storeNew = mockStore({selectProviderReducer, planProviderReducer, 
				planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[]}, 
				benefitsForPlanAndProviderSelection:[{}]},
				selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:[]}},
				planSelectionReducer:{storePlan:{}, storeBenefits:{},planDetailsData:{}, storeSliderStatus:{storeSliderStatus: []}},
				selectProviderReducer:{selectedProviderData:{data:{}}}
				});
        
        const component = mount(
            <Router>
                <Provider store={storeNew}>
				<PlanSelectionComponent 
					planSelection= {planSelectionLabelData}
					plans = {[]} 
					handleStep={() => {}}
					lastStep="0"
					currentStep="0"
					nextStepVal="0"
					selectedData={{}}  
					handleClick = {() => {}}
					backToStep = {() => {}}
					nextStep  ={() => {}}
        />
                </Provider>
            </Router>);
}, 60000)

test('Plan benefits component render', async () => {
	//const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{}}});
	const benefitsData = mockdata.benefitsData;
		const component = mount(
				<Router>
						<Provider store={store}>
						<PlansBenefits 
							Benefits = {benefitsData.data} 
							getBenifits = {()=>{}}  storeSelectedPlans = {[]}  
						/>
										
						</Provider>
				</Router>);
}, 60000);

test('Plan PlanCard component render', async () => {
	//const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{}}});
	const storeNew = mockStore({selectProviderReducer, planProviderReducer, 
		planProviderReducer:{helthcareBenefitsData:{}, helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[{beneFitsId:10,planAndProviderSelection:"no",plan:{},provider:{}}]}, 
		benefitsForPlanAndProviderSelection:[{beneFitsId:10,planAndProviderSelection:"no",plan:{},provider:{}}]},
		selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:0}},
		planSelectionReducer:{storePlan:{}, storeBenefits:{},planDetailsData:{}, storeSliderStatus:{storeSliderStatus: []}},
		selectProviderReducer:{selectedProviderData:{data:{}}}
		});
		const mockCallBack = jest.fn();
		const planCardcomponent = mount(
				<Router>
						<Provider store={storeNew}>
						<PlanCard 
							selectedPlanId = {0} 
							setSelectedPlaId = {()=>{}} 
							plans = {{benefits:[]}}  
							labels = {""} 
							selectButtonLabel = {""} 
							key = {0} 
							getSelectedPlan = {()=>{}} 
							activeClass = {false} 
							parentCallback = {()=>{}}  
							benifitsList ={ []} 
							checkedCard = {[]} 
							compareButtonLabel = {"select"} 
							index = {0} 
							demotest = {""}
							handleChange =  {()=>{}}
							onTrigger  = {()=>{}}
						/>
										
						</Provider>
				</Router>);
				planCardcomponent.find("#selectPlan").simulate('click');
				expect(mockCallBack.mock.calls.length).toEqual(0);
}, 60000);
test('Plan PlanCard component render storeSelectedBenifitId', async () => {
	//const storeNew = mockStore({selectProviderReducer:{selectedProviderData:{}}});
	const storeNew = mockStore({selectProviderReducer, planProviderReducer, 
		planProviderReducer:{helthcareBenefitsData:{}, helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[{beneFitsId:10,planAndProviderSelection:"no",plan:{},provider:{}}]}, 
		benefitsForPlanAndProviderSelection:[{beneFitsId:10,planAndProviderSelection:"no",plan:{},provider:{}}]},
		selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:10}},
		planSelectionReducer:{storePlan:{}, storeBenefits:{},planDetailsData:{}, storeSliderStatus:{storeSliderStatus: []}},
		selectProviderReducer:{selectedProviderData:{data:{}}}
		});
		const mockCallBack = jest.fn();
		const planCardcomponent = mount(
				<Router>
						<Provider store={storeNew}>
						<PlanCard 
							selectedPlanId = {0} 
							setSelectedPlaId = {()=>{}} 
							plans = {{benefits:[]}}  
							labels = {""} 
							selectButtonLabel = {""} 
							key = {0} 
							getSelectedPlan = {()=>{}} 
							activeClass = {false} 
							parentCallback = {()=>{}}  
							benifitsList ={ []} 
							checkedCard = {[]} 
							compareButtonLabel = {"select"} 
							index = {0} 
							demotest = {""}
							handleChange =  {()=>{}}
							onTrigger  = {()=>{}}
						/>
										
						</Provider>
				</Router>);
				planCardcomponent.find("#selectPlan").simulate('click');
				expect(mockCallBack.mock.calls.length).toEqual(0);
}, 60000);

test('SelectedBenefits component render', async () => {
	const storeNew = mockStore({
		planSelectionReducer:{allPlanDetails:{planDetailsData:{plans:[]},storePlan:{}}},
	});
		const component = mount(
				<Router>
						<Provider store={storeNew}>
						<SelectedBenefits 
						 selectedBenifitProps={[
							{
							  "name": "Copay",
							  "Rating": 3.0,
							  "id": "615912"
							},
							{
							  "name": "Diabetic Care",
							  "Rating": 3.0,
							  "id": "615913"
							},
							{
							  "name": "Healthy Living & Wellness Incentives",
							  "Rating": 5.0,
							  "Description":  "Throughout the year, Horizon Healthy Journey will remind you when it is time for your health screenings or services. You may here from us through live or automated calls, or we send you reminders in the mail.",
							  "id": "615914"
							},
							{
							  "name": "Help and Transportation",
							  "Rating": 3.0,
							  "id": "615915"
							},
							{
							  "name": "Kids Health",
							  "Rating": 3.0,
							  "id": "615916"
							},    
							{
							  "name": "Pain Management",
							  "Rating": 5.0,
							  "id": "615917"
							},  
							{
							  "name": "How much I have to pay for service",
							  "Rating": 3.0,
							  "id": "615918"
							},  
							{
							  "name": "Pregnancy Care",
							  "Rating": 5.0,
							  "Description": "Healthy Pregnancy Program to support you all the way through to delivery and your baby’s first 60 days. Get routine Ob/Gyn visits, care management services, nutritional advice and breast-feeding help.",          
							  "id": "615919"
							},
							{
							  "name": "Vision Services",
							  "Rating": 5.0,
							  "Description": "Coverage for contact lenses and glasses plus other vision benefits.",
							  "id": "615920"
							},
							{
							  "name": "Renal Dialysis",
							  "Rating": 3.0,
							  "id": "615921"
							},
							{
							  "name": "Mental Health Services",
							  "Rating": 5.0,
							  "id": "615922"
							},
							{
							  "name": "Prescription", 
							  "Rating": 5.0, 
							  "Description": "Prescription drug coverage for those provided by your doctor, as well as some over-the-counter medicines.",
							  "programId": "P014",          
							  "id": "615923"
							},
							{
							  "id": "615924",
							  "name": "Nurses Help Line",
							  "Description": "Nurse Helpline to answer your medical questions and a Members Services Helpline to answer your questions about your plan, available to you 24 hours a day, seven days a week"
							},
							{
							  "name": "Special Needs Care",
							  "Rating": 5.0,
							  "id": "615925",
							  "Description": "Care Managers available to Members with Special Needs to help enhance the quality of our members’ care. Nothing is more important to us than your family’s good health. We are here for you when you need us the most."
							},
							{
							  "id": "615926",
							  "name": "Other",
							  "Description": "Keeping You and Your Family Healthy: The only NJ FamilyCare plan from Horizon Blue Cross Blue Shield of New Jersey. We are your hometown health plan. Get the benefits your family is looking for with Horizon NJ Health. Managed Long Term Services & Supports (MLTSS) program for people who need health and long-term care services like home and personal care to stay in their homes."
							}    
						  
						]
						  }/>										
						</Provider>
				</Router>);
}, 60000);
});


test('benefits list', async () => {
			const component = mount(
				<Router>
						<Provider store={store}>
							<BenefitsList 
								benifitProps = {planSelectionLabelData.Benefits} 
								getBenifits = {0} 
								storeSelectedPlans={0}
								handleChange  = {() => {}}
							/>							
						</Provider>
				</Router>);
}, 60000);
test('state data should not be null', async () => {
	let plans = {"plans": mockdata.planDetailsData.data};
	expect(plans).not.toBeNull();
}, 60000);

test('Plan Slider', async () => {
	const storeNew = mockStore({		
		planSelectionReducer: {storePlan:{}, planDetailsData:{planDetailsData: mockdata.planDetailsData.data}},
		selectProviderReducer:{selectedProviderData:{data: {PlanDetails: mockdata.planDetailsData.data.plans} }},
		planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[]}, 
		benefitsForPlanAndProviderSelection:[{}]},
		selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:[]}}
	});
	
	let selectedData = mockdata.selectedMember.benefitsForPlanAndProviderSelection;
	const mockCallBack = jest.fn();
	const component = mount(
			<Router>
					<Provider store={storeNew}>
					<PlanSlider 
					selectedData={selectedData} 
					carouselLabel = {mockdata.planSelectionData.carouselCard} 
					compareButtonLabel = {mockdata.planSelectionData.data.content.compareButton } 
					selectButtonLabel = {mockdata.planSelectionData.data.content.select } 
					benifits = {planSelectionLabelData.Benefits} 
					plans= {mockdata.planDetailsData.data} 
					allPlanDetails = {mockdata.planDetailsData.data.plans}
					providerPlan = { mockdata.providerPlan.data.plans}
					rightClick = {() => {}}
					leftClick = {() => {}}
					getSelectedPlan = {() => {}}					
					/>						
					</Provider>
	</Router>
	
	); 
	component.find("#comparison").simulate('click');
	expect(mockCallBack.mock.calls.length).toEqual(0);
	expect(component).toMatchSnapshot();
}, 60000); 
test('Plan Slider empty', async () => {
	const storeNew = mockStore({		
		planSelectionReducer: {storePlan:{}, planDetailsData:{planDetailsData:{plans:[]}}},
		selectProviderReducer:{selectedProviderData:{data: {PlanDetails: mockdata.planDetailsData.data.plans} }}
	});
	let selectedData = mockdata.selectedMember.benefitsForPlanAndProviderSelection;
	const component = mount(
			<Router>
					<Provider store={storeNew}>
					<PlanSlider 
					selectedData={selectedData} 
					carouselLabel = {mockdata.planSelectionData.carouselCard} 
					compareButtonLabel = {mockdata.planSelectionData.data.content.compareButton } 
					selectButtonLabel = {mockdata.planSelectionData.data.content.select } 
					benifits = {planSelectionLabelData.Benefits} 
					plans= {mockdata.planDetailsData.data} 
					providerPlan = {[]}
					rightClick = {() => {}}
					leftClick = {() => {}}
					comparison = {() => {}}
					/>						
					</Provider>
	</Router>); 
}, 60000); 

/* test('Plan Slider empty', async () => {
	
	let selectedData = mockdata.selectedMember.benefitsForPlanAndProviderSelection;
	const PlanSliderObject = new PlanSlider({
			
					
					selectedData:selectedData, 
					carouselLabel :mockdata.planSelectionData.carouselCard, 
					compareButtonLabel :mockdata.planSelectionData.data.content.compareButton , 
					selectButtonLabel :mockdata.planSelectionData.data.content.select , 
					benifits :planSelectionLabelData.Benefits, 
					plans:mockdata.planDetailsData.data, 
					providerPlan :[],
					rightClick :() => {},
					leftClick :() => {},
					comparison :() => {},
											
	}); 
	console.log("PlanSliderObject---", PlanSliderObject);
}, 60000);  */


test('Plan Memeber', async () => {
	const storeNew =  mockStore({selectProviderReducer, planProviderReducer, 
		planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[mockdata.benefitsForProviderSelection]}, 
		benefitsForPlanAndProviderSelection:[{}]},
		selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:[]}},
		planSelectionReducer:{storePlan:{}, storeBenefits:{},planDetailsData:{}, storeSliderStatus:{storeSliderStatus: []}},
		selectProviderReducer:{selectedProviderData:{data:{}}}
		});
	const component = mount(
			<Router>
					<Provider store = {storeNew} >
					<PlansMemeber 
					checkSelecedMemeberData={true} 
					compName='Plan' 
					changeCheckboxState = {() => {}}
					selectPlan = {mockdata.planSelectionData.data.content.SelectProviderFor.name}
					/>				
					
					</Provider>
	</Router>); 
}, 60000); 

describe('Reducers checking for planProviderReducer',() => {
	/*it('should return the initial state', () => {
		expect(planProviderReducer(reducerObject, {})).toEqual(initialState.planProviderReducer);
	},60000);*/
	it('should return the undefined initial state', () => {
		expect(planProviderReducer(undefined, {})).toEqual(initialState.planProviderReducer);
	}, 60000);
	it('should handle FETCH_SELECT_PROVIDER_DATA_BEGIN', () => {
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
				planProviderDashboardJsonData: 'my test'
			}
		);
	},60000);
	//Reducers checking for  FETCH_HEALTHCARE_BENEFITS_DASHBOARD
	it('should handle FETCH_HEALTHCARE_BENEFITS_DASHBOARD', () => {
		expect(
			planProviderReducer({}, {
				type: types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD,
				payload: 'my test'
			})
		).toMatchObject(
			{
				helthcareBenefitsData: 'my test'
			}
		);
	},60000);
	//Reducers checking for STORE_ALL_SELECTED_BENEFITS_MEMBER
	it('should handle STORE_ALL_SELECTED_BENEFITS_MEMBER', () => {
		expect(
			planProviderReducer({}, {
				type: types.STORE_ALL_SELECTED_BENEFITS_MEMBER,
				payload: 'my test'
			})
		).toMatchObject(
			{
				benefitsForPlanAndProviderSelection: 'my test'
			}
		);
	},60000);
	//Reducers checking for  RESET_ALL_SELECTED_BENEFITS_MEMBER
	it('should handle RESET_ALL_SELECTED_BENEFITS_MEMBER', () => {
		expect(
			planProviderReducer({}, {
				type: types.RESET_ALL_SELECTED_BENEFITS_MEMBER
			})
		).toMatchObject(
			{
				benefitsForPlanAndProviderSelection: []
			}
		);
	},60000);
	//Reducers checking for STORE_CURRENT_TAB_IDS
	it('should handle STORE_CURRENT_TAB_IDS', () => {
		expect(
			planProviderReducer({}, {
				type: types.STORE_CURRENT_TAB_IDS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				storeCurrentTabIds: 'my test'
			}
		);
	},60000);
	it('should handle RESET_ALL_CURRENT_TAB_IDS', () => {
		expect(
			planProviderReducer({}, {
				type: types.RESET_ALL_CURRENT_TAB_IDS
			})
		).toMatchObject(
			{
				storeCurrentTabIds: []
			}
		);
	},60000);
	it('should handle SET_PLAN_PROVIDER_DASHBOARD_BANNER_TEXT_DATA', () => {
		const initialState = {
			planProviderDashboardJsonData: {
				planProviderDashboardJsonData: {
					content: {
						banner: {
							content: {
								headline: {
									text: 'testHeadline'
								},
								paragraph: {
									text: 'testText'
								}
							}
						}
					}
				}
			}
		};
		expect(
			planProviderReducer({ ...initialState }, {
				type: types.SET_PLAN_PROVIDER_DASHBOARD_BANNER_TEXT_DATA,
				payload: {
					headline: 'testHeadline',
					text: 'testText'
				}
			})
		).toMatchObject(
			{
				...initialState
			}
		);
	},60000);
	
});

/* Reducers checking for planSelectionReducer*/
describe('Reducers checking for planSelectionReducer',() => {
	it('should return the initial state', () => {
		expect(planSelectionReducer(reducerObjectPlanSelectionReducer, {})).toEqual(initialState.planSelectionReducer);
	},60000);

	it('should handle FETCH_PLANS_SELECTION_DATA_BEGIN', () => {
		expect(
			planSelectionReducer({}, {
				type: types.FETCH_PLANS_SELECTION_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_PLANS_SELECTION_DATA_SUCCESS', () => {
		expect(
			planSelectionReducer({}, {
				type: types.FETCH_PLANS_SELECTION_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				planSelectionData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_PLANS_SELECTION_DATA_FAILURE', () => {
		expect(
			planSelectionReducer({}, {
				type: types.FETCH_PLANS_SELECTION_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				planSelectionData: {},
				error: 'my test error'
			}
		);
	},60000);
	/**/
	it('should handle STORE_SELECTED_BENEFITS', () => {
		expect(
			planSelectionReducer({}, {
				type: types.STORE_SELECTED_BENEFITS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				storeBenefits: 'my test'
			}
		);
	},60000);
	it('should handle STORE_SELECTED_PLAN', () => {
		expect(
			planSelectionReducer({}, {
				type: types.STORE_SELECTED_PLAN,
				payload: 'my test'
			})
		).toMatchObject(
			{
				storePlan: 'my test'
			}
		);
	},60000);
	it('should handle STORE_SELECTED_PLAN_COMPARE', () => {
		expect(
			planSelectionReducer({}, {
				type: types.STORE_SELECTED_PLAN_COMPARE,
				payload: 'my test'
			})
		).toMatchObject(
			{
				storeComparePlan: 'my test'
			}
		);
	},60000);
	it('should handle RESET_PLAN_DATA', () => {
		expect(
			planSelectionReducer({}, {
				type: types.RESET_PLAN_DATA
			})
		).toMatchObject(
			{
				storeBenefits: {},
				storePlan: {}
			}
		);
	},60000);
	/** */
	it('should handle FETCH_PLANS_DETAILS_DATA_BEGIN', () => {
		expect(
			planSelectionReducer({}, {
				type: types.FETCH_PLANS_DETAILS_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_PLANS_DETAILS_DATA_SUCCESS', () => {
		expect(
			planSelectionReducer({}, {
				type: types.FETCH_PLANS_DETAILS_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				planDetailsData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_PLANS_DETAILS_DATA_FAILURE', () => {
		expect(
			planSelectionReducer({}, {
				type: types.FETCH_PLANS_DETAILS_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				planDetailsData: {},
				error: 'my test error'
			}
		);
	},60000);
	it('should handle RESET_PLAN_DETAILS', () => {
		expect(
			planSelectionReducer({}, {
				type: types.RESET_PLAN_DETAILS				
			})
		).toMatchObject(
			{
				planDetailsData: {}
			}
		);
	},60000);
	it('should handle STORE_SELECTED_BENEFITS_ID', () => {
		expect(
			planSelectionReducer({}, {
				type: types.STORE_SELECTED_BENEFITS_ID,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				storeBenefitID: 'my test'
			}
		);
	},60000);
	it('should handle STORE_SLIDER', () => {
		expect(
			planSelectionReducer({}, {
				type: types.STORE_SLIDER,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				storeSliderStatus: 'my test'
			}
		);
	},60000);
});



describe('actions test', () => {
	// Actions for fetch configPublis JSon
	it('should create an action to fetch login data begin', () => {
		const expectedAction = {
			type: types.FETCH_PLANS_SELECTION_DATA_BEGIN
		};
		expect(actions.fetchSelectionDataBegin()).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch login data success', () => {
		const planSelectionData = planSelectionLabelData;		
		const expectedAction = {
			type: types.FETCH_PLANS_SELECTION_DATA_SUCCESS,
			payload: {planSelectionData}
		};
		expect(actions.fetchPlanSelectionDataSuccess(planSelectionData)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch login data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.FETCH_PLANS_SELECTION_DATA_FAILURE,
				payload: { error }
		};
		expect(actions.fetchPlanSelectionDataFailure(error)).toMatchObject(expectedAction);
    }, 60000);
});

describe('actions test', () => {
	// Actions for fetch configPublis JSon
	let storeBenefits = [{}];
	let storeBenefitID = [{}];
	let storePlan = [{}];
	let storeComparePlan = [{}];
	let storeSliderStatus = [{}];
	//let storePlan = [{}];
	it('should create an action to fetch login data begin', () => {
		const expectedAction = {
			type: types.STORE_SELECTED_BENEFITS,
			payload: { storeBenefits }
		};
		expect(actions.storeSelectedBenefits(storeBenefits)).toEqual(expectedAction);
	}, 60000);
	
	it('should create an action to fetch login data success', () => {
		const planSelectionData = planSelectionLabelData;		
		const expectedAction = {
			type: types.STORE_SELECTED_BENEFITS_ID,
	payload: { storeBenefitID }
		};
		expect(actions.storeSelectedBenefitsID(storeBenefitID)).toMatchObject(expectedAction);
	}, 60000); 
	
	it('should create an action to fetch login data error', () => {
		const error = 'Error occured';
		const expectedAction = {
			type: types.STORE_SELECTED_PLAN,
			payload: { storePlan }
		};
		expect(actions.storeSelectedPlan(storePlan)).toMatchObject(expectedAction);
	}, 60000);

	it('should create an action to fetch login data begin', () => {
		const expectedAction = {
			type: types.STORE_SELECTED_PLAN_COMPARE,
			payload: { storeComparePlan }
		};
		expect(actions.storeSelectedPlanCompare(storeComparePlan)).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch login data begin', () => {
		const expectedAction = {
			type: types.STORE_SLIDER,
			payload: { storeSliderStatus }
		};
		expect(actions.storeSlider(storeSliderStatus)).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch login data begin', () => {
		const expectedAction = {
			type: types.RESET_PLAN_DATA,
		};
		expect(actions.resetPlanData(storeBenefits)).toEqual(expectedAction);
	}, 60000);
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const planSelectionData = planSelectionLabelData;
	test('creates  when fetching data has been done', () => {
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
			{ type: types.FETCH_PLANS_SELECTION_DATA_BEGIN },
			{
				type: types.FETCH_PLANS_SELECTION_DATA_SUCCESS, payload: {
					planSelectionData
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.getPlanSelectionData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	
	}, 60000); 

}); 



