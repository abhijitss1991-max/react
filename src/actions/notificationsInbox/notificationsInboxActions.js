import CONFIG from '../../config/index';
import { fectchNotificationsInbox, 
	readNotificationJSONService, 
	downloadAttachmentScanResultService, 
	fectchNotificationsAttachment } from './notificationsInboxService';
import * as types from '../actionTypes';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import { logErrorService } from "../../errorNodeLogService";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';

// Start saving the data.
export const fetchNotificationsInboxDataBegin = () => ({
	type: types.FETCH_NOTIFICATIONS_INBOX_DATA_BEGIN
});

// Data saving the successful.
export const fetchNotificationsInboxDataSuccess = data => ({
	type: types.FETCH_NOTIFICATIONS_INBOX_DATA_SUCCESS,
	payload: { data }
});

// Data saving the failed.
export const fetchNotificationsInboxDataFailure = error => ({
	type: types.FETCH_NOTIFICATIONS_INBOX_DATA_FAILURE,
	payload: { error }
});
// Data saving the invalid.
export const fetchNotificationsInboxDataInvalid = data => ({
	type: types.FETCH_NOTIFICATIONS_INBOX_DATA_INVALID,
	payload: { data }
});

let attempt = 0;
export const readNotificationJSONData = function (
	languageId = CONFIG.defaultLang,
	stateId = CONFIG.defaultState
) {
	return dispatch => {
		dispatch(fetchNotificationsInboxDataBegin());
		return new Promise(resolve => {
			readNotificationJSONService(languageId, stateId)
				.then(jsonData => {
					dispatch(
						fetchNotificationsInboxDataSuccess(
							jsonData.data
						)
					);
					resolve(jsonData.data);
					
				})
				.catch(err => {
					/* istanbul ignore next */
					attempt++;
					/* istanbul ignore next */
					if (attempt < CONFIG.api.attemptAllowed) {
						createSetTimeoutPolyFill(() => {
							dispatch(
								readNotificationJSONData(
									languageId,
									stateId
								)
							);
						}, CONFIG.api.attemptInterval);
					} else {
						attempt = 0;
						/* istanbul ignore next */
						dispatch(
							fetchNotificationsInboxDataFailure(
								ERROR_MESSAGES[languageId]
							)
						);
						logErrorService(err)
					}
				});
		});
	};
};
export const fectchNotificationsInboxData = function (notificationData) {
	return dispatch => {
		return new Promise(resolve => {
			fectchNotificationsInbox(notificationData)
				.then(resData => {
					if(resData.statusCode === 200){
						resolve(resData.body);
						dispatch({ type: types.GET_NOTIFICATION_LIST, payload: resData.body });
					}/* istanbul ignore next */ else{
						dispatch(
							fetchNotificationsInboxDataFailure(
								ERROR_MESSAGES["en"]
							)
						);
					}
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(
						fetchNotificationsInboxDataFailure(
							ERROR_MESSAGES["en"]
						)
					);
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};

export const fectchNotificationsAttachmentData = (attachmentData) => {
	return dispatch => {
		return new Promise(resolve => {
			fectchNotificationsAttachment(attachmentData)
				.then(resData => {
					
					if(resData.statusCode === 200){
						resolve(resData.body);
						dispatch({ type: types.GET_ATTACHMENT_DETAILS, payload: resData.body });
					}else{
						/* istanbul ignore next */
						dispatch(
							fetchNotificationsInboxDataFailure(
								ERROR_MESSAGES["en"]
							)
						);
					}
				})
				.catch(err => {
					/* istanbul ignore next */
					dispatch(
						fetchNotificationsInboxDataFailure(
							ERROR_MESSAGES["en"]
						)
					);
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};

/********************************Attachment scan************************************/
export const uploadDocumentScanResultBegin = () => ({
	type: types.UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN
});

// Data fetching the successful.
export const uploadDocumentScanResultSuccess = data => ({
	type: types.UPLOAD_DOCUMENT_SCAN_RESULT_SUCCESS,
	payload: { data }
});

// Data fetching the failed.
export const uploadDocumentScanResultFailure = error => ({
	type: types.UPLOAD_DOCUMENT_SCAN_RESULT_FAILURE,
	payload: { error }
});
export const downloadAttachmentScanResult = (file) => {
	const languageId = CONFIG.defaultLang;
	return dispatch => {
		dispatch(uploadDocumentScanResultBegin());
		return new Promise(resolve => {
			downloadAttachmentScanResultService(file)
				.then(resData => {
					/* istanbul ignore next */
					if (+resData.statusCode === 200 && resData.success) {
						/* istanbul ignore next */
						dispatch(
							uploadDocumentScanResultSuccess(
								resData.data
							)
						);

					} else {
						/* istanbul ignore next */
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
					/* istanbul ignore next */
					dispatch(
						uploadDocumentScanResultFailure(
							ERROR_MESSAGES[languageId]
						)
					);
					/* istanbul ignore next */
					logErrorService(err)
				});
		});
	};
};
