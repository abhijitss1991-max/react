import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import SubMenu from '../components/subMenu/subMenu';
import DashboardInboxDocumentsContent from '../components/dashboardInboxDocumentsContent/dashboardInboxDocumentsContent';
import { userDashboardService } from '../actions/userDashboard/userDashboardService';
import expect from 'expect';
import htmlToReact from 'html-to-react';
import axios from "axios";
jest.mock("axios");

const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let dashboardData = {};


Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = require("./__mocks__/userDashboardMock.json");

//SubMenu component render testing
describe('SubMenu component render testing', () => {

	test('dashboardData should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		dashboardData = await userDashboardService(languageId, stateId);
		//dashboardData = data;
		expect(dashboardData.statusCode).toBe(200);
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

		expect(dashboardData.data.content
			.dashboard.content).not.toBeNull();
		expect(dashboardData.data.content
			.dashboard.content).toBeDefined();

		expect(dashboardData.data.content
			.dashboard.content.pages).not.toBeNull();
		expect(dashboardData.data.content
			.dashboard.content.pages).toBeDefined();

		expect(dashboardData.data.content.dashboard.
			content.pages.inboxDocuments).not.toBeNull();
		expect(dashboardData.data.content.dashboard.
			content.pages.inboxDocuments).toBeDefined();

		expect(dashboardData.data.content.dashboard.content.pages.home)
			.not.toBeNull();
		expect(dashboardData.data.content.dashboard.content.pages.home)
			.toBeDefined();
	}, 60000);


	test(`SubMenu Component should have all
	the required props with DashboardInboxDocumentsContent`, () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const subMenuItem = [
			{
				disabled: true,
				id: '6130',
				showHeaderLinks: false,
				tabId: 'notifications',
				text: 'Notifications'
			},
			{
				disabled: false,
				id: '6130',
				showHeaderLinks: false,
				tabId: 'myDocuments',
				text: 'My Documents'
			}
		];
		const component = mount(
			<Router>
				<SubMenu
					subMenu={subMenuItem}
					tabId='myDocuments'
					selectedSubMenu='myDocuments'
					onSetSubMenuTabId={() => { }}
					key={'sub-menu-render-6130'}>
					<DashboardInboxDocumentsContent
						{...dashboardData.data.content.dashboard
							.content.pages.inboxDocuments}
						htmlToReactParser={htmlToReactParser} />
				</SubMenu>
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	},60000);

	test('SubMenu Component should render correctly with DashboardHomeContent ', () => {
		const htmlToReactParser = new htmlToReact.Parser();
		const subMenuItem = [
			{
				disabled: true,
				id: '6130',
				showHeaderLinks: false,
				tabId: 'notifications',
				text: 'Notifications'
			},
			{
				disabled: false,
				id: '6130',
				showHeaderLinks: false,
				tabId: 'myDocuments',
				text: 'My Documents'
			}
		];

		render(
			<Router>
				<SubMenu
					subMenu={subMenuItem}
					tabId='myDocuments'
					selectedSubMenu='myDocuments'
					onSetSubMenuTabId={() => { }}
					key={'sub-menu-render-6130'}>
					<DashboardInboxDocumentsContent
						{...dashboardData.data.content.dashboard
							.content.pages.inboxDocuments}
						htmlToReactParser={htmlToReactParser} />
				</SubMenu>
			</Router>
		);
	},60000);
});
