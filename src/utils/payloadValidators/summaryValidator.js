
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Validates screening result service
 * payload for the summary page.
 */

import {
	DATASET,
	ELIGIBILITY_RESULT_STATUS
} from '../../resources/data/eligibilityResultDataSet';

export const validateEligibilitySummaryPayload = (
	eligibilitySummaryPayload,
	eligibilityProgressStatus
) => {
	let valid = true;
	for (const dataItem in DATASET) {
		if (!(dataItem in eligibilitySummaryPayload)) {
			valid = false;
			break;
		}
	}
	return valid &&
    eligibilityProgressStatus === ELIGIBILITY_RESULT_STATUS.inSummary;
};
