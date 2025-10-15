import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import * as types from '../actions/actionTypes';
import renewalIntroductionReducer from '../reducers/renewalProgram/renewalProgramReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import expect from 'expect';



Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let reportChangesData = {};
/*****Service */

jest.mock('axios');


describe('Reducers checking for report changes',() => {
	it('should return the initial state', () => {
		expect(renewalIntroductionReducer(undefined, {})).toEqual(initialState.renewalIntroductionReducer);
	},60000);

	it('should handle FETCH_RENEWAL_INTRODUCTION_DATA_BEGIN', () => {
		expect(
			renewalIntroductionReducer({}, {
				type: types.FETCH_RENEWAL_INTRODUCTION_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
                error: null
			}
		);
	},60000);
	it('should handle FETCH_RENEWAL_INTRODUCTION_DATA_SUCCESS', () => {
		expect(
			renewalIntroductionReducer({}, {
				type: types.FETCH_RENEWAL_INTRODUCTION_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
                loading: false,
				renewalIntroductionData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_RENEWAL_INTRODUCTION_DATA_FAILURE', () => {
		expect(
			renewalIntroductionReducer({}, {
				type: types.FETCH_RENEWAL_INTRODUCTION_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				renewalIntroductionData: {},
				error: 'my test error'
			}
		);
	},60000);

});