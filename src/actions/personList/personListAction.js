/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Gets the create account and form field data
 */

import * as types from '../actionTypes';

// Set person list
export const setPersonList = (persons) => ({
	type: types.SET_PERSON_LIST,
	payload: {
		persons: persons
	}
});

// Reset person list
export const resetPersonList = () => ({
	type: types.RESET_PERSON_LIST,
	payload: {
		persons: []
	}
});

export const setPersonListData = function (persons) {
	return dispatch => {
		dispatch(setPersonList(persons));
	};
};

export const resetPersonListData = function () {
	return dispatch => {
		dispatch(resetPersonList());
	};
};
