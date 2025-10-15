import React from "react";
import "../matchMedia.mock";
import { render } from "@testing-library/react";
import { documentUploadService,viewDocumentService } from "../actions/documentUpload/documentUploadService";
import CONFIG from "../config/index";
import { BrowserRouter as Router } from "react-router-dom";
import Adapter from "enzyme-adapter-react-16";
import { shallow } from "enzyme";
import Enzyme from "enzyme";
import * as actions from "../actions/documentUpload/documentUploadActions";
import * as types from "../actions/actionTypes";
import documentUploadReducer from "../reducers/documentUpload/documentUploadReducer";
import { initialState } from "../reducers/initialState";
import configureMockStore from "redux-mock-store";
import thunk from "redux-thunk";
import fetchMock from "fetch-mock";
import expect from "expect";
import axios from "axios";
import https from "https";

jest.mock("axios");

const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let documentUploadPageData = {};
let viewDocumentServiceData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

let data = require("./__mocks__/docUploadJson.json");

//documentUploadForm component render testing
describe("documentUploadForm component testing", () => {
	test("documentUploadPageData should not be null", async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		documentUploadPageData = await documentUploadService(languageId, stateId);
		//documentUploadPageData = data;
		expect(documentUploadPageData.statusCode).toBe(200);
		documentUploadPageData = documentUploadPageData.data;
		//console.log(documentUploadPageData);

		axios.post = jest.fn().mockResolvedValue(data);
		viewDocumentServiceData = await viewDocumentService("999");
		//paymentDetailsData = data;
		expect(viewDocumentServiceData.statusCode).toBe(200);
		viewDocumentServiceData = viewDocumentServiceData.data;
		expect(viewDocumentServiceData.config).not.toBeNull();
		expect(viewDocumentServiceData.content).not.toBeNull();
	}, 60000);
});

