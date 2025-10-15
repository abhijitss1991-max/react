import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import * as actions from '../actions/loader/loaderActions';
import * as types from '../actions/actionTypes';
import loaderReducer from '../reducers/loader/loaderReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

//Actions test for loader
describe('Actions test for loader',() => {
	// Actions for fetch Config JSon
	it('should create an action to fetch config data success', () => {
		const expectedAction = {
			type: types.SET_LOADER_TEXT,
			payload: {
				text: 'test'
			}
		};
		expect(actions.setLoaderText('test')).toMatchObject(expectedAction);
	},60000);
});

//Reducers Checking for loader
describe('Reducers checking for loader',() => {
it('should handle SET_LOADER_TEXT', () => {
    expect(
        loaderReducer({}, {
            type: types.SET_LOADER_TEXT,
            payload: {
                text: 'my test'
            }
        })
    ).toMatchObject(
        {
            text: 'my test'
        }
    );
},60000);
});