/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/**
 * Used to update the person list for document upload
 */

import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';
import getUserReducerKeys from '../userKeys';
import Storage from '../../utils/storage';

/* istanbul ignore next */
function setUploadDocType(options, uploadedDocDataTemp) {
	const tempDocObj = { ...uploadedDocDataTemp };
	for (const item of options) {
		if (item && item.value === uploadedDocDataTemp.documentType) {
			tempDocObj.docType = item.title;
			break;
		}
	}
	return tempDocObj;
}

export default function documentUploadReducer(state, action) {
	if (typeof state === 'undefined') {
		state = initialState.documentUploadReducer;
	}

	const {
		keyDocumentUploadPageData,
		keyUploadedDocData,
		keyUploadSubmitData,
		keyShowUploadModal,
		keyShowSubmitModal,
		keyPersonData,
		keyLoading,
		keyError,
		keyApiError,
		keyApiErrorMsg,
		keyShowSaveUploadError,
		keyFileNames,
		KeyUploadDocumentScanData
	} = getUserReducerKeys().documentUploadReducer;

	const prevUploadedDocData = state.uploadedDocData
		? state.uploadedDocData[keyUploadedDocData]
			? state.uploadedDocData[keyUploadedDocData]
			: []
		: [];

	switch (action.type) {
	case types.RESET_DOCUMENT_UPLOAD:
		/* istanbul ignore next */
		return {
			...state,
			documentUploadPageData: {
				...state.documentUploadPageData,
				[keyDocumentUploadPageData]: {}
			},
			personData: {
				...state.personData,
				[keyPersonData]: []
			},
			uploadedDocData: {
				...state.uploadedDocData,
				[keyUploadedDocData]: []
			},
			uploadSubmitData: {
				...state.uploadSubmitData,
				[keyUploadSubmitData]: []
			},
			loading: { ...state.loading, [keyLoading]: false },
			error: { ...state.error, [keyError]: null },
			apiError: { ...state.loading, [keyApiError]: false },
			apiErrorMsg: {
				...state.apiErrorMsg,
				[keyApiErrorMsg]: null
			},
			showUploadModal: {
				...state.showUploadModal,
				[keyShowUploadModal]: false
			},
			showSubmitModal: {
				...state.showSubmitModal,
				[keyShowSubmitModal]: false
			}
		};

	case types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			documentUploadPageData: {
				...state.documentUploadPageData,
				[keyDocumentUploadPageData]: action.payload
			}
		};

	case types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			error: { ...state.error, [keyError]: action.payload.error },
			documentUploadPageData: {
				...state.documentUploadPageData,
				[keyDocumentUploadPageData]: {}
			}
		};
	case types.FETCH_PERSON_LIST_DATA_SUCCESS:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			personData: {
				...state.personData,
				[keyPersonData]: action.payload
			}
		};
	case types.UPLOAD_TO_SUBMIT_SUCCESS:
		/* istanbul ignore next */
			const uploadedDocData = [...((action.payload.data).reverse()), ...prevUploadedDocData];
		/* istanbul ignore next */
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			showUploadModal: {
				...state.showUploadModal,
				[keyShowUploadModal]: true
			},
			uploadedDocData: {
				...state.uploadedDocData,
				[keyUploadedDocData]: uploadedDocData
			}
		};

	case types.FILE_VIEW_SUCCESS:
	case types.DELETE_DOCUMENT_SUCCESS:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false }
		};
	case types.UPLOAD_TO_SUBMIT_FAILURE:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			showSaveUploadError: {
				...state.showSaveUploadError,
				[keyShowSaveUploadError]: true
			},
			fileNames: {
				...state.fileNames,
				[keyFileNames]: action.payload.names
			}
		};
	case types.FILE_VIEW_FAILURE:
	case types.DELETE_DOCUMENT_FAILURE:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			error: { ...state.error, [keyError]: action.payload.error }
		};
	case types.FETCH_PERSON_LIST_DATA_FAILURE:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			error: { ...state.error, [keyError]: action.payload.error },
			personData: {
				...state.personData,
				[keyPersonData]: []
			}
		};

	case types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN:
	case types.FETCH_PERSON_LIST_DATA_BEGIN:
	case types.UPLOAD_TO_SUBMIT_BEGIN:
	case types.FILE_VIEW_BEGIN:
	case types.DELETE_DOCUMENT_BEGIN:
	case types.UPLOAD_TO_SUBMIT_SAVE_BEGIN:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: true },
			error: { ...state.error, [keyError]: null }
		};

	case types.UPLOAD_TO_SUBMIT_SAVE_SUCCESS:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			showSubmitModal: {
				...state.showSubmitModal,
				[keyShowSubmitModal]: true
			}
		};

	case types.UPLOAD_TO_SAVE_SUBMIT_FAILURE:
	case types.UPLOAD_DOCUMENT_SCAN_RESULT_FAILURE:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			apiErrorMsg: {
				...state.apiErrorMsg,
				[keyApiErrorMsg]: action.payload.error
			}
		};
	case types.UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			error: { ...state.error, [keyError]: null }
		};
	case types.UPLOAD_DOCUMENT_SCAN_RESULT_SUCCESS:
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			uploadDocumentScanData: {
				...state.uploadDocumentScanData,
				[KeyUploadDocumentScanData]: action.payload
			}
		};

	case types.SET_UPLOAD_DATA_VALUE:
		/* istanbul ignore next */
		return {
			...state,
			[action.payload.field]: {
				...state[`${action.payload.field}`],
				[`${action.payload.field}_${Storage.getItem(
					'consumerAccountId'
				)}`]: action.payload.value
			}
			// [action.payload.field]: action.payload.value
		};

	case types.SET_UPLOAD_BANNER_TEXT_DATA:
		// Set banner text when switching menu and sub menu.
		return {
			...state,
			documentUploadPageData: {
				...state.documentUploadPageData,
				[keyDocumentUploadPageData]: {
					...state.documentUploadPageData[keyDocumentUploadPageData],
					docUploadPageData: {
						...state.documentUploadPageData[keyDocumentUploadPageData]
							.docUploadPageData,
						content: {
							...state.documentUploadPageData[keyDocumentUploadPageData]
								.docUploadPageData.content,
							banner: {
								...state.documentUploadPageData[keyDocumentUploadPageData]
									.docUploadPageData.content.banner,
								content: {
									...state.documentUploadPageData[keyDocumentUploadPageData]
										.docUploadPageData.content.banner.content,
									headline: {
										...state.documentUploadPageData[keyDocumentUploadPageData]
											.docUploadPageData.content.banner.content.paragraph,
										text: action.payload.headline
									},
									paragraph: {
										...state.documentUploadPageData[keyDocumentUploadPageData]
											.docUploadPageData.content.banner.content.paragraph,
										text: action.payload.text
									}
								}
							}
						}
					}
				}
			}
		};

	case types.UPLOAD_TO_SUBMIT_SET_LANGUAGE:
		/* istanbul ignore next */
		const uploadedDocDataTemp = { ...state.uploadedDocData };
		/* istanbul ignore next */
		const uploadedDoc = [];
		/* istanbul ignore next */
		const options = action.payload.DocumentsToUploadTable.table.fields[2].options;
		/* istanbul ignore next */
		for (const documentIndex in uploadedDocDataTemp[keyUploadedDocData]) {
			if (uploadedDocDataTemp[keyUploadedDocData].hasOwnProperty(documentIndex)) {
				uploadedDoc.push({ ...(setUploadDocType(options, uploadedDocDataTemp[keyUploadedDocData][documentIndex])) });
				// uploadedDoc = setUploadDocType(options, uploadedDocDataTemp, uploadedDoc, keyUploadedDocData);
			}
		}
		/* istanbul ignore next */
		return {
			...state,
			loading: { ...state.loading, [keyLoading]: false },
			showUploadModal: {
				...state.showUploadModal,
				[keyShowUploadModal]: false
			},
			uploadedDocData: {
				...state.uploadedDocData,
				[keyUploadedDocData]: uploadedDoc
			}
		};

	default:
		return state;
	}
}

