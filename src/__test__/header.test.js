/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { homeService } from '../actions/home/homeService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import HeaderPage from '../components/header/header';
import { Header } from '../components/header/header';
import { Provider } from 'react-redux';
import configureStore from '../store/configureStore';
import Storage from '../utils/storage';


const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
const store = configureStore().store;

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const data = require('./__mocks__/homeMockData.json');
const enAppealGrievance = require('./__mocks__/enAppealGrievance.json');

describe('HomePage Header Section Testing: ', () => {
	test('HomePage data should not be null', async () => {
		//homePageData = await homeService(languageId, stateId);
		homePageData = data;
		homePageData = homePageData.data;
		expect(homePageData.errno).toBeUndefined();
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
	test('HomePage should have header section ', () => {
		expect(homePageData.content.header).not.toBeNull();
		expect(homePageData.content.header).toBeDefined();
		render(
			<Provider store={store}>
				<Router>
					<HeaderPage />
				</Router>
			</Provider>
		);
		render(
			<Provider store={store}>
				<Router>
					<HeaderPage
						config={{}}
						content={{
							logoDetails: { items: [] },
							navigationDetails: { items: [] },
							languageDetails: {
								defaultLang: { value: '', title: '' },
								options: []
							}
						}}
					/>
				</Router>
			</Provider>
		);
	}, 60000);
	test('HomePage should have config and content section within header',
		async () => {
			expect(homePageData.content.header.config).not.toBeNull();
			expect(homePageData.content.header.config).toBeDefined();
			expect(homePageData.content.header.content).not.toBeNull();
			expect(homePageData.content.header.content).toBeDefined();
			render(
				<Provider store={store}>
					<Router>
						<HeaderPage {...homePageData.content.header} />
					</Router>
				</Provider>
			);
		}, 60000);

	test('Should create instance of header component',() => {
		const headerInstance = new Header(
			{...homePageData.content.header,
				renderLanguageItems: () =>{},
				renderMenuItems: () => {},
				toggleAccordian: () => {},
				navigate: () => {},
				renderSubMenuItems: () => {},
				renderNavDropDown: () => {},
				setLanguage: () => {},
				history: {
					push: () => { }
				}
			}
		);

		expect(headerInstance.props.renderLanguageItems).toBeInstanceOf(Function);
		expect(headerInstance.props.renderMenuItems).toBeInstanceOf(Function);

		const event = {
            preventDefault: () => {},
            currentTarget:{type:""},
            target:{value:"value"}
        };
        expect(headerInstance.renderMenuItems).toBeInstanceOf(Function);
		//selectCompObj.props.input.onBlur = jest.fn();
		headerInstance.props.disableLangChangeEffect = false;
		headerInstance.state.newWizard = [{id:1, text:"home", href:"/home"}];
		headerInstance.props.location ={pathname: "/home"};
		Storage.setItem('newWizard', true);
        const renderMenuItemsMock = jest.fn(() => headerInstance.renderMenuItems(event,"15.4.1.1"));
        renderMenuItemsMock();
		expect(renderMenuItemsMock).toHaveBeenCalled();
		//renderLogo
		/* const event = {
            preventDefault: () => {},
            currentTarget:{type:""},
            target:{value:"value"}
        }; */
        expect(headerInstance.renderLogo).toBeInstanceOf(Function);
		//selectCompObj.props.input.onBlur = jest.fn();
		headerInstance.props.disableLangChangeEffect = false;
		headerInstance.state.newWizard = [{id:1, text:"home", href:"/home",logoDetails:{items:[{type:"logo"}]}}];
		headerInstance.props.location ={pathname: "/home"};
		Storage.setItem('appealWizard', true);
        const renderLogoMock = jest.fn(() => headerInstance.renderLogo(event,"15.4.1.1"));
        renderLogoMock();
        expect(renderLogoMock).toHaveBeenCalled();

		//toggleAccordian is called
		expect(headerInstance.props.toggleAccordian).toBeInstanceOf(Function);

		const index = {
			i: 0
		};

		const ontoggleAccordianMock = jest.fn(() => headerInstance.toggleAccordian(index));
		ontoggleAccordianMock();
		expect(ontoggleAccordianMock).toHaveBeenCalled();

		//navigate is called
		expect(headerInstance.props.navigate).toBeInstanceOf(Function);

		const items = {
			id: '327',
			text: 'LOGIN',
			href: '#',
			highlight: false,
			target: '_self'
		};

		const onNavigateMock = jest.fn(() => headerInstance.navigate(items));
		onNavigateMock();
		expect(onNavigateMock).toHaveBeenCalled();

		//renderSubMenuItems is called
		expect(headerInstance.props.renderSubMenuItems).toBeInstanceOf(Function);

		const subMenu = {
			id: '327',
			text: 'LOGIN',
			href: '#',
			highlight: false,
			target: '_self',
			subMenu: ''
		};

		const onSubMenuItemsMock = jest.fn(() => headerInstance.props.renderSubMenuItems(subMenu));

		onSubMenuItemsMock();
		expect(onSubMenuItemsMock).toHaveBeenCalled();

		expect(headerInstance.props.renderNavDropDown).toBeInstanceOf(Function);

		//setLanguage is Called
		expect(headerInstance.props.setLanguage).toBeInstanceOf(Function);

		const option = {
			title: 'en',
			value: 'English'
		};

		const onsetLanguageMock = jest.fn(() => headerInstance.setLanguage(option));
		onsetLanguageMock();
		expect(onsetLanguageMock).toHaveBeenCalled();

		//toggleSideNavigation is called
		expect(headerInstance.toggleSideNavigation).toBeInstanceOf(Function);

		const toggleSideNavigationMock = jest.fn(() => headerInstance.toggleSideNavigation());

		toggleSideNavigationMock();
		expect(toggleSideNavigationMock).toHaveBeenCalled();

		//closeNavigationMenu is called
		expect(headerInstance.closeNavigationMenu).toBeInstanceOf(Function);

		const closeNavigationMenuMock = jest.fn(() => headerInstance.closeNavigationMenu());

		closeNavigationMenuMock();
		expect(closeNavigationMenuMock).toHaveBeenCalled();

		//changeLanguageForSteps is called
		expect(headerInstance.changeLanguageForSteps).toBeInstanceOf(Function);

		const changeLanguageForStepsMock = jest.fn(() => headerInstance.changeLanguageForSteps(
			enAppealGrievance,
			enAppealGrievance
		));

		changeLanguageForStepsMock();
		expect(changeLanguageForStepsMock).toHaveBeenCalled();

	});
});

describe('Header logo testing section: ', () => {
	test('Logo image should be there', () => {
		homePageData.content.header.content
			.logoDetails.items.map(function (logoItems) {
				expect(logoItems.url).not.toBeNull();
				expect(logoItems.url).toBeDefined();
			});
	}, 60000);
});

describe('Header navigatonDetails testing', () => {
	test('There should be hyperlinks', () => {
		homePageData.content.header.content
			.navigationDetails.items.map(function (hyperlinks) {
				expect(hyperlinks.href).not.toBeNull();
				expect(hyperlinks.href).toBeDefined();
			});

	}, 60000);
});

describe('Header languageDetails testing', () => {
	test('There should be language details', () => {
		expect(homePageData.content.header.content
			.languageDetails).not.toBeNull();
		expect(homePageData.content.header.content
			.languageDetails).toBeDefined();
	}, 60000);

	test('There should be defaultLang section', () => {
		expect(
			homePageData.content.header.content.languageDetails.defaultLang
		).not.toBeNull();
		expect(
			homePageData.content.header.content.languageDetails.defaultLang
		).toBeDefined();
		expect(
			homePageData.content.header.content
				.languageDetails.defaultLang.value
		).not.toBeNull();
		expect(
			homePageData.content.header.content
				.languageDetails.defaultLang.value
		).toBeDefined();
		expect(
			homePageData.content.header.content
				.languageDetails.defaultLang.title
		).not.toBeNull();
		expect(
			homePageData.content.header.content
				.languageDetails.defaultLang.title
		).toBeDefined();
	}, 60000);

	test('Language details should have options section', () => {
		homePageData.content.header.content
			.languageDetails.options.map(function (option) {
				expect(option.value).not.toBeNull();
				expect(option.value).toBeDefined();
				expect(option.title).not.toBeNull();
				expect(option.title).toBeDefined();
			});
	}, 60000);

	it('Rendering without crashing', () => {
		const header = mount(
			<Provider store={store}>
				<Router>
					<HeaderPage {...homePageData.content.header} />
				</Router>
			</Provider>
				);
		//expect(header.debug()).toMatchSnapshot();
	}, 60000);
});
