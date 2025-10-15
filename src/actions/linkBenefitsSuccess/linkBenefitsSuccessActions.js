import CONFIG from '../../config/index';
import { linkBenefitsSuccessService } from './linkBenefitsSuccessService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill';
import Storage from "../../utils/storage";

// Start fetching the data.
export const fetchLinkBenefitsSuccessDataBegin = () => ({
	type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_BEGIN
});

// Data fetching the successful.
export const fetchLinkBenefitsSuccessDataSuccess = data => ({
	type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchLinkBenefitsSuccessDataFailure = error => ({
	type: types.FETCH_LINK_BENEFITS_SUCCESS_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
export const fetchLinkBenefitsSuccessData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchLinkBenefitsSuccessDataBegin());
		return new Promise(resolve => {
			// added setInteraval to take the updated token  after refresh token call on auth file
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime')==="false") {
			linkBenefitsSuccessService(languageId, stateId)
				.then(signupData => {
					dispatch(
						fetchLinkBenefitsSuccessDataSuccess(
							signupData.data
						)
					);
					resolve();
					return signupData.data;
				})
				.catch(err => {
					/* istanbul ignore next */
					attempt++;
					/* istanbul ignore next */
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchLinkBenefitsSuccessData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						/* istanbul ignore next */
						dispatch(
							fetchLinkBenefitsSuccessFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
				clearIntervalPolyFill(interval);
			}
			},1000);
		});
	};
};


