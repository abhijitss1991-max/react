import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import Dashboard from '../components/dashboard/dashboard';
import DashboardHomeContent from '../components/dashboardHomeContent/dashboardHomeContent';
import DashboardInboxDocumentsContent from '../components/dashboardInboxDocumentsContent/dashboardInboxDocumentsContent';
import { userDashboardService } from '../actions/userDashboard/userDashboardService';
import { applicationListService, fetchPremiumDetailsService } from '../actions/userDashboard/userDashboardService';
import { loginValidate } from '../actions/login/loginService';

import * as actions from '../actions/userDashboard/userDashboardActions';
import * as types from '../actions/actionTypes';
import userDashboardReducer from '../reducers/userDashboard/userDashboardReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';

import expect from 'expect';
import htmlToReact from 'html-to-react';
import Storage from '../utils/storage';
import axios from "axios";
jest.mock("axios");
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let dashboardData = {};
let applicationListData = {};
//let loginData = {};

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const data = require("./__mocks__/userDashboardMock.json");

//dashboard component render testing
describe('dashboard component testing', () => {
	test('dashboardData should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		dashboardData = await userDashboardService(languageId, stateId);
		//dashboardData = data;
		expect(dashboardData.statusCode).toBe(200);
	}, 60000);

	test('loginData should not be null', async () => {
		// loginData = await loginValidate({userId:'rahul2911',password:'Password@1234'});
		// expect(loginData.statusCode).toBe(200);

		// if(loginData.statusCode===200){
		// 	console.log(loginData);

		// 	Storage.setItem('token', loginData.data.authToken);
		// 	Storage.setItem('consumerAccountId', loginData.data.consumerAccountId);

		//applicationListService calling
		applicationListData = await applicationListService();
	}, 60000);
	test('fetchPremiumDetailsService should not be null', async () => {
		// loginData = await loginValidate({userId:'rahul2911',password:'Password@1234'});
		// expect(loginData.statusCode).toBe(200);

		// if(loginData.statusCode===200){
		// 	console.log(loginData);

		// 	Storage.setItem('token', loginData.data.authToken);
		// 	Storage.setItem('consumerAccountId', loginData.data.consumerAccountId);

		//applicationListService calling
		fetchPremiumDetailsService = await fetchPremiumDetailsService();
	}, 60000);

	test('dashboardData should have config and content section', () => {
		expect(dashboardData.data.config).not.toBeNull();
		expect(dashboardData.data.config).toBeDefined();
		expect(dashboardData.data.content).not.toBeNull();
		expect(dashboardData.data.content).toBeDefined();
	}, 60000);

	test('dashboardData content section should not be null', () => {
		expect(dashboardData.data.content.dashboard).not.toBeNull();
		expect(dashboardData.data.content.dashboard).toBeDefined();

		expect(dashboardData.data.content.dashboard.content).not.toBeNull();
		expect(dashboardData.data.content.dashboard.content).toBeDefined();

		expect(dashboardData.data.content.dashboard.content.pages).not.toBeNull();
		expect(dashboardData.data.content.dashboard.content.pages).toBeDefined();

		expect(dashboardData.data.content.dashboard.content.pages.inboxDocuments).not.toBeNull();
		expect(dashboardData.data.content.dashboard.content.pages.inboxDocuments).toBeDefined();

		expect(dashboardData.data.content.dashboard.content.pages.home).not.toBeNull();
		expect(dashboardData.data.content.dashboard.content.pages.home).toBeDefined();
	}, 60000);

	//DashboardHomeContent snapshot testing
	it('dashboard Component should have all the required props with DashboardHomeContent', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const stateMock = {
			tabId: 'home',
			selectedMenu: 'home',
			selectedSubMenu: '',
			hasAuthorizedRepresentative: false,
			authRepData: [],
			authRepDataName: '',
			hasSubmittedApplication: false
		};
		const component = mount(
			<Router>
				<Dashboard
					tabId={stateMock.tabId}
					selectedMenu={stateMock.selectedMenu}
					selectedSubMenu={stateMock.selectedSubMenu}
					onSetMenuTabId={() => { }}
					onSetSubMenuTabId={() => { }}
					{...dashboardData.data
						.content.dashboard}
					onShowVideo={() => { }}
					onHideVideo={() => { }}
					showVideo={false}>
					<DashboardHomeContent {...dashboardData.data
						.content.dashboard.content.pages.home}
						applicationList={[]}
						htmlToReactParser={htmlToReactParser}
						programList={[]}
						navigateToWelcomeIntroduction={() => { }}
						onCheckedChanged={() => { }}
						onContinueButtonClick={() => { }}
						showProgramSelectedModal={false}
						onToggleModal={() => { }}
						disabledApplication={false}
						hasSubmittedApplication={false}
						onViewMoreButtonClick={() => { }}
						hasAuthorizedRepresentative={false}
						authRepData={[]}
						authRepDataName={''} />
				</Dashboard>
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);
	//{applicationListData.data.applicationInfo}

	it('dashboard Component should have all the required props with DashboardInboxDocumentsContent component', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const stateMock = {
			tabId: 'home',
			selectedMenu: 'home',
			selectedSubMenu: ''
		};
		const component = mount(
			<Router>
				<Dashboard
					tabId={stateMock.tabId}
					selectedMenu={stateMock.selectedMenu}
					selectedSubMenu={stateMock.selectedSubMenu}
					onSetMenuTabId={() => { }}
					onSetSubMenuTabId={() => { }}
					{...dashboardData.data
						.content.dashboard}
					onShowVideo={() => { }}
					onHideVideo={() => { }}
					showVideo={false}>
					<DashboardInboxDocumentsContent
						{...dashboardData.data.content.dashboard
							.content.pages.inboxDocuments}
						htmlToReactParser={htmlToReactParser} />
				</Dashboard>
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);

	test('dashboard Component should render correctly with DashboardHomeContent ', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const stateMock = {
			tabId: 'home',
			selectedMenu: 'home',
			selectedSubMenu: '',
			hasAuthorizedRepresentative: false,
			authRepData: [],
			authRepDataName: '',
			hasSubmittedApplication: false
		};
		render(
			<Router>
				<Dashboard
					tabId={stateMock.tabId}
					selectedMenu={stateMock.selectedMenu}
					selectedSubMenu={stateMock.selectedSubMenu}
					onSetMenuTabId={() => { }}
					onSetSubMenuTabId={() => { }}
					{...dashboardData.data
						.content.dashboard}
					onShowVideo={() => { }}
					onHideVideo={() => { }}
					showVideo={false}>
					<DashboardHomeContent {...dashboardData.data
						.content.dashboard.content.pages.home}
						hasAuthorizedRepresentative={true}
						applicationList={[]}
						htmlToReactParser={htmlToReactParser}
						programList={[]}
						navigateToWelcomeIntroduction={() => { }}
						onCheckedChanged={() => { }}
						onContinueButtonClick={() => { }}
						showProgramSelectedModal={false}
						onToggleModal={() => { }}
						disabledApplication={false}
						hasSubmittedApplication={false}
						onViewMoreButtonClick={() => { }}
						hasAuthorizedRepresentative={false}
						authRepData={[]}
						authRepDataName={''} />
				</Dashboard>
			</Router>
		);
	}, 60000);

	test('dashboard Component should render correctly with DashboardInboxDocumentsContent ', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const stateMock = {
			tabId: 'home',
			selectedMenu: 'home',
			selectedSubMenu: ''
		};
		render(
			<Router>
				<Dashboard
					tabId={stateMock.tabId}
					selectedMenu={stateMock.selectedMenu}
					selectedSubMenu={stateMock.selectedSubMenu}
					onSetMenuTabId={() => { }}
					onSetSubMenuTabId={() => { }}
					{...dashboardData.data
						.content.dashboard}
					onShowVideo={() => { }}
					onHideVideo={() => { }}
					showVideo={false}>
					<DashboardInboxDocumentsContent
						{...dashboardData.data.content.dashboard
							.content.pages.inboxDocuments}
						htmlToReactParser={htmlToReactParser} />
				</Dashboard>
			</Router>
		);
	}, 60000);

	test('create Instance of dashboard with DashboardInboxDocumentsContent', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const stateMock = {
			tabId: 'home',
			selectedMenu: 'home',
			selectedSubMenu: ''
		};

		const dashboardInboxDocumentsContentInstance = new DashboardInboxDocumentsContent({
			...dashboardData.data.content.dashboard
				.content.pages.inboxDocuments,
			htmlToReactParser: htmlToReactParser
		});

		const dashboardInstance = new Dashboard({
			tabId: stateMock.tabId,
			selectedMenu: stateMock.selectedMenu,
			selectedSubMenu: stateMock.selectedSubMenu,
			onSetMenuTabId: () => { },
			onSetSubMenuTabId: () => { },
			...dashboardData.data
				.content.dashboard,
			onShowVideo: () => { },
			onHideVideo: () => { },
			showVideo: false,
			children: dashboardInboxDocumentsContentInstance
		});
		expect(dashboardInstance.props.children[1].props).not.toBeNull();

		expect(dashboardInstance.props.children[1].props.menu)
			.toBeInstanceOf(Array);

		expect(dashboardInstance.props.children[1].props.tabId)
			.toBe('home');

		expect(dashboardInstance.props.children[1].props.selectedMenu)
			.toBe('home');

		expect(dashboardInstance.props.children[1].props.selectedSubMenu)
			.toBe('');

		expect(dashboardInstance.props.children[1].props.onSetMenuTabId)
			.toBeInstanceOf(Function);

		expect(dashboardInstance.props.children[1].props.onSetSubMenuTabId)
			.toBeInstanceOf(Function);

		expect(dashboardInstance.props.children[1].props.children)
			.toBeInstanceOf(Object);

	}, 60000);

	test('create Instance of dashboard with DashboardHomeContent component ', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const stateMock = {
			tabId: 'home',
			selectedMenu: 'home',
			selectedSubMenu: '',
			hasAuthorizedRepresentative: false,
			authRepData: [],
			authRepDataName: '',
			hasSubmittedApplication: false
		};

		const DashboardHomeContentInstance = new DashboardHomeContent({
			...dashboardData.data.content.dashboard
				.content.pages.home,
			hasAuthorizedRepresentative: true,
			applicationList: [],
			htmlToReactParser: htmlToReactParser,
			programList: [],
			navigateToWelcomeIntroduction: () => { },
			onCheckedChanged: () => { },
			onContinueButtonClick: () => { },
			showProgramSelectedModal: false,
			onToggleModal: () => { },
			disabledApplication: false,
			hasSubmittedApplication: false,
			onViewMoreButtonClick: () => { },
			hasAuthorizedRepresentative: false,
			authRepData: [],
			authRepDataName: '',
		});

		const dashboardInstance = new Dashboard({
			tabId: stateMock.tabId,
			selectedMenu: stateMock.selectedMenu,
			selectedSubMenu: stateMock.selectedSubMenu,
			onSetMenuTabId: () => { },
			onSetSubMenuTabId: () => { },
			...dashboardData.data
				.content.dashboard,
			onShowVideo: () => { },
			onHideVideo: () => { },
			showVideo: false,
			children: DashboardHomeContentInstance
		});

		expect(dashboardInstance.props.children[1].props).not.toBeNull();

		expect(dashboardInstance.props.children[1].props.menu)
			.toBeInstanceOf(Array);

		expect(dashboardInstance.props.children[1].props.tabId)
			.toBe('home');

		expect(dashboardInstance.props.children[1].props.selectedMenu)
			.toBe('home');

		expect(dashboardInstance.props.children[1].props.selectedSubMenu)
			.toBe('');

		expect(dashboardInstance.props.children[1].props.onSetMenuTabId)
			.toBeInstanceOf(Function);

		expect(dashboardInstance.props.children[1].props.onSetSubMenuTabId)
			.toBeInstanceOf(Function);

		expect(dashboardInstance.props.children[1].props.children)
			.toBeInstanceOf(Object);

	}, 60000);

});

