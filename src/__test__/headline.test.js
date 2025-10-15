/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, Sep 2021.
 * Modified By: Sunny Bhattacharjee
 */

import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Headline from '../components/headline/headline';
import {
	eligibilityResultPageService
} from '../actions/eligibilityResult/eligibilityResultPageService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let eligibilityResultPageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

//
const data = require('./__mocks__/elegibilityMockData.json');

describe('Headline Component Testing: ', () => {
	test('EligibilityResultPageService data should not be null', async () => {
		//eligibilityResultPageData = await eligibilityResultPageService(languageId, stateId);
		eligibilityResultPageData = data
		expect(eligibilityResultPageData.statusCode).toBe(200);
		eligibilityResultPageData = eligibilityResultPageData.data;
		expect(eligibilityResultPageData.errno).toBeUndefined();
		expect(eligibilityResultPageData).not.toBeNull();
		expect(eligibilityResultPageData).toBeDefined();
	}, 60000);

	test('Headline Component should have all the required props', () => {
		expect(eligibilityResultPageData.content.programPanel
			.content.headline).not.toBeNull();
		expect(eligibilityResultPageData.content.programPanel
			.content.headline).toBeDefined();
		expect(eligibilityResultPageData.content.programPanel
			.content.headline.text).not.toBeNull();
		expect(eligibilityResultPageData.content.programPanel
			.content.headline.text).toBeDefined();
		expect(eligibilityResultPageData.content.programPanel
			.content.headline.textAlign).not.toBeNull();
		expect(eligibilityResultPageData.content.programPanel
			.content.headline.textAlign).toBeDefined();
		expect(['right', 'left', 'center'])
			.toContain(eligibilityResultPageData.content
				.programPanel.content.headline.textAlign);
		render(
			<Headline
				text={eligibilityResultPageData.content.programPanel
					.content.headline.text}
				secondary={true}
				onApplyNowButtonClick={() => {}} />
		);
	}, 60000);
	it('Rendering without crashing', () => {
		const headline = mount(<Headline
			{...eligibilityResultPageData.content
				.programPanel.content.headline}
			onApplyNowButtonClick={() => {}} />);
		expect(headline.debug()).toMatchSnapshot();
	}, 60000);
});
