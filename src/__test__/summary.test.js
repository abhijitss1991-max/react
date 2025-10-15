
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import '../matchMedia.mock';
import {
	eligibilityQuestionsService
} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
import CONFIG from '../config/index';
import Adapter from 'enzyme-adapter-react-16';
import Enzyme from 'enzyme';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let summaryPageData = {};

const data = require("./__mocks__/eligibilityQuestionsMockDataAxios.json");

describe('EligibiltyQuestionService testing', () => {
	test('EligibilityQuestionsService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		summaryPageData = await eligibilityQuestionsService(languageId,stateId);
		//summaryPageData = data;
		expect(summaryPageData.statusCode).toBe(200);
		summaryPageData = summaryPageData.data;
		expect(summaryPageData.errno).toBeUndefined();
		expect(summaryPageData.config).not.toBeNull();
		expect(summaryPageData.content).not.toBeNull();
	}, 60000);
	it('Rendering without crashing', () => {
		expect(summaryPageData).toMatchSnapshot();
	}, 60000);
});
