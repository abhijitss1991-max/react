
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Used to update the eligibility question progress
 * of user.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function eligibilityProgressStatusReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.eligibilityProgressStatusReducer
	}

	switch (action.type) {
	case types.SET_ELIGIBILITY_PROGRESS_STATUS:
		/* istanbul ignore next */
		return action.payload;
	default:
		return state;
	}
}
