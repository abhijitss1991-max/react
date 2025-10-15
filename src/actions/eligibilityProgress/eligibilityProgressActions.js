
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Tracks the progress of the eligibility questions
 * as user moves from question section to summary
 * to result screen.
 */

import { SET_ELIGIBILITY_PROGRESS_STATUS } from '../actionTypes';

// Sets the progress according to questionaire screen.
export const setEligibilityProgressStatus = eligibilityProgressStatus => ({
	type: SET_ELIGIBILITY_PROGRESS_STATUS,
	payload: { eligibilityProgressStatus }
});

// Action creator
export const setEligibilityProgressStatusAction = eligibilityProgressStatus => {
	return dispatch => {
		dispatch(setEligibilityProgressStatus(eligibilityProgressStatus));
	};
};
