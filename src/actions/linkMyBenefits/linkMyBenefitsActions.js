import CONFIG from '../../config/index';
import { linkBenefitsService, linkBenefitsSave } from './linkMyBenefitsService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill';
import Storage from "../../utils/storage";


// Start fetching the data.
export const fetchLinkMyBenefitsDataBegin = () => ({
	type: types.FETCH_LINK_BENEFITS_DATA_BEGIN
});

// Data fetching the successful.
export const fetchLinkMyBenefitsDataSuccess = data => ({
	type: types.FETCH_LINK_BENEFITS_DATA_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const fetchLinkMyBenefitsDataFailure = error => ({
	type: types.FETCH_LINK_BENEFITS_DATA_FAILURE,
	payload: { error }
});

// Start saving the data.
export const saveLinkMyBenefitsDataBegin = () => ({
	type: types.SAVE_LINK_BENEFITS_DATA_BEGIN
});

// Data saving the successful.
export const saveLinkMyBenefitsDataSuccess = data => ({
	type: types.SAVE_LINK_BENEFITS_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const saveLinkMyBenefitsDataFailure = error => ({
	type: types.SAVE_LINK_BENEFITS_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const validateLinkMyBenefitsDataInvalid = data => ({
	type: types.VALIDATE_LINK_BENEFITS_DATA_INVALID,
	payload: { data }
});


let attempt = 0;
export const fetchLinkMyBenefitsData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
	return dispatch => {
		dispatch(fetchLinkMyBenefitsDataBegin());
		return new Promise(resolve => {
			// added setInteraval to take the updated token  after refresh token call on auth file
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime')==="false") {
				linkBenefitsService(languageId, stateId)
				.then(signupData => {
					dispatch(
						fetchLinkMyBenefitsDataSuccess(
							signupData.data
						)
					);
					resolve();
					return signupData.data;
				})
				.catch(err => {
					attempt++;
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								fetchLinkMyBenefitsData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						dispatch(
							fetchLinkMyBenefitsDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				})
				.finally(() => {});
                 clearIntervalPolyFill(interval);
			}
			},1000);
		     	
		});
	};
};

export const saveLinkMyBenefitsData = function (languageId, linkMyBenefitsData) {
	return dispatch => {
		//dispatch(saveLinkMyBenefitsDataBegin());
		return new Promise(resolve => {
			linkBenefitsSave(linkMyBenefitsData)
				.then(resData => {
					// if(+resData.statusCode === 200  && resData.success){
					// 	/* istanbul ignore  next */
					// 	// dispatch(
					// 	// 	saveLinkMyBenefitsDataSuccess(
					// 	// 		resData
					// 	// 	)
					// 	// );
					// }else{
					// 	// dispatch(
					// 	// 	validateLinkMyBenefitsDataInvalid(
					// 	// 		resData
					// 	// 	)
					// 	// );
					// }
					resolve(resData);
					return resData;
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(
						saveLinkMyBenefitsDataFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};
