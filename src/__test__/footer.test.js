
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
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import Footer from '../components/footer/footer';
const data = require('./__mocks__/homeMockDataAxios.json');
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

describe('HomePage Footer Section Testing: ', () => {

	test('HomePage data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		homePageData = await homeService(languageId, stateId);
		expect(homePageData.statusCode).toBe(200);
		homePageData = homePageData.data;
		expect(homePageData.errno).toBeUndefined();
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
});

describe('HomePage Footer section Testing: ', () => {

	test('HomePage should have footer section:', () => {
		expect(homePageData.content.footer).not.toBeNull();
		render(<Footer />);
		render(<Footer
			config={{}}
			content={{
				mainContent: { headline: { text: '' }, text: '' },
				contactDetails: { items: [] },
				policyLinks: { items: [] },
				copyright: { text: '' }
			}} />);
	}, 60000);

	test('HomePage Footer section should have config and content section: ',
		() => {
			expect(homePageData.content.footer.config).not.toBeNull();
			expect(homePageData.content.footer.content).not.toBeNull();
			render(<Footer {...homePageData.content.footer} />);
		}, 60000);

	test('Footer section should have mainContent section', () => {
		expect(homePageData.content.footer.content.mainContent).not.toBeNull();
		expect(homePageData.content.footer.content
			.mainContent.headline.text).not.toBeNull();
		expect(homePageData.content.footer.content
			.mainContent.text).not.toBeNull();

	}, 60000);
});

describe('Footer contactDetails Testing', () => {
	test('contactDetails should not be null', () => {
		expect(homePageData.content.footer.content
			.contactDetails).not.toBeNull();
		expect(homePageData.content.footer.content
			.contactDetails.items);
	}, 60000);
	test('Iteams should have text and iconDetails section', () => {
		homePageData.content.footer.content
			.contactDetails.items.map(function (item) {
				expect(item.text).not.toBeNull();
				expect(item.iconDetails.url).not.toBeNull();
			});
	}, 60000);
});


describe('Footer policyLinks Testing', () => {
	test('policyLinks should have items', () => {
		expect(homePageData.content.footer.content.policyLinks).not.toBeNull();
	}, 60000);
	test('Items should have text and href part', () => {
		homePageData.content.footer.content
			.policyLinks.items.map(function (item) {
				expect(item.text).not.toBeNull();
				expect(item.href).not.toBeNull();
			});
	}, 60000);
});

describe('Footer Copyright Testing', () => {
	test('copyright section should have text', () => {
		expect(homePageData.content.footer.content
			.copyright.text).not.toBeNull();
	}, 60000);
	it('Rendering without crashing', () => {
		const footer = mount(<Footer {...homePageData.content.footer} />);
		expect(footer.debug()).toMatchSnapshot();
	}, 60000);
});
