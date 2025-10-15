import React, { Children } from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import * as types from '../actions/actionTypes';
import { initialState } from '../reducers/initialState';
import { readSurveyJSONService, postSurvey } from "../actions/survey/surveyService"
import surveyListReducer from "../reducers/survey/surveyReducer"
import * as actions from "../actions/survey/surveyAction";
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import { shallow } from 'enzyme'
import axios from 'axios';
import expect from 'expect';
import { mockdata } from './__mockdata__/mockdata';
import Survey from "../components/Survey/Survey";
import SurveyRadioRating from "../components/Survey/surveyRadioRating";
import SurveyStarRating from "../components/Survey/surveyStarRating";
import SurveyPrompt from "../components/Survey/surveyPrompt";

const data = require("./__mocks__/surveyPageMock.json");

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const langId = CONFIG.defaultLang;
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const reducerObject = {
	surveyPageData: {},
	loading: false,
	error: null,
}

/*****Service */

jest.mock('axios');

describe('Survey Services : ', () => {
	test('Fetch the label JSON Service', async () => {
		let surveyLabelData = data;
		axios.post.mockResolvedValue(surveyLabelData);
		await readSurveyJSONService(languageId, stateId).then(res => {
			expect(surveyLabelData.data).toEqual(res)
			surveyLabelData = res;
		})
	})
	test('Fetch the person data Service', async () => {
		let surveyData = { data: [{}] };
		let screenName = "test";
		axios.post.mockResolvedValue(surveyData);
		await postSurvey(screenName, surveyData).then(res => {
			expect(surveyData.data).toEqual(res)
			surveyData = res;
		})

	})
});
/************************* */
describe('Survey component testing', () => {
	test('Survey should render', async () => {
		const storeNew = mockStore({ surveyListReducer: { erro: {}, loading: {}, surveyPageData: mockdata.survey.data } });

		const component = mount(
			<Router>
				<Provider store={storeNew}>
					<Survey
						showSurveyModal={true}
						screenName="help"
						showStarRating={true}
						showRadioRating={true}
						showPromptModal={true}
						onSurveyClose={() => { }}
					/>
				</Provider>
			</Router>);
	}, 60000)
});

describe('Survey component testing', () => {
	test('Survey should render', async () => {
		const storeNew = mockStore({ surveyListReducer: { erro: {}, loading: {}, surveyPageData: mockdata.survey.data } });


		const component = mount(
			<Router>
				<Provider store={storeNew}>
					<Survey
						showSurveyModal={true}
						screenName="documentUpload"
						showStarRating={true}
						showRadioRating={true}
						showPromptModal={true}
						onSurveyClose={() => { }}
					/>
				</Provider>
			</Router>);
	}, 60000)
});
describe('Survey component testing', () => {
	test('Survey should render', async () => {
		const storeNew = mockStore({ surveyListReducer: { erro: {}, loading: {}, surveyPageData: mockdata.survey.data } });


		const component = mount(
			<Router>
				<Provider store={storeNew}>
					<Survey
						showSurveyModal={true}
						screenName="forgotpassword"
						showStarRating={true}
						showRadioRating={true}
						showPromptModal={false}
						onSurveyClose={() => { }}
					/>
				</Provider>
			</Router>);
	}, 60000)
});
describe('Survey component testing', () => {
	test('Survey should render', async () => {
		const storeNew = mockStore({ surveyListReducer: { erro: {}, loading: {}, surveyPageData: mockdata.survey.data } });

		const component = mount(
			<Router>
				<Provider store={storeNew}>
					<Survey
						showSurveyModal={false}
						screenName="linkmybenefits"
						showStarRating={true}
						showRadioRating={true}
						showPromptModal={true}
						onSurveyClose={() => { }}
					/>
				</Provider>
			</Router>);
			//console.log("component-----", component.instance());
	}, 60000)
});
describe('Survey component123 testing', () => {
	test('Survey 123should render', async () => {
		const storeNew = mockStore({ surveyListReducer: { erro: {}, loading: {}, surveyPageData: mockdata.survey.data } });
		const mockCallBack = jest.fn();
		const baseProps = {
			// whatever fake props you want passed to the component
			// ...
			setSurveyRadioRatingHandle: jest.fn(),
		};
		const event = {
			preventDefault() { },
			currentTarget: { value: 'the-value', type: 'text' }
		};
		const Survey1 = mount(
			<Router>
				<Provider store={storeNew}>
					<SurveyRadioRating
						screenName={"linkmybenefits"}
						modalData={mockdata.survey.data.content.surveyRadioRatingModal}
						setSurveyRadioRating={baseProps.setSurveyRadioRatingHandle}
					/>
				</Provider>
			</Router>);

		Survey1.find("#surveyRadio").simulate('submit');
		expect(mockCallBack.mock.calls.length).toEqual(0);
		//Survey1.find('RadioGroup').simulate('change',event);				
	}, 60000)
});

