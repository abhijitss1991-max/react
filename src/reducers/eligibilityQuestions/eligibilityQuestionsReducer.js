
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Used to update the page wise eligibility questions,
 * answers, validation errors and user progress.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function eligibilityQuestionsReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.eligibilityQuestionsReducer
	}

	switch (action.type) {

	case types.FETCH_ELIGIBILITY_QUESTIONS_DATA_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.FETCH_ELIGIBILITY_QUESTIONS_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server
		return {
			...state,
			loading: false,
			pageData: action.payload
		};

	case types.FETCH_ELIGIBILITY_QUESTIONS_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items
		// to display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			pageData: {}
		};

	case types.SET_ANSWER_DATA:

		return {
			...state,
			questionsAnsJson: {
				...state.questionsAnsJson,
				...action.payload
			}
		};

	case types.SET_ERROR_DATA:

		return {
			...state,
			questionsErrorJson: {
				...state.questionsErrorJson,
				...action.payload
			}
		};

	case types.SET_PROGRESS_DATA:

		return {
			...state,
			progress: action.payload.progress
		};
	case types.SET_CURRENT_PAGE_POSITION_DATA:

		return {
			...state,
			curPagePosition: action.payload.curPagePosition
		};

	case types.SET_CURRENT_PAGE_SIZE_DATA:

		return {
			...state,
			curPageSize: action.payload.curPageSize
		};
	case types.SET_IS_INIT_ANSWER_DATA:

		return {
			...state,
			isInitAnswer: action.payload.isInitAnswer
		};
	case types.SET_BANNER_TEXT_DATA:
		return {
			...state,
			pageData: {
				...state.pageData,
				data: {
					...state.pageData.data,
					content: {
						...state.pageData.data.content,
						banner: {
							...state.pageData.data.content.banner,
							content: {
								...state.pageData.data.content.banner.content,
								headline: {
									...state.pageData.data
										.content.banner.content.paragraph,
									text: action.payload.headline
								},
								paragraph: {
									...state.pageData.data
										.content.banner.content.paragraph,
									text: action.payload.text
								}
							}
						}
					}
				}
			}
		};

	case types.RESET_ALL_QUESTION_DATA:
		return initialState.eligibilityQuestionsReducer;

	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
