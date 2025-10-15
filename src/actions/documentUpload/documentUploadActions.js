/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * document Upload page.

 */

import CONFIG from '../../config/index';
import {
	uploadDocumentScanResultService,
	documentUploadService,
	personListService,
	uploadToSubmitService,
	viewDocumentService,
	deleteDocumentService,
	uploadToSubmitSaveService
} from './documentUploadService';
import {
	FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN,
	FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS,
	FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE,
	FETCH_PERSON_LIST_DATA_BEGIN,
	FETCH_PERSON_LIST_DATA_SUCCESS,
	FETCH_PERSON_LIST_DATA_FAILURE,
	UPLOAD_TO_SUBMIT_BEGIN,
	UPLOAD_TO_SUBMIT_SET_LANGUAGE,
	UPLOAD_TO_SUBMIT_SUCCESS,
	UPLOAD_TO_SUBMIT_FAILURE,
	SET_UPLOAD_DATA_VALUE,
	FILE_VIEW_BEGIN,
	FILE_VIEW_SUCCESS,
	FILE_VIEW_FAILURE,
	DELETE_DOCUMENT_BEGIN,
	DELETE_DOCUMENT_SUCCESS,
	DELETE_DOCUMENT_FAILURE,
	UPLOAD_TO_SUBMIT_SAVE_BEGIN,
	UPLOAD_TO_SUBMIT_SAVE_SUCCESS,
	UPLOAD_TO_SAVE_SUBMIT_FAILURE,
	UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN,
	UPLOAD_DOCUMENT_SCAN_RESULT_SUCCESS,
	UPLOAD_DOCUMENT_SCAN_RESULT_FAILURE,
	SET_DASHBOARD_BANNER_TEXT_DATA,
	RESET_DOCUMENT_UPLOAD
} from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import Storage from '../../utils/storage';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill"
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill';

// Start fetching the data.
export const fetchDocumentUploadPageDataBegin = () => ({
	type: FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN
});

// Data fetching the successful.
export const fetchDocumentUploadPageDataSuccess = docUploadPageData => ({
	type: FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS,
	payload: { docUploadPageData }
});

// Data fetching the failed.
export const fetchDocumentUploadPageDataFailure = error => ({
	type: FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE,
	payload: { error }
});

let attempt = 0;
const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
export const fetchDocumentUploadPageData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchDocumentUploadPageDataBegin());
		return new Promise(resolve => {
			// added below condition for refresh sceario after new token get update only service call will trigger
			/* istanbul ignore next */
			var interval = setIntervalPolyFill(() => {
				if (Storage.getItem('isFirstTime') === "false") {
			documentUploadService(languageId, stateId)
				.then(docUploadPageData => {
					dispatch(
						fetchDocumentUploadPageDataSuccess(docUploadPageData.data)
					);
					resolve();
					return docUploadPageData.data;
				})
				.catch(err => {
					/* istanbul ignore next */
					attempt++;
					/* istanbul ignore next */
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(fetchDocumentUploadPageData(languageId, stateId));
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						/* istanbul ignore next */
						dispatch(
							fetchDocumentUploadPageDataFailure(ERROR_MESSAGES[languageId])
						);
						logErrorService(err)
					}
				});
				clearIntervalPolyFill(interval);
			}
		}, 1000);	
		});
	};
};
/*************************************************************************** */
// Reset the reducer
export const resetDocumentUploadSubmitData = () => ({
	type: RESET_SUBMIT_DOCUMENT_UPLOAD_DATA
});

/*************************************************************************** */
// Reset the reducer
export const resetDocumentUploadData = () => ({
	type: RESET_DOCUMENT_UPLOAD
});

/*********************************************************************** */

// Start fetching the data.
export const fetchPersonDataBegin = () => ({
	type: FETCH_PERSON_LIST_DATA_BEGIN
});

// Data fetching the successful.
export const fetchPersonDataSuccess = (data, trackingId) => ({
	type: FETCH_PERSON_LIST_DATA_SUCCESS,
	payload: {
		data,
		trackingId
	}
});

