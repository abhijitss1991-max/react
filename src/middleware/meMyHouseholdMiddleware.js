
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Sets the page wise banner text on Me and My Household application.
 */

import * as types from '../actions/actionTypes';

export const meMyHouseholdMiddleware =
	function () {
		return next => {
			return action => {
				if (
					action.type === types
						.FETCH_ME_MY_HOUSEHOLD_DATA_SUCCESS
				) {
					action.payload.meMyHouseholdData.content.banner.content.headline.text = action.payload.meMyHouseholdData.content.main.content.pages[0].banner.content.text;
					action.payload.meMyHouseholdData.content.banner.config.bannerImage.url = action.payload.meMyHouseholdData.content.main.content.pages[0].banner.url;
				}
				return next(action);
			};
		};
	};
