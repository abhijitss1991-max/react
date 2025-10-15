import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import { loginService } from '../actions/login/loginService';
import PlanSelectionComponent from '../components/planSelection/planSelectionComponent';
import PlansBenefits from '../components/planSelection/plansBenefits';
import PlanCard from '../components/planSelection/planCard';
import BenefitsList from '../components/planSelection/benefitsList';
import PlanSlider from '../components/planSelection/planslider';
import PlansMemeber from '../components/planSelection/plansMember';
import SelectedBenefits from '../components/planSelection/selectedBenefits';
import * as actions from '../actions/planSelection/plansAndProviderActions';
import * as types from '../actions/actionTypes';
import loginReducer from '../reducers/login/loginReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import {shallow} from 'enzyme'
import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import {submitAppealService} from '../actions/appealGrievances/appealGrievancesService';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let planSelectionLabelData = {};
const reducerObject = {
	"error": null,
  	"loading": false,
  	"benefitsForPlanAndProviderSelection": [],
	"helthcareBenefitsData" : {},
	"planProviderDashboardJsonData": {},
}
const reducerObjectPlanSelectionReducer = {
		"planSelectionData": {},
		"storeBenefits": {},
		"storePlan": {},
		"storeComparePlan": {},
		"planDetailsData": {},
		"storeSliderStatus": {},
		"loading": false,
		"error": null
}
/*****Service */

jest.mock('axios');


describe('appealGrievances Services : ', () => {
    test('Fetch the label JSON Service', async () => {
		let	appealGrievancesData = mockdata.appealGrievances;
	    axios.post.mockResolvedValue(appealGrievancesData);
		await submitAppealService(languageId, stateId).then(res => {
			expect(appealGrievancesData.data).toEqual(res)
			appealGrievancesData = res;
		})
       
    })
}); 




