import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { viewAnnouncementService } from '../actions/viewAnnouncement/viewAnnouncementService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow, mount } from 'enzyme';
import Enzyme from 'enzyme';
import ViewAnnouncement from '../components/viewAnnouncements/viewAnnouncements';
import * as actions from '../actions/viewAnnouncement/viewAnnouncementActions';
import * as types from '../actions/actionTypes';
import viewAnnouncementReducer from '../reducers/viewAnnouncement/viewAnnouncementReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';


const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let viewAnnouncementData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = require("./__mocks__/viewAnnouncementsMock.json");

//viewAnnouncement component render testing
describe('ViewAnnouncement component testing', () => {
	test('ViewAnnouncement should not be null', async () => {
		// viewAnnouncementData = await viewAnnouncementService(languageId, stateId);
		viewAnnouncementData = data;
		expect(viewAnnouncementData.statusCode).toBe(200);
	}, 60000);

	test('viewAnnouncementData should have config and content section', () => {
		expect(viewAnnouncementData.data.config).not.toBeNull();
		expect(viewAnnouncementData.data.config).toBeDefined();
		expect(viewAnnouncementData.data.content).not.toBeNull();
		expect(viewAnnouncementData.data.content).toBeDefined();
	}, 60000);

	test('viewAnnouncementData should have ViewAnnouncement section', () => {
		expect(viewAnnouncementData.data.content.ViewAnnouncement).not.toBeNull();
		expect(viewAnnouncementData.data.content.ViewAnnouncement).toBeDefined();
	}, 60000);

	test('ViewAnnouncement content section testing', () => {
		let ViewAnnouncement = viewAnnouncementData.data.content.ViewAnnouncement;
		expect(ViewAnnouncement.config).not.toBeNull();
		expect(ViewAnnouncement.config).toBeDefined();
		expect(ViewAnnouncement.content).not.toBeNull();
		expect(ViewAnnouncement.content).toBeDefined();
	}, 60000);

	it('viewAnnouncement Component should have all the required props', () => {
		const component = mount(
			<Router>
				<ViewAnnouncement
					{...ViewAnnouncement}
					onButtonClick={() => { }}
				/>
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);
	test('viewAnnouncement Component should render correctly', () => {
		render(
			<Router>
				<ViewAnnouncement
					{...ViewAnnouncement}
					onButtonClick={() => { }}
				/>
			</Router>
		);
	}, 60000);
});


//Actions test for  ViewAnnouncementPage
describe('Actions test for ViewAnnouncementPage', () => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data begin', () => {
		const expectedAction = {
			type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_BEGIN
		};
		expect(actions.fetchViewAnnouncementsDataBegin()).toEqual(expectedAction);
	}, 60000);
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_SUCCESS,
			payload: {
				ViewAnnouncementsData: 'test'
			}
		};
		expect(actions.fetchViewAnnouncementsDataSuccess('test')).toMatchObject(expectedAction);
	}, 60000);
	it('should create an action to fetch config data error', () => {
		const err = 'Error occured';
		const expectedAction = {
			type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchViewAnnouncementsDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);
});

//Service call checking for ViewAnnouncement
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	test('creates FETCH_VIEW_ANNOUNCEMENT_DATA_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson?`;
		/* let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += '&screenName=ViewAnnouncement'; */

		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_BEGIN },
			{
				type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_SUCCESS, payload: {
					data: {
						userId: 'sauvik2911',
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchViewAnnouncementsData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);
});

//Reducers Checking for viewAnnouncement
describe('Reducers checking for viewAnnouncement', () => {
	it('should return the initial state', () => {
		expect(viewAnnouncementReducer(undefined, {})).toEqual(initialState.viewAnnouncementReducer);
	}, 60000);
	it('should handle FETCH_VIEW_ANNOUNCEMENT_DATA_BEGIN', () => {
		expect(
			viewAnnouncementReducer({}, {
				type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	}, 60000);
	it('should handle FETCH_VIEW_ANNOUNCEMENT_DATA_SUCCESS', () => {
		expect(
			viewAnnouncementReducer({}, {
				type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				ViewAnnouncementsData: 'my test'
			}
		);
	}, 60000);
	it('should handle FETCH_VIEW_ANNOUNCEMENT_DATA_FAILURE', () => {
		expect(
			viewAnnouncementReducer({}, {
				type: types.FETCH_VIEW_ANNOUNCEMENT_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				ViewAnnouncementsData: {},
				error: 'my test error'
			}
		);
	}, 60000);
});

