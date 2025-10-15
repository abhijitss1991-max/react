
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Validates screening result service
 * payload for the screening result page.
 * Validates the progress of questinnaire
 * section.
 */

import {
	DATASET,
	ELIGIBILITY_RESULT_STATUS
} from '../../resources/data/eligibilityResultDataSet';

export const validateEligibilityResultPayload = (
	eligibilityResultPayload,
	eligibilityProgressStatus
) => {
	let valid = true;
	for (const dataItem in DATASET) {
		if (!(dataItem in eligibilityResultPayload)) {
			valid = false;
			break;
		}
	}
	return valid &&
		eligibilityProgressStatus === ELIGIBILITY_RESULT_STATUS.inResult;
};

// Converts the screening result service
// payload to proper data type.
export const convertEligibilityResultPayload = (
	eligibilityResultPayload
) => {
	const convertedEligibilityResultPayload = { ...eligibilityResultPayload };
	for (const payloadItem in convertedEligibilityResultPayload) {
		if (DATASET[payloadItem].type === 'number') {
			convertedEligibilityResultPayload[payloadItem] =
				+convertedEligibilityResultPayload[payloadItem];
		} else if (DATASET[payloadItem].type === 'boolean') {
			if (
				convertedEligibilityResultPayload[payloadItem]
					.toLowerCase() === 'yes'
			) {
				convertedEligibilityResultPayload[payloadItem] = true;
			} else {
				convertedEligibilityResultPayload[payloadItem] = false;
			}
		} else {
			convertedEligibilityResultPayload[payloadItem] = false;
		}
	}

	return convertedEligibilityResultPayload;
};
