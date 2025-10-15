/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Tooltip from '../components/tootltip/tooltip';
import {
	eligibilityQuestionsService
} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let eligibilityQuestionsPageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = require("./__mocks__/eligibilityQuestionsMockDataAxios.json");

describe('Tooltip Component Testing: ', () => {
	test('EligibilityQuestionsPageService data should not be null',
		async () => {
			axios.post = jest.fn().mockResolvedValue(data);
			eligibilityQuestionsPageData =await eligibilityQuestionsService(languageId, stateId);
			//eligibilityQuestionsPageData = data;
			expect(eligibilityQuestionsPageData.statusCode).toBe(200);
			eligibilityQuestionsPageData = eligibilityQuestionsPageData.data;
			expect(eligibilityQuestionsPageData.errno).toBeUndefined();
			expect(eligibilityQuestionsPageData).not.toBeNull();
			expect(eligibilityQuestionsPageData).toBeDefined();
		}, 60000);

	test('Tooltip Component should have all the required props', () => {
		expect(eligibilityQuestionsPageData.content.eligibilityQuestions
			.content.pages).not.toBeNull();
		expect(eligibilityQuestionsPageData.content.eligibilityQuestions
			.content.pages).toBeDefined();
		eligibilityQuestionsPageData.content.eligibilityQuestions.content.pages
			.map(function (page) {
				page.questions.map(function (question) {
					expect(question.descriptiveText).toBeDefined();
					if (question.descriptiveText.length > 0) {
						question.descriptiveText.map(function (text) {
							expect(text.word).toBeDefined();
							expect(text.word).not.toBeNull();
							expect(text.description).toBeDefined();
							expect(text.description).not.toBeNull();
							render(
								<Tooltip
									key='composed-tooltip'
									word={text.word}
									description={text.description}
									trigger='hover'
									placement='bottom'
									popoverClassName=''
									tooltipClassName='' />
							);
						});
					}
					if (question.answer.subQuestions.length > 0) {
						question.answer.subQuestions
							.map(function (subQuestion) {
								expect(subQuestion.descriptiveText)
									.toBeDefined();
								if (
									subQuestion.descriptiveText.length > 0
								) {
									subQuestion.descriptiveText
										.map(function (text) {
											expect(text.word)
												.toBeDefined();
											expect(text.word)
												.not.toBeNull();
											expect(text.description)
												.toBeDefined();
											expect(text.description)
												.not.toBeNull();
											render(
												<Tooltip
													key='composed-tooltip'
													word={text.word}
													description=
														{text.description}
													trigger='hover'
													placement='bottom'
													popoverClassName=''
													tooltipClassName='' />
											);
										});
								}
							});
					}
				});
			});
	}, 60000);
	it('Rendering without crashing', () => {
		const tooltip = mount(<Tooltip
			{...eligibilityQuestionsPageData.content
				.eligibilityQuestions.content.pages} />);
		expect(tooltip.debug()).toMatchSnapshot();
	}, 60000);
});
