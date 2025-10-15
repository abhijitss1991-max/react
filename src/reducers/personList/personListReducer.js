/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Used to set and reset person list array
 */

import Storage from '../../utils/storage';
import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function personListReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.personListReducer;
	}
	/* istanbul ignore next */
	switch (action.type) {

	case types.SET_PERSON_LIST:
		// Set person list user wise
		return {
			...state,
			persons: {
				...state.persons,
				[`user_${Storage.getItem('consumerAccountId')}`]: action.payload.persons
			}
		};

	case types.RESET_PERSON_LIST:
		// Reset person list to blank array
		return {
			persons: {}
		};

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
