
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import ProgramCarousel from '../components/programCarousel/programCarousel';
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
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
});

describe('HomePage programCarousel section testing', () => {
	test('programCarousel section should not be null', () => {
		expect(homePageData.content.programCarousel).not.toBeNull();
		expect(homePageData.content.programCarousel).toBeDefined();
		render(<ProgramCarousel />);
		render(
			<ProgramCarousel
				config={{ align: 'center' }}
				content={{ headline: { text: '' }, programs: [] }}
			/>
		);
	}, 60000);

	test('programCarousel should have config and content part', () => {
		expect(homePageData.content.programCarousel.config).not.toBeNull();
		expect(homePageData.content.programCarousel.config).toBeDefined();
		expect(homePageData.content.programCarousel.content).not.toBeNull();
		expect(homePageData.content.programCarousel.content).toBeDefined();

		render(<ProgramCarousel {...homePageData.content.programCarousel} />);
	}, 60000);
});

describe('programCarousel config and content section testing', () => {
	test('programCarousel config align theme height should not be null', () => {
		expect(homePageData.content.programCarousel.config.align)
			.not.toBeNull();
		expect(homePageData.content.programCarousel.config.align).toBeDefined();
		expect(homePageData.content.programCarousel.config.theme)
			.not.toBeNull();
		expect(homePageData.content.programCarousel.config.theme).toBeDefined();
		expect(homePageData.content.programCarousel.config.height)
			.not.toBeNull();
		expect(homePageData.content.programCarousel.config.height)
			.toBeDefined();
	}, 60000);

	test('prograCarousel content headline should not be null', () => {
		expect(
			homePageData.content.programCarousel.content.headline.text
		).not.toBeNull();
		expect(
			homePageData.content.programCarousel.content.headline.text
		).toBeDefined();
	}, 60000);

	test('programCarousel content programs should not be null', () => {
		homePageData.content.programCarousel.content.programs
			.map(function (program) {
				expect(program.text).not.toBeNull();
				expect(program.text).toBeDefined();
				expect(program.iconDetails.url).not.toBeNull();
				expect(program.iconDetails.url).toBeDefined();
				expect(program.iconDetails.className).not.toBeNull();
				expect(program.iconDetails.className).toBeDefined();
			});
	}, 60000);
	it('Rendering without crashing', () => {
		const programCarousel = mount(<ProgramCarousel
			{...homePageData.content.programCarousel} />);
		expect(programCarousel.debug()).toMatchSnapshot();
	}, 60000);
});