// Data fetching the failed.
export const fetchPersonDataFailure = error => ({
	type: FETCH_PERSON_LIST_DATA_FAILURE,
	payload: { error }
});

export const fetchPersonList = function(languageId) {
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
						/* istanbul ignore next */
						dispatch(fetchPersonDataFailure(resData.message));
					}
					resolve(resData);
					return resData;
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(fetchPersonDataFailure(ERROR_MESSAGES[languageId]));
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};

/***************************upload to submit **************************************/
export const uploadToSubmitDataBegin = () => ({
	type: UPLOAD_TO_SUBMIT_BEGIN
});

export const uploadToSubmitSetLanguageData = (DocumentsToUploadTable) => ({
	type: UPLOAD_TO_SUBMIT_SET_LANGUAGE,
	payload: { DocumentsToUploadTable }
});

// Data fetching the successful.
export const uploadToSubmitDataSuccess = data => ({
	type: UPLOAD_TO_SUBMIT_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const uploadToSubmitDataFailure = names => ({
	type: UPLOAD_TO_SUBMIT_FAILURE,
	payload: { names }
});

export const setUploadDataValue = (field, value) => dispatch => {
	return dispatch({
		type: SET_UPLOAD_DATA_VALUE,
		payload: { field, value }
	});
};
/* istanbul ignore next */
const getDocTypeByLang = (docType, DocumentsToUploadTable) => {
	const options =
		DocumentsToUploadTable && DocumentsToUploadTable.table.fields[2].options
			? DocumentsToUploadTable.table.fields[2].options
			: [];

	let docTypeLang = [];

	if (options && options.length) {
		docTypeLang = options.filter(option => {
			return docType === option.value;
		});
	}

	if (docTypeLang && docTypeLang.length > 0) {
		return docTypeLang[0].title;
	} else {
		return '';
	}
};

export const uploadToSubmitSetLanguage = function (DocumentsToUploadTable) {
	return dispatch => {
		dispatch(uploadToSubmitSetLanguageData(DocumentsToUploadTable));
	};
};
/* istanbul ignore next */
export const uploadToSubmitDataSave = function(
	languageId,
	uploadToSubmitMetaData,
	existingItems,
	DocumentsToUploadTable,
	fileNames,
	applicationId
) {
	return dispatch => {
		dispatch(uploadToSubmitDataBegin());
		return new Promise(resolve => {
			uploadToSubmitService(uploadToSubmitMetaData, applicationId)
				.then(resData => {
					if (resData && (resData.statusCode === 200 || resData.statusCode === 204) && resData.success) {
						const uploadedDocData = [];
						const multipartFileInfo = resData.data.multipartFileInfo;

						multipartFileInfo.length && multipartFileInfo.forEach((element) => {
							const item = element;
							item.id = element.documentId;
							item.programName = [];
							item.docType = getDocTypeByLang(element.documentType, DocumentsToUploadTable);
							uploadedDocData.push(item);
						});

						dispatch(uploadToSubmitDataSuccess(uploadedDocData));
					} else {
						dispatch(uploadToSubmitDataFailure(fileNames));
					}
					resolve(resData);
					if(resData) return resData.data;
					else return resData;
				})
				.catch((error) => {
					dispatch(uploadToSubmitDataFailure(fileNames));
				});
		});
	};
};

/*************************view the document****************************************/
export const viewDocumentBegin = () => ({
	type: FILE_VIEW_BEGIN
});

// Data fetching the successful.
export const viewDocumentSuccess = data => ({
	type: FILE_VIEW_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const viewDocumentFailure = error => ({
	type: FILE_VIEW_FAILURE,
	payload: { error }
});
/* istanbul ignore next */
export const viewDocument = function(documentId) {
	const languageId = Storage.getItem("defaultLangCode")
		? Storage.getItem("defaultLangCode")
		: "en";
	return dispatch => {
		return new Promise(resolve => {
			viewDocumentService(documentId)
				.then(resData => {
					if (+resData.statusCode === 200) {
						/* istanbul ignore next */
						dispatch(viewDocumentSuccess(resData.data.documentContents));
					} else {
						dispatch(viewDocumentFailure(ERROR_MESSAGES[languageId]));
					}
					resolve(resData.data.documentContents);
					return resData.data.documentContents;
				})
				.catch(err => {
					dispatch(viewDocumentFailure(ERROR_MESSAGES[languageId]));
					logErrorService(err)
				});
		});
	};
};

/*************************delete th document  in 2nd table****************************************/
export const deleteDocBegin = () => ({
	type: DELETE_DOCUMENT_BEGIN
});

// Data fetching the successful.
export const deleteDocSuccess = data => ({
	type: DELETE_DOCUMENT_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const deleteDocFailure = error => ({
	type: DELETE_DOCUMENT_FAILURE,
	payload: { error }
});

export const deleteDocument = function(documentId) {
	const languageId = Storage.getItem("defaultLangCode")
		? Storage.getItem("defaultLangCode")
		: "en";
	return dispatch => {
		return new Promise(resolve => {
			deleteDocumentService(documentId)
				.then(resData => {
					if (+resData.statusCode === 200) {
						/* istanbul ignore next */
						dispatch(deleteDocSuccess(documentId));
					} else {
						/* istanbul ignore next */
						dispatch(deleteDocFailure(ERROR_MESSAGES[languageId]));
					}
					resolve(resData);
					return resData;
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(deleteDocFailure(ERROR_MESSAGES[languageId]));
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};

/***************************submit documents **************************************/
export const uploadToSubmitSaveBegin = () => ({
	type: UPLOAD_TO_SUBMIT_SAVE_BEGIN
});

// Data fetching the successful.
export const uploadToSubmitSaveDataSuccess = data => ({
	type: UPLOAD_TO_SUBMIT_SAVE_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const uploadToSubmitSaveDataFailure = error => ({
	type: UPLOAD_TO_SAVE_SUBMIT_FAILURE,
	payload: { error }
});

export const uploadToSubmitSaveDataSave = function(uploadToSubmitData) {
	const languageId = Storage.getItem("defaultLangCode")
		? Storage.getItem("defaultLangCode")
		: "en";
	return dispatch => {
		dispatch(uploadToSubmitSaveBegin());
		return new Promise(resolve => {
			uploadToSubmitSaveService(uploadToSubmitData)
				.then(resData => {
					if (+resData.statusCode === 200) {
						/* istanbul ignore next */
						dispatch(uploadToSubmitSaveDataSuccess(resData.data));
					} else {
						/* istanbul ignore next */
						dispatch(uploadToSubmitSaveDataFailure(ERROR_MESSAGES[languageId]));
					}
					resolve(resData);
					return resData;
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(uploadToSubmitSaveDataFailure(ERROR_MESSAGES[languageId]));
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};

/***************************virus scan of documents **************************************/
export const uploadDocumentScanResultBegin = () => ({
	type: UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN
});

// Data fetching the successful.
export const uploadDocumentScanResultSuccess = data => ({
	type: UPLOAD_DOCUMENT_SCAN_RESULT_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const uploadDocumentScanResultFailure = error => ({
	type: UPLOAD_DOCUMENT_SCAN_RESULT_FAILURE,
	payload: { error }
});
/* istanbul ignore next */
export const uploadDocumentScanResult = (file) => {
	const languageId = Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : 'en';
	return dispatch => {
		dispatch(uploadDocumentScanResultBegin());
		return new Promise(resolve => {
			uploadDocumentScanResultService(file)
				.then(resData => {

					if (+resData.statusCode === 200 && resData.success) {

						dispatch(
							uploadDocumentScanResultSuccess(
								resData.data
							)
						);

					} else {
						dispatch(
							uploadDocumentScanResultFailure(
								ERROR_MESSAGES[languageId]
							)
						);
					}
					resolve(resData);
					return resData;
				})
				.catch(err => {
					dispatch(
						uploadDocumentScanResultFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					logErrorService(err)
				});
		});
	};
};

// Set Banner Content on Menu and Submenu Changes
export const setDashboardBannerTextData = data => ({
	type: SET_DASHBOARD_BANNER_TEXT_DATA,
	payload: { ...data }
});
