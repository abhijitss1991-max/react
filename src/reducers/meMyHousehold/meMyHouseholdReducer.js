/* Copyright (C) Conduent Inc. - All Rights Reserved
* Unauthorized copying of this file, via any medium is strictly prohibited
* Proprietary and confidential
* Written by Inadev Corporation, September 2019.
*/

/**
 * Used to update the json configuration
 * for the Me and my Household page.
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function meMyHouseholdReducer(
	state,
	action
) {

	if (typeof state === 'undefined') {
		state = initialState.meMyHouseholdReducer
	}

	switch (action.type) { 

	case types.FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server.
		return {
			...state,
			loading: false,
			meMyHouseholdData: action.payload
		};

	case types.FETCH_ME_MY_HOUSEHOLD_DATA_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			meMyHouseholdData: {}
		}; 

	case types.SAVE_APPLICATION_AS_DRAFT_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server.
		return {
			...state,
			loading: false,
			meMyHouseholdSavedData: action.payload,
			error: null
		};

	case types.SAVE_APPLICATION_AS_DRAFT_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			meMyHouseholdSavedData: {}
		}; 
		
	case types.FETCH_ME_MY_HOUSEHOLD_DATA_BEGIN:
	case types.SAVE_APPLICATION_AS_DRAFT_BEGIN:
	case types.SUBMIT_EXPEDITE_SNAP_APPLICATION_BEGIN:
		// Mark the state as "loading" so we
		// can show a spinner or something
		// Also, reset any errors. We're starting fresh.
		return {
			...state,
			loading: true,
			error: null
		};

	case types.SUBMIT_EXPEDITE_SNAP_APPLICATION_SUCCESS:
		// All done: set loading "false".
		// Also, replace the items with the
		// ones from the server.
		return {
			...state,
			loading: false,
			expediteSnapApplicationData: action.payload,
			error: null
		};

	case types.SUBMIT_EXPEDITE_SNAP_APPLICATION_FAILURE:
		// The request failed. It's done. So set loading to "false".
		// Save the error, so we can display it somewhere.
		// Since it failed, we don't have items to
		// display anymore, so set `items` empty.
		return {
			...state,
			loading: false,
			error: action.payload.error,
			expediteSnapApplicationData: null
		};

	case types.SET_BANNER_CONTENT:
		return {
			...state,
			loading: false,
			error: null,
			meMyHouseholdData: {
				...state.meMyHouseholdData,
				meMyHouseholdData: {
					...state.meMyHouseholdData.meMyHouseholdData,
					content: {
						...state.meMyHouseholdData.meMyHouseholdData.content,
						banner: {
							...state.meMyHouseholdData.meMyHouseholdData.content.banner,
							config: {
								...state.meMyHouseholdData.meMyHouseholdData.content.banner.config,
								bannerImage: {
									...state.meMyHouseholdData.meMyHouseholdData
										.content.banner.config.bannerImage,
									url: state.meMyHouseholdData.meMyHouseholdData.content.meMyhousehold.content.pages[action.payload.currentPageIndex].banner.url
								}
							},
							content: {
								...state.meMyHouseholdData.meMyHouseholdData.content.banner.content,
								headline: {
									...state.meMyHouseholdData.meMyHouseholdData
										.content.banner.content.headline,
									text: (action.payload.currentPageIndex === 9 || (action.payload.currentPageIndex > 0 && action.payload.currentPageIndex < 8)) ? state.meMyHouseholdData.meMyHouseholdData.content.meMyhousehold.content.pages[action.payload.currentPageIndex].banner.paragraph.text + ' ' + action.payload.personName : state.meMyHouseholdData.meMyHouseholdData.content.meMyhousehold.content.pages[action.payload.currentPageIndex].banner.paragraph.text
								}
							}
						}
					}
				}
			}
		};
	default:
		// ALWAYS have a default case in a reducer
		return state;
	}
}
