
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import {
	eligibilityQuestionsService
} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import QuestionGenerator from '../components/questionGenerator/questionGenerator';
import Summary from '../containers/summary/summary';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let questionPageData = {};

const store = configureStore().store;

const questionsErrorJson = {
	anyoneDisabledInHousehold: null,
	anyoneEnrolledInCollege: null,
	anyonePregnantInHousehold: null,
	anyoneUSCitizenInHousehold: null,
	doMembersPurchaseAndPrepareMeals: null,
	monthlyIncomeFromOtherSources: null,
	monthlyIncomeOfHousehold: null,
	monthlySpentOnHeatingAndCooling: null,
	monthlySpentOnRentOrMortage: null,
	numberOfBabiesExcepted: null,
	numberOfPeopleAgeAbove64: null,
	numberOfPeopleAgeBelow18: null,
	numberOfPeopleAgeBetween19and59: null,
	numberOfPeopleAgeBetween60and64: null,
	sizeOfHousehold: null
};
const questionsAnsJson = {
	anyoneDisabledInHousehold: '',
	anyoneEnrolledInCollege: '',
	anyonePregnantInHousehold: '',
	anyoneUSCitizenInHousehold: '',
	doMembersPurchaseAndPrepareMeals: '',
	monthlyIncomeFromOtherSources: '',
	monthlyIncomeOfHousehold: '',
	monthlySpentOnHeatingAndCooling: '',
	monthlySpentOnRentOrMortage: '',
	numberOfBabiesExcepted: '',
	numberOfPeopleAgeAbove64: '',
	numberOfPeopleAgeBelow18: '',
	numberOfPeopleAgeBetween19and59: '',
	numberOfPeopleAgeBetween60and64: ''
};

const data = require("./__mocks__/eligibilityQuestionsMockData.json");

describe('Question Generator Component', () => {
	it('Question Generator should have all the props', async () => {
		/* axios.post = jest.fn().mockResolvedValue(data);
		questionPageData = await eligibilityQuestionsService(languageId, stateId); */
		//console.log("data-----", data);

		questionPageData = data;
		let questionObject = ""
		const pages =
			questionPageData.data.content.eligibilityQuestions.content.pages;
		const component = mount(
			<Provider store={store}>
				<Router>
					<Summary>
						{pages.map((page, pageInx) => page.questions
							.map((question, qInx) => {
								return questionObject = (<QuestionGenerator
									key={`${pageInx}-${qInx}`}
									questionsErrorJson={questionsErrorJson}
									questionsAnsJson={questionsAnsJson}
									{...question}
									getAvailableFieldsNames={() => { }} />);
							}))}
					</Summary>
				</Router>
			</Provider>
		);
		console.log("component123-----", questionObject);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);

	it('Question Generator should have all the props QuestionGenerator', async () => {
		/* axios.post = jest.fn().mockResolvedValue(data);
		questionPageData = await eligibilityQuestionsService(languageId, stateId); */
		//console.log("data-----", data);

		questionPageData = data;
		const pages =
			questionPageData.data.content.eligibilityQuestions.content.pages;
			console.log("pages-------", pages[0].questions[0]);
		const component = mount(
			<Provider store={store}>
				<Router>
					<QuestionGenerator
									key={"0-0"}
									questionsErrorJson={questionsErrorJson}
									questionsAnsJson={questionsAnsJson}
									{...pages[0].questions[0]}
									getAvailableFieldsNames={() => { }} />
							
				</Router>
			</Provider>
		);
		
		expect(component.debug()).toMatchSnapshot();
	}, 60000);
	it('Question Generator should have all the props', async () => {
		/* axios.post = jest.fn().mockResolvedValue(data);
		questionPageData = await eligibilityQuestionsService(languageId, stateId); */
		jest.mock('react-redux', () => {
			return {
			  connect: (mapStateToProps, mapDispatchToProps) => (QuestionGenerator) => ({
				mapStateToProps,
				mapDispatchToProps,
				QuestionGenerator
			  }),
			  Provider: ({ children }) => children
			}
		  })
		questionPageData = data;
		const question =
			questionPageData.data.content.eligibilityQuestions.content.pages[0].questions;
			//console.log("question-----", question);
		const questionGenerator = new QuestionGenerator({
								 
			key:1,
			questionsErrorJson:questionsErrorJson,
			questionsAnsJson:questionsAnsJson,
			question:question,
			answer:question[0].answer,
			getAvailableFieldsNames:jest.fn()} )
		
		console.log("questionGenerator-----", questionGenerator);
		//expect(component.debug()).toMatchSnapshot();
	}, 60000);
});