describe('Survey Star ratting testing', () => {
	test('Survey Star ratting render', async () => {
		const storeNew = mockStore({ surveyListReducer: { erro: {}, loading: {}, surveyPageData: mockdata.survey.data } });
		const mockCallBack = jest.fn();
		const baseProps = {
			// whatever fake props you want passed to the component
			// ...
			setSurveyStarRatingHandle: jest.fn(),
		};
		const event = {
			preventDefault() { },
			
		};
		const SurveyStar = mount(
			<Router>
				<Provider store={storeNew}>
					<SurveyStarRating
						screenName={"linkmybenefits"}
						modalData={mockdata.survey.data.content.surveyStarRatingModal}
						setSurveyStarRating={baseProps.setSurveyStarRatingHandle}
					/>
				</Provider>
			</Router>);
	//console.log("SurveyStar----",SurveyStar.instance());
		SurveyStar.find('button').simulate('click');
		expect(mockCallBack.mock.calls.length).toEqual(0);
		//Survey1.find('RadioGroup').simulate('change',event);				
	}, 60000)
});

describe('SurveyPrompt ratting testing', () => {
	test('SurveyPrompt ratting render', async () => {
		const storeNew = mockStore({ surveyListReducer: { erro: {}, loading: {}, surveyPageData: mockdata.survey.data } });
		const mockCallBack = jest.fn();
		const baseProps = {
			// whatever fake props you want passed to the component
			// ...
			setSurveyPromptHandle: jest.fn(),
		};
		const event = {
			preventDefault() { },
			
		};
		const SurveyStar = mount(
			<Router>
				<Provider store={storeNew}>
				<SurveyPrompt
					screenName={"linkmybenefits"}
					modalData={mockdata.survey.data.content.promptModal}
					setSurveyPrompt={baseProps.setSurveyPromptHandle}
				/>
				</Provider>
			</Router>);
	//console.log("SurveyStar----",SurveyStar.instance());
		SurveyStar.find('#surveyPromptForm').simulate('submit');
		expect(mockCallBack.mock.calls.length).toEqual(0);
		SurveyStar.find('RadioGroup').debug();
		console.log("SurveyStar.find('RadioGroup').debug()", SurveyStar.find('promptModal').debug())
		expect(mockCallBack.mock.calls.length).toEqual(0);
		//Survey1.find('RadioGroup').simulate('change',event);				
	}, 60000)
});

describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const surveyData = data;
	test('creates  when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson`;
		const dispatch1 = {};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_SURVEY_DATA_BEGIN },
			{
				type: types.FETCH_SURVEY_DATA_SUCCESS, payload: {
					surveyData
				}
			}
		];
		const store = mockStore({});
		expect(actions.readSurveyJSONData(jest.fn(), langId)).toMatchObject(expectedActions);
		/* return store.dispatch(actions.(jest.fn(), langId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		}); */

	}, 60000);

});


/* Reducers checking for surveyListReducer*/
describe('Reducers checking for surveyListReducer', () => {
	it('should return the initial state', () => {
		expect(surveyListReducer(reducerObject, {})).toEqual(initialState.surveyListReducer);
	}, 60000);

	it('should handle FETCH_SURVEY_DATA_BEGIN', () => {
		expect(
			surveyListReducer({}, {
				type: types.FETCH_SURVEY_DATA_BEGIN
			})
		).toMatchObject(
			{
				surveyPageData: {},
				error: false,
				loading: true

			}
		);
	}, 60000);
	it('should handle FETCH_SURVEY_DATA_SUCCESS', () => {
		expect(
			surveyListReducer({}, {
				type: types.FETCH_SURVEY_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				surveyPageData: 'my test'
			}
		);
	}, 60000);
	it('should handle FETCH_SURVEY_DATA_FAILURE', () => {
		expect(
			surveyListReducer({}, {
				type: types.FETCH_SURVEY_DATA_FAILURE,
				payload: {
					error: true
				}
			})
		).toMatchObject(
			{
				surveyPageData: {},
				error: true,
				loading: false
			}
		);
	}, 60000);



});