//Actions test for  documentUploadForm
describe("Actions test for documentUploadForm", () => {
	// Actions for fetch Config JSon
	it("should create an action to fetch config data begin", () => {
		const expectedAction = {
			type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN
		};
		expect(actions.fetchDocumentUploadPageDataBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to fetch config data success", () => {
		const expectedAction = {
			type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS,
			payload: {
				docUploadPageData: "test"
			}
		};
		expect(actions.fetchDocumentUploadPageDataSuccess("test")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetch config data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchDocumentUploadPageDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for PersonData
	it("should create an action to fetchPersonDataBegin", () => {
		const expectedAction = {
			type: types.FETCH_PERSON_LIST_DATA_BEGIN
		};
		expect(actions.fetchPersonDataBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to fetchPersonDataSuccess", () => {
		const expectedAction = {
			type: types.FETCH_PERSON_LIST_DATA_SUCCESS,
			payload: {
				data: "test"
			}
		};
		console.log(actions.fetchPersonDataSuccess("test", "id"));
		expect(actions.fetchPersonDataSuccess("test", "id")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetchPersonDataFailure error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.FETCH_PERSON_LIST_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchPersonDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for uploadToSubmitData
	it("should create an action to uploadToSubmitDataBegin", () => {
		const expectedAction = {
			type: types.UPLOAD_TO_SUBMIT_BEGIN
		};
		expect(actions.uploadToSubmitDataBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to uploadToSubmitDataSuccess", () => {
		const expectedAction = {
			type: types.UPLOAD_TO_SUBMIT_SUCCESS,
			payload: {
				data: "test"
			}
		};
		expect(actions.uploadToSubmitDataSuccess("test")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to uploadToSubmitDataFailure", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.UPLOAD_TO_SUBMIT_FAILURE,
			payload: {
				names: err
			}
		};
		expect(actions.uploadToSubmitDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for viewDocument
	it("should create an action to viewDocumentBegin", () => {
		const expectedAction = {
			type: types.FILE_VIEW_BEGIN
		};
		expect(actions.viewDocumentBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to viewDocumentSuccess", () => {
		const expectedAction = {
			type: types.FILE_VIEW_SUCCESS,
			payload: {
				data: "test"
			}
		};
		expect(actions.viewDocumentSuccess("test")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to viewDocumentFailure", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.FILE_VIEW_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.viewDocumentFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for deleteDoc
	it("should create an action to deleteDocBegin", () => {
		const expectedAction = {
			type: types.DELETE_DOCUMENT_BEGIN
		};
		expect(actions.deleteDocBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to deleteDocSuccess", () => {
		const expectedAction = {
			type: types.DELETE_DOCUMENT_SUCCESS,
			payload: {
				data: "test"
			}
		};
		expect(actions.deleteDocSuccess("test")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to deleteDocFailure", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.DELETE_DOCUMENT_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.deleteDocFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for uploadToSubmitSave
	it("should create an action to uploadToSubmitSaveBegin", () => {
		const expectedAction = {
			type: types.UPLOAD_TO_SUBMIT_SAVE_BEGIN
		};
		expect(actions.uploadToSubmitSaveBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to uploadToSubmitSaveDataSuccess", () => {
		const expectedAction = {
			type: types.UPLOAD_TO_SUBMIT_SAVE_SUCCESS,
			payload: {
				data: "test"
			}
		};
		expect(actions.uploadToSubmitSaveDataSuccess("test")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to uploadToSubmitSaveDataFailure", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.UPLOAD_TO_SAVE_SUBMIT_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.uploadToSubmitSaveDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	it("should create an action to setDashboardBannerTextData", () => {
		const expectedAction = {
			type: types.SET_DASHBOARD_BANNER_TEXT_DATA,
			payload: {}
		};
		expect(actions.setDashboardBannerTextData()).toMatchObject(expectedAction);
	}, 60000);

	it("should create an action to uploadToSubmitSetLanguageData", () => {
		const expectedAction = {
			type: types.UPLOAD_TO_SUBMIT_SET_LANGUAGE,
			payload: {
				DocumentsToUploadTable: "test"
			}
		};
		expect(actions.uploadToSubmitSetLanguageData("test")).toMatchObject(expectedAction);
	}, 60000);

	it("should create an action to resetDocumentUploadData", () => {
		const expectedAction = {
			type: types.RESET_DOCUMENT_UPLOAD
		};
		expect(actions.resetDocumentUploadData()).toEqual(expectedAction);
	}, 60000);
});

describe('fetching the labes', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	//const planProviderData  = planProviderReviewDetails;
	test('creates FETCH_PLAN_PROVIDER_REVIEW_JSON_SUCCESS when fetching data has been done', () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/document/getDocumentScanResult`;
		
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			 {
				statusCode: 200,
				success: true,
				data: 'do something'
			}			
		];
		const store = mockStore({});

		return store.dispatch(actions.uploadDocumentScanResult("<b>Appended text</b>")).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000); 

});

//Reducers Checking for documentUploadReducer
describe("Reducers checking for documentUploadReducer", () => {
	it("should return the initial state", () => {
		expect(documentUploadReducer(undefined, {})).toEqual(initialState.documentUploadReducer);
	}, 60000);

	it("should handle FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: true },
			error: { error_mockUserId: null }
		});
	}, 60000);
	it("should handle FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			documentUploadPageData: { documentUploadPageData_mockUserId: "my test" }
		});
	}, 60000);
	it("should handle FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			documentUploadPageData: { documentUploadPageData_mockUserId: {} },
			error: { error_mockUserId: "my test error" }
		});
	}, 60000);

	it("should handle FETCH_PERSON_LIST_DATA_BEGIN", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FETCH_PERSON_LIST_DATA_BEGIN
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: true },
			error: { error_mockUserId: null }
		});
	}, 60000);
	it("should handle FETCH_PERSON_LIST_DATA_SUCCESS", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FETCH_PERSON_LIST_DATA_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			personData: { personData_mockUserId: "my test" }
		});
	}, 60000);
	it("should handle FETCH_PERSON_LIST_DATA_FAILURE", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FETCH_PERSON_LIST_DATA_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			error: { error_mockUserId: "my test error" }
		});
	}, 60000);

	it("should handle UPLOAD_TO_SUBMIT_BEGIN", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.UPLOAD_TO_SUBMIT_BEGIN
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: true },
			error: { error_mockUserId: null }
		});
	}, 60000);
	// it('should handle UPLOAD_TO_SUBMIT_SUCCESS', () => {
	// 	expect(
	// 		documentUploadReducer({}, {
	// 			type: types.UPLOAD_TO_SUBMIT_SUCCESS,
	// 		})
	// 	).toMatchObject(
	// 		{
	// 			loading: false,
	// 			showUploadModal: true,
	// 			uploadedDocData: []
	// 		}
	// 	);
	// }, 60000);
	it("should handle UPLOAD_TO_SUBMIT_FAILURE", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.UPLOAD_TO_SUBMIT_FAILURE,
					payload: {}
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false }
		});
	}, 60000);

	it("should handle FILE_VIEW_BEGIN", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FILE_VIEW_BEGIN
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: true },
			error: { error_mockUserId: null }
		});
	}, 60000);
	it("should handle FILE_VIEW_SUCCESS", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FILE_VIEW_SUCCESS
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false }
		});
	}, 60000);
	it("should handle FILE_VIEW_FAILURE", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.FILE_VIEW_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			error: { error_mockUserId: "my test error" }
		});
	}, 60000);

	it("should handle DELETE_DOCUMENT_BEGIN", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.DELETE_DOCUMENT_BEGIN
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: true },
			error: { error_mockUserId: null }
		});
	}, 60000);
	it("should handle DELETE_DOCUMENT_SUCCESS", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.DELETE_DOCUMENT_SUCCESS
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false }
		});
	}, 60000);
	it("should handle DELETE_DOCUMENT_FAILURE", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.DELETE_DOCUMENT_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			error: { error_mockUserId: "my test error" }
		});
	}, 60000);

	it("should handle UPLOAD_TO_SUBMIT_SAVE_BEGIN", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.UPLOAD_TO_SUBMIT_SAVE_BEGIN
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: true },
			error: { error_mockUserId: null }
		});
	}, 60000);
	it("should handle UPLOAD_TO_SUBMIT_SAVE_SUCCESS", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.UPLOAD_TO_SUBMIT_SAVE_SUCCESS
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			showSubmitModal: { showSubmitModal_mockUserId: true }
		});
	}, 60000);

	it("should handle UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.UPLOAD_DOCUMENT_SCAN_RESULT_BEGIN
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false },
			error: { error_mockUserId: null }
		});
	}, 60000);
	it("should handle UPLOAD_DOCUMENT_SCAN_RESULT_SUCCESS", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.UPLOAD_DOCUMENT_SCAN_RESULT_SUCCESS
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false }
		});
	}, 60000);
	it("should handle UPLOAD_TO_SAVE_SUBMIT_FAILURE", () => {
		expect(
			documentUploadReducer(
				{},
				{
					type: types.UPLOAD_TO_SAVE_SUBMIT_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: { loading_mockUserId: false }
		});
	}, 60000);

	it("should handle SET_UPLOAD_BANNER_TEXT_DATA", () => {
		const initialState = {
			documentUploadPageData: {
				documentUploadPageData_mockUserId: {
					docUploadPageData: {
						content: {
							banner: {
								content: {
									headline: {
										text: "welcome"
									},
									paragraph: {
										text: "welcome"
									}
								}
							}
						}
					}
				}
			}
		};
		expect(
			documentUploadReducer(
				{ ...initialState },
				{
					type: types.SET_UPLOAD_BANNER_TEXT_DATA,
					payload: {
						headline: "welcome",
						text: "welcome"
					}
				}
			)
		).toMatchObject({
			...initialState
		});
	}, 60000);
});

//Service call checking for documentUpload
describe("async actions test", () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test("creates FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS when fetching data has been done", async () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += "&screenName=DocumentsToUpload";

		// fetchMock.getOnce(endpoint+queryparams, {
		// 	resData: {
		// 		statusCode: 200,
		// 		success: true,
		// 		data: 'do something'
		// 	},
		// 	headers: { 'content-type': 'application/json' }
		// });
		

		const agent = new https.Agent({
			rejectUnauthorized: false
		});

		// Fake token is verified by node.js service
		const headers = {
			token: CONFIG.fakeToken
		};
		const params = {
			authToken: null,
			userId: null
		};
		axios.post = jest.fn().mockResolvedValue(data);
		documentUploadPageData = await documentUploadService(languageId, stateId);
		//expect(axios.post).toHaveBeenCalledWith(endpoint + queryparams, params,{ httpsAgent: agent, headers });
		expect(axios.post).toHaveBeenCalledTimes(1);
		//expect(documentUploadPageData).toEqual(data);
		const expectedActions = [
			{ type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN },
			{
				type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_SUCCESS,
				payload: {
					data: {
						userId: "conduentUser1",
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchDocumentUploadPageData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE when fetching data has been done", done => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += "&screenName=DocumentsToUpload";

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{ type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_BEGIN },
			{
				type: types.FETCH_DOCUMENT_UPLOAD_PAGE_DATA_FAILURE,
				payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		}, 20000);

		return store.dispatch(actions.fetchDocumentUploadPageData("", "")).catch(error => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch("error");
		});
	}, 60000);

	test("creates FETCH_PERSON_LIST_DATA_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/application/personlist`;
		const languageId = "en";
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: {
					personList: []
				}
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{ type: types.FETCH_PERSON_LIST_DATA_BEGIN },
			{
				type: types.FETCH_PERSON_LIST_DATA_SUCCESS,
				payload: {
					resData: {
						data: {
							personList: []
						}
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchPersonList(languageId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	// test("creates FILE_VIEW_SUCCESS when fetching data has been done", async () => {
	// 	const endpoint = `${CONFIG.api.baseUrl}nodebackend/document/view`;
	// 	const documentId = 7;
	// 	axios.post = jest.fn().mockResolvedValue({data: "do something"});
	// 	await viewDocumentService(documentId)
	// 	expect(axios.post).toHaveBeenCalledTimes(1);
	// 	const expectedActions = [
	// 		{ type: types.FILE_VIEW_FAILURE },
	// 		{
	// 			type: types.FILE_VIEW_SUCCESS,
	// 			payload: {
	// 				data: {
	// 					documentId: 7
	// 				}
	// 			}
	// 		}
	// 	];
	// 	const store = mockStore({});

	// 	return store.dispatch(actions.viewDocument(documentId)).then(() => {
	// 		// return of async actions
	// 		expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
	// 	});
	// }, 60000);

	test("creates DELETE_DOCUMENT_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/document/delete`;
		const documentId = 7;
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});
		const expectedActions = [
			{ type: types.DELETE_DOCUMENT_SUCCESS },
			{
				type: types.DELETE_DOCUMENT_SUCCESS,
				payload: {
					data: {
						documentId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.deleteDocument(documentId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates DELETE_DOCUMENT_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/document/submit`;
		const documentId = 7;
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});
		const expectedActions = [
			{ type: types.UPLOAD_TO_SUBMIT_SAVE_BEGIN },
			{
				type: types.UPLOAD_TO_SUBMIT_SAVE_SUCCESS,
				payload: {
					data: {
						documentId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.uploadToSubmitSaveDataSave(documentId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test('creates formdata  SET_UPLOAD_DATA_VALUE when fetching data has been done', () => {
		const field = "xyz";
		const value = "abc";
        const expectedActions = [
            {
                type: types.SET_UPLOAD_DATA_VALUE,
                payload: { field, value }
            }
        ];
        const store = mockStore({});
        store.dispatch(actions.setUploadDataValue(field, value));
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
        
	},60000);
	test('creates formdata  SET_UPLOAD_DATA_VALUE when fetching data has been done', () => {
		const DocumentsToUploadTable = {};
        const expectedActions = [
            {
                type: types.UPLOAD_TO_SUBMIT_SET_LANGUAGE,
				payload: { DocumentsToUploadTable }
            }
        ];
        const store = mockStore({});
        store.dispatch(actions.uploadToSubmitSetLanguage(DocumentsToUploadTable));
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
        
    },60000);
});