////Actions test for  DashboardPage
describe('Actions test for DashboardPage', () => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_USER_DASHBOARD_DATA_BEGIN
		};
		expect(actions.fetchUserDashboardDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_USER_DASHBOARD_DATA_SUCCESS,
			payload: {
				userDashboardData: 'test'
			}
		};
		expect(actions.fetchUserDashboardDataSuccess('test')).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_USER_DASHBOARD_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchUserDashboardDataFailure(err)).toMatchObject(expectedAction);
	},60000);
	// Actions for fetch fetch_dashboard_aplication_list_data JSon
	it('should create an action to fetch_dashboard_aplication_list_data success', () => {
		const expectedAction = {
			type: types.FETCH_DASHBOARD_APPLICATION_LIST_DATA,
			payload: {
				data: dashboardData
			}
		};
		expect(actions.fetchDashboardApplicationListData(dashboardData)).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data success TOGGLE_DASHBOARD_HEADER_LINK_DATA', () => {
		const expectedAction = {
			type: types.TOGGLE_DASHBOARD_HEADER_LINK_DATA,
			payload: {
				data: 'test'
			}
		};
		expect(actions.toggleDashboardHeaderLinkData('test')).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data success FETCH_DASHBOARD_APPLICATION_LIST_DATA', () => {
		const expectedAction = {
			type: types.FETCH_DASHBOARD_APPLICATION_LIST_DATA,
			payload: {
				data: 'test'
			}
		};
		expect(actions.fetchDashboardApplicationListData('test')).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data success RESET_USER_APPLICATION_LIST', () => {
		const expectedAction = {
			type: types.RESET_USER_APPLICATION_LIST,
			payload: {}
		};
		expect(actions.resetUserApplicationList()).toMatchObject(expectedAction);
	},60000);
	it('should create an action to fetch config data success SET_USER_APPLICATION_TRACKING_ID', () => {
		const expectedAction = {
			type: types.SET_USER_APPLICATION_TRACKING_ID,
			payload: {}
		};
		expect(actions.setUserApplicationTrackingId()).toMatchObject(expectedAction);
	},60000);
	/* it('should create an action GET_NOTIFICATION_LIST success', () => {
		
		const expectedAction = [{
			type: types.GET_NOTIFICATION_LIST, payload: null
			
		}];
		

		const store = mockStore({});

		return store.dispatch(actions.clearNotificationLogout()).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
		
	}, 60000); */
});

