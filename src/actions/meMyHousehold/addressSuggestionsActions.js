/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * Gets the address suggestions for the address given by user.
 */

import {
    addressSuggestionsService
} from './addressSuggestionsService';
import * as types from '../actionTypes';

// Start fetching the data.
export const fetchAddressSuggestionsDataBegin = () => ({
    type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_BEGIN
});

// Data fetching the successful.
export const fetchAddressSuggestionsDataSuccess =
	addressSuggestionsData => ({
	    type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_SUCCESS,
	    payload: { addressSuggestionsData }
	});

// Data fetching the failed.
export const fetchAddressSuggestionsDataFailure = error => ({
    type: types.FETCH_ADDRESS_SUGGESTIONS_DATA_FAILURE,
    payload: { error }
});

export const fetchAddressSuggestionsData = function (userInputAddress) {
    return dispatch => {
        dispatch(fetchAddressSuggestionsDataBegin());
        return addressSuggestionsService(userInputAddress)
            .then(addressSuggestionsData => {
                if (addressSuggestionsData.statusCode !== 200) {
                    dispatch(
                        fetchAddressSuggestionsDataFailure(
                            'Error while fetching data.'
                        )
                    );
                } else {
                    dispatch(
                        fetchAddressSuggestionsDataSuccess(
                            addressSuggestionsData
                        )
                    );
                    return addressSuggestionsData;
                }
            })
            .catch(() => {
                dispatch(
                    fetchAddressSuggestionsDataFailure(
                        'Error while fetching data.'
                    )
                );
            });
    };
};
