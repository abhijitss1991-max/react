import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { sendDocumentToJsonService, personListService, searchDocumentService } from './sendDocumentStateService';
import CONFIG from '../../config';
import * as types from '../actionTypes';
import Storage from '../../utils/storage';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill'
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill';

// Start fetching the data.
export const fetchSendDocumentPageDataBegin = () => ({
	type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_BEGIN
});

// Data fetching the successful.
export const fetchSendDocumentPageDataSuccess = sendDocPageData => ({
	type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_SUCCESS,
	payload: { ...sendDocPageData }
});

// Data fetching the failed.
export const fetchSendDocumentDataFailure = error => ({
	type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_FAILURE,
	payload: { error }
});

// Start fetching the data.
export const fetchPersonDataBegin = () => ({
	type: types.FETCH_DOC_PERSON_LIST_DATA_BEGIN
});
// Start 

export const setSendSubmitDataValue = (field, value) => dispatch => {
	return dispatch({
		type: types.SET_SEND_SUBMIT_DATA_VALUE,
		payload: { field, value }
	});
};
// Start fetching the data.
export const ResetSendDocData = () => ({
	type: types.RESET_SEND_DOC_TO_STATE_DATA
});

export const ResetSendDocUploadData = () => ({
	type: types.RESET_SEND_DOC_TO_STATE_UPLOAD_DATA
});

// Data fetching the successful.
export const fetchPersonDataSuccess = (data, trackingId) => ({
	type: types.FETCH_DOC_PERSON_LIST_DATA_SUCCESS,
	payload: {
		data,
		trackingId
	}
});

// Data fetching the failed.
export const fetchPersonDataFailure = error => ({
	type: types.FETCH_DOC_PERSON_LIST_DATA_FAILURE,
	payload: { error }
});

// Start fetching the data.
export const searchDocumentDataBegin = () => ({
	type: types.SEARCH_DOCUMENT_DATA_BEGIN
});

// Data fetching the successful.
export const searchDocumentDataSuccess = (data) => ({
	type: types.SEARCH_DOCUMENT_DATA_SUCCESS,
	payload: [
		...data
	]
});

// Data fetching the failed.
export const searchDocumentDataFailure = error => ({
	type: types.SEARCH_DOCUMENT_DATA_FAILURE,
	payload: { error }
});

// Set dcoument data
export const setSearchDocumentDataBegin = () => ({
	type: types.SET_SEND_DOC_DATA_VALUE_BEGIN
});

/* istanbul ignore next */
// Set Banner Content on Menu and Submenu Changes
export const setDashboardBannerTextData = data => ({
	type: types.SET_SENDDOC_DASHBOARD_BANNER_TEXT_DATA,
	payload: { ...data }
});

export const setSendDocDataValue = (field, value) => dispatch => {
	dispatch(setSearchDocumentDataBegin());
	return dispatch({
		type: types.SET_SEND_DOC_DATA_VALUE,
		payload: { field, value }
	});
};

export const fetchPersonList = function (languageId) {
	languageId = Storage.getItem("defaultLangCode")
		? Storage.getItem("defaultLangCode")
		: "en";

	return dispatch => {
		dispatch(fetchPersonDataBegin());
		return new Promise(resolve => {
			personListService()
				.then(resData => {
					if (+resData.statusCode === 200) {
						/* istanbul ignore next */
						dispatch(fetchPersonDataSuccess(resData.data.personsList, resData.data.trackingId));
					} else {
						dispatch(fetchPersonDataFailure(resData.message));
					}
					resolve(resData);
					return resData;
				})
				.catch(/* istanbul ignore next */() => {
					dispatch(fetchPersonDataFailure(ERROR_MESSAGES[languageId]));
				});
		});
	};
};


let attempt = 0;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
export const fetchSendDocumentPageData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchSendDocumentPageDataBegin());
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
					sendDocumentToJsonService(languageId, stateId)
						.then(sendDocPageData => {
							dispatch(
								fetchSendDocumentPageDataSuccess(sendDocPageData.data.data)
							);
							resolve(sendDocPageData.data.data);
							return sendDocPageData.data.data;
						})
						.catch(() => {
							attempt++;
							if (attempt < CONFIG.api.attemptAllowed) {
								/* istanbul ignore next */
								createSetTimeoutPolyFill(() => {
									dispatch(fetchSendDocumentPageData(languageId, stateId));
								}, CONFIG.api.attemptInterval);
							} else {
								attempt = 0;
								dispatch(
									fetchSendDocumentDataFailure(ERROR_MESSAGES[languageId])
								);
							}
						});
					clearIntervalPolyFill(interval);
				}
			}, 1000);
		});
	};
};
// Search Document
export const searchDocumentData = function (data) {
	let languageId = Storage.getItem("defaultLangCode")
		? Storage.getItem("defaultLangCode")
		: "en";
	return dispatch => {
		dispatch(searchDocumentDataBegin());
		return new Promise(resolve => {
			searchDocumentService(data)
				.then(resData => {
					//dispatch(searchDocumentDataSuccess(resData.documents.documents));
					if (+resData.statusCode === 200) {
						/* istanbul ignore next */
						let personDocData = resData.documents;
						personDocData = personDocData.map((docData) => {
							return {
								documentId: docData.documentId,
								documentType: docData.documentType,
								personName: docData.personName,
								uploadDate: docData.uploadedDate,
								sentDate: docData.sentDate,
								programName: docData.programName
							}
						});
						dispatch(searchDocumentDataSuccess(personDocData));
					} else {
						dispatch(searchDocumentDataFailure(resData.message));
					}
					resolve(resData);
					return resData;
				})
				.catch(/* istanbul ignore next */() => {
					dispatch(searchDocumentDataFailure(ERROR_MESSAGES[languageId]));
				});
		});
	};
};
