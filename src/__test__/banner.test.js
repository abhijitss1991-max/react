
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Banner from '../components/banner/banner';
import { homeService } from '../actions/home/homeService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
const data = require('./__mocks__/homeMockDataAxios.json');
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

describe('HomePage Header Section Testing: ', () => {
	test('HomePage data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		homePageData = await homeService(languageId, stateId);
		homePageData = homePageData.data;
		expect(homePageData.errno).toBeUndefined();
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
});

describe('HomePage banner section testing: ', () => {
	test('Banner section should not be null: ', () => {
		expect(homePageData.content.banner).not.toBeNull();
		expect(homePageData.content.banner).toBeDefined();
		render(<Banner />);
		render(
			<Banner
				config={{
					align: 'right',
					bannerImage: { url: '', alt: '', title: '' }
				}}
				content={{ headline: { text: '' }, hatchText: { text: '' } }}
			/>
		);
	}, 60000);

	test('Banner section should have config and content part: ', () => {
		expect(homePageData.content.banner.config).not.toBeNull();
		expect(homePageData.content.banner.config).toBeDefined();
		expect(homePageData.content.banner.content).not.toBeNull();
		expect(homePageData.content.banner.content).toBeDefined();
		render(<Banner {...homePageData.content.banner} />);
	}, 60000);
});

describe('Banner config and content section testing', () => {
	test('Banner config section should not be null', () => {
		expect(homePageData.content.banner.config.theme).toBeDefined();
		expect(homePageData.content.banner.config.theme).not.toBeNull();
		expect(homePageData.content.banner.config.bannerImage.url)
			.toBeDefined();
		expect(homePageData.content.banner.config.bannerImage.url).not
			.toBeNull();
		expect(homePageData.content.banner.config.height).toBeDefined();
		expect(homePageData.content.banner.config.height).not.toBeNull();
	}, 60000);

	test('Banner content section should not be undefined', () => {
		expect(homePageData.content.banner.content.headline.text).toBeDefined();
		expect(homePageData.content.banner.content.paragraph.text)
			.toBeDefined();
		expect(
			homePageData.content.banner.content.primaryButton.text
		).toBeDefined();
		expect(homePageData.content.banner.content.hatchText.text)
			.toBeDefined();
	}, 60000);

	test('Banner content modal section should not be undefined', () => {
		expect(homePageData.content.banner.content.modal.title).toBeDefined();
		expect(homePageData.content.banner.content.modal.paragraph)
			.toBeDefined();
		expect(
			homePageData.content.banner.content.modal.primaryButton.text
		).toBeDefined();
		expect(
			homePageData.content.banner.content.modal.closeLink.url
		).toBeDefined();
		expect(
			homePageData.content.banner.content.modal.closeLink.title
		).toBeDefined();
	}, 60000);
	it('Rendering without crashing', () => {
		const banner = mount(<Banner {...homePageData.content.banner} />);
		expect(banner.debug()).toMatchSnapshot();
	}, 60000);
});
