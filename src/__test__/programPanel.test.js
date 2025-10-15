/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import ProgramPanel from '../components/ProgramPanel/programPanel';
import { homeService } from '../actions/home/homeService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = require("./__mocks__/homeMockData.json");

describe('HomePage Header Section Testing: ', () => {
	test('HomePage data should not be null', async () => {
		// homePageData = await homeService(languageId, stateId);
		homePageData = data;
		homePageData = homePageData.data;
		expect(homePageData.errno).toBeUndefined();
		expect(homePageData).not.toBeNull();
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
});

describe('HomePage programPanel Testing ', () => {
	test('HomePage programPanel should not be null', () => {
		expect(homePageData.content.programPanel).not.toBeNull();
		expect(homePageData.content.programPanel).toBeDefined();
		render(<ProgramPanel />);
		render(<ProgramPanel
			config={{}}
			content={{ headline: { text: '' }, applyButton: { buttonText: '' },
				programs: { items: [] } }} />);
	}, 60000);

	test('HomePage programPanel should have config and content section ',
		() => {
			expect(homePageData.content.programPanel.config).not.toBeNull();
			expect(homePageData.content.programPanel.config).toBeDefined();
			expect(homePageData.content.programPanel.content).not.toBeNull();
			expect(homePageData.content.programPanel.content).toBeDefined();
			render(<ProgramPanel {...homePageData.content.programPanel} />);
		}, 60000);
});

describe('programPanel content section testing', () => {
	test('programPanel headline and text should not be null', () => {
		expect(homePageData.content.programPanel.content.headline)
			.toBeDefined();
		expect(homePageData.content.programPanel.content.headline)
			.not.toBeNull();
		expect(homePageData.content.programPanel.content.headline.text)
			.not.toBeNull();
	}, 60000);

	test('programPanel programs should not be null', () => {
		homePageData.content.programPanel.content.programs.items
			.map(function (item) {
				expect(item.iconDetails.url).not.toBeNull();
				expect(item.iconDetails.url).toBeDefined();
				expect(item.iconDetails.title).not.toBeNull();
				expect(item.iconDetails.title).toBeDefined();
				expect(item.text).not.toBeNull();
				expect(item.text).toBeDefined();
				expect(item.programContent).not.toBeNull();
				expect(item.programContent).toBeDefined();
			});

	}, 60000);
	test('programPanel programs tooltipLink should not be null', () => {
		homePageData.content.programPanel.content.programs.items
			.map(function (item) {
				expect(item.tooltipLink).not.toBeNull();
				expect(item.tooltipLink).toBeDefined();
				expect(item.tooltipLink.text).not.toBeNull();
				expect(item.tooltipLink.text).toBeDefined();
				expect(item.tooltipLink.href).not.toBeNull();
				expect(item.tooltipLink.href).toBeDefined();
			});
	}, 60000);

	test('programPanel applyButton should not be null', () => {
		expect(homePageData.content.programPanel.content.applyButton)
			.not.toBeNull();
		expect(homePageData.content.programPanel.content.applyButton)
			.toBeDefined();
		expect(homePageData.content.programPanel.content.applyButton.buttonText)
			.not.toBeNull();
		expect(homePageData.content.programPanel.content.applyButton.buttonText)
			.toBeDefined();

	}, 60000);

	it('Rendering without crashing', () => {
		const programpanel = mount(<ProgramPanel
			{...homePageData.content.programPanel} />);
		expect(programpanel.debug()).toMatchSnapshot();
	}, 60000);
});