//service call for DashboardPage
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	test('creates fetch_user_dashboard_data_success when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=UserDashboard';

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_USER_DASHBOARD_DATA_BEGIN },
			{
				type: types.FETCH_USER_DASHBOARD_DATA_SUCCESS, payload: {
					data: {
						userId: 'rahul2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchUserDashboardData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test('creates fetch Premium Details success when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/fetchPremiumDetails`;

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
				type: types.GET_PAYMENT_TILE, payload: {
					data: {
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPremiumDetails()).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test('creates fetch Premium Details failure when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/dashboard/fetchPremiumDetails`;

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
				type: types.GET_PAYMENT_TILE, payload: null
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPremiumDetails()).catch(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);
});

//Reducers Checking for DashboardPage
describe('Reducers checking for DashboardPage', () => {
	it('should return the initial state', () => {
		expect(userDashboardReducer(undefined, {})).toEqual(initialState.userDashboardReducer);
	}, 60000);

	it('should handle FETCH_USER_DASHBOARD_DATA_BEGIN', () => {
		expect(
			userDashboardReducer({}, {
				type: types.FETCH_USER_DASHBOARD_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	}, 60000);
	it('should handle FETCH_USER_DASHBOARD_DATA_SUCCESS', () => {
		expect(
			userDashboardReducer({}, {
				type: types.FETCH_USER_DASHBOARD_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				userDashboardData: 'my test'
			}
		);
	}, 60000);
	it('should handle FETCH_USER_DASHBOARD_DATA_FAILURE', () => {
		expect(
			userDashboardReducer({}, {
				type: types.FETCH_USER_DASHBOARD_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				userDashboardData: {},
				error: 'my test error'
			}
		);
	}, 60000);

	it('should handle SET_DASHBOARD_BANNER_TEXT_DATA', () => {
		const initialState = {
			userDashboardData: {
				userDashboardData: {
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
			userDashboardReducer({ ...initialState }, {
				type: types.SET_DASHBOARD_BANNER_TEXT_DATA,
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
	}, 60000);

	it('should handle FETCH_DASHBOARD_APPLICATION_LIST_DATA', () => {
		expect(
			userDashboardReducer({}, {
				type: types.FETCH_DASHBOARD_APPLICATION_LIST_DATA,
				payload: {
					data: dashboardData
				}
			})
		).toMatchObject(
			{
				applicationList: dashboardData
			}
		);
	}, 60000);

});
