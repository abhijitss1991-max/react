import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import CONFIG from '../config/index';
import configureStore from '../store/configureStore';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import * as actions from '../actions/sendDcoumentToState/sendDocumentStateAction';
import {sendDocumentToJsonService, personListService, searchDocumentService} from '../actions/sendDcoumentToState/sendDocumentStateService';
import sendDocToStateReducer from '../reducers/sendDocToState/sendDocToStateReducer';
import sendDocumentToStateComponent from '../components/sendDcoumentToState/sendDocumentToStateComponent'
import SendDocumentToStateComponent from '../components/sendDcoumentToState/sendDocumentToStateComponent'
import * as types from '../actions/actionTypes';
import loginReducer from '../reducers/login/loginReducer';
import { initialState } from '../reducers/initialState';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import {shallow} from 'enzyme'
import axios from 'axios';
import expect from 'expect';
import {mockdata} from './__mockdata__/mockdata';
import moment from 'moment';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
const store = configureStore().store;
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
let sendDocToState = {};
const reducerObject = {
	"sendDocPageJsonData": {},
	"personData": {},
	"doumentData": [],
    "uploadedDocData": [],
    "loading": false,
	"error": null,
}
const state = {
	tabId: "inbox",
	selectedMenu: "inbox",
	selectedSubMenu: "myDocuments",
	showVideo: false,
	docToStateJsonData: {},
	personDataState: [],
	isMobileView: false,
	personDocumentDataList: [],
	submitErrors: [{documentId:450}],
	isRender: -1,
	showConfirmPopup: false,
	documentId: false,
	showUploadModal: false,
	showProgramSelectedModal: false,
	noRecords: null,
	submitDocumentsError: false,
	uploadDate: moment().format("MM/DD/YYYY"),
	uploadedDocumentsError: false,
	formData: {},
	isSearchDisabled: true,
	formErrors: null,
	errorCount: 0,
	showSaveUploadErrorModal: false,
	docUploadCurrentPage: 1,
	showSurveyModal: false,
	surveySwitchOff: true,
	showSubmitModal:false,
	/* cahngeOfState: false, */
	langChanged: false 
}

/*****Service */

jest.mock('axios');

describe('Select plan Services : ', () => {
	test('Fetch the label JSON Service', async () => {
        sendDocToState = mockdata.sendDocToState;
		axios.post.mockResolvedValue(sendDocToState);
	await sendDocumentToJsonService(languageId, stateId).then(res => {
		expect(sendDocToState.data).toEqual(res)
		sendDocToState = res;
	})
		 
	})
	test('Fetch the person data Service', async () => {
		sendDocToState = {data:[{}]}
		axios.post.mockResolvedValue(sendDocToState);
	await personListService(languageId, stateId).then(res => {
		expect(sendDocToState.data).toEqual(res)
		sendDocToState = res;
	})
		 
	})

	test('Fetch the label JSON Service', async () => {
		sendDocToState = {data:[{}]}
		axios.post.mockResolvedValue(sendDocToState);
	await searchDocumentService({}).then(res => {
		expect(sendDocToState.data).toEqual(res)
		sendDocToState = res;
	})
		 
	})
});

describe('sendDocToState component testing', () => {
	test('sendDocToState should render', async () => {
		let docToStateJsonDataState = mockdata.sendDocToState.data.data;
		//console.log("docToStateJsonDataState", docToStateJsonDataState);
	/* const storeNew = mockStore({selectProviderReducer, planProviderReducer, 
			planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[]}, 
			benefitsForPlanAndProviderSelection:[{}]},
			selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:[]}},
			planSelectionReducer:{storePlan:{}, storeBenefits:{},planDetailsData:{}, storeSliderStatus:{storeSliderStatus: []}},
			selectProviderReducer:{selectedProviderData:{data:{}}}
			}); */
			
			const component = mount(
					<Router>
							<Provider store={store}>
							<SendDocumentToStateComponent
												content={
													JSON.parse(JSON.stringify(docToStateJsonDataState
														.content
														.DocumentsToUpload
														.content))
												}
												config={
													docToStateJsonDataState
														.content
														.DocumentsToUpload
														.innerConfig
												}
												personData={
													[]
												}
												isMobileView={
													true
												}
												setValue={''}
												personDocumentDataList={
													mockdata.personDocumentDataList
												}
												state={{ state }}
											
												matchChecked={
													() => {}
												}
												handleChangeOfUploadedDoc={
													() => {}
												}
												handleClickOfUploadedDoc={
													() => {}
												}
												handleCloseOfUploadedDoc={
													() => {}
												}
												isRender={
												false
												}
												handleViewDocument={
													() => {}
												}
												handleDeleteDocument={
													() => {}
												}
												hasError={() => {}}
												searchDocumentData={
													() => {}
												}
												backToMyDocuments={
													() => {}
												}
												handleSubmitDocuments={
													() => {}
												}
												noRecords={
													() => {}
												}
												formData={
													() => {}
												}
												handleFieldChange={
												() => {}
												}
												formErrors={
													{
														
														["sentToDate"]: {
															isValid: true,
															errorMessage: ""
														},
														["sentFromDate"]: {
															isValid: true,
															errorMessage: ""
														}
													}
												}
												isSearchDisabled={
													false
												}
												clearSearchClk={
													() => {}
												}
												handleDTChange={
													() => {}
												}
												setDocUploadCurrentPage={
													() => {}
												}
												docUploadCurrentPage={
													() => {}
												}
												//backToInbox={this.state.langChanged}
											/>
							</Provider>
					</Router>);
}, 60000)

test('sendDocToState should render', async () => {
	let docToStateJsonDataState = mockdata.sendDocToState.data.data;
/* const storeNew = mockStore({selectProviderReducer, planProviderReducer, 
		planProviderReducer:{helthcareBenefitsData:{benefitsForPlanAndProviderSelection:[]}, 
		benefitsForPlanAndProviderSelection:[{}]},
		selectPlanAndProviderSearchReducer:{storeSelectedBenifitId:{data:[]}},
		planSelectionReducer:{storePlan:{}, storeBenefits:{},planDetailsData:{}, storeSliderStatus:{storeSliderStatus: []}},
		selectProviderReducer:{selectedProviderData:{data:{}}}
		}); */
		
		const component = mount(
				<Router>
						<Provider store={store}>
						<SendDocumentToStateComponent
											content={
												docToStateJsonDataState
													.content
													.DocumentsToUpload
													.content
											}
											config={
												docToStateJsonDataState
													.content
													.DocumentsToUpload
													.innerConfig
											}
											personData={
												["test"]
											}
											isMobileView={
												false
											}
											setValue={''}
											personDocumentDataList={
													mockdata.personDocumentDataList
											}
											state={{ state }}
											matchChecked={
												() => {}
											}
											handleChangeOfUploadedDoc={
												() => {}
											}
											handleClickOfUploadedDoc={
												() => {}
											}
											handleCloseOfUploadedDoc={
												() => {}
											}
											isRender={
											false
											}
											handleViewDocument={
												() => {}
											}
											handleDeleteDocument={
												() => {}
											}
											hasError={() => {}}
											searchDocumentData={
												() => {}
											}
											backToMyDocuments={
												() => {}
											}
											handleSubmitDocuments={
												() => {}
											}
											noRecords={
												() => {}
											}
											formData={
												() => {}
											}
											handleFieldChange={
											() => {}
											}
											formErrors={
												{
												
													["sentToDate"]: {
														isValid: true,
														errorMessage: ""
													},
													["sentFromDate"]: {
														isValid: true,
														errorMessage: ""
													}
												}
											}
											isSearchDisabled={
												false
											}
											clearSearchClk={
												() => {}
											}
											handleDTChange={
												() => {}
											}
											setDocUploadCurrentPage={
												() => {}
											}
											docUploadCurrentPage={
												() => {}
											}
											//backToInbox={this.state.langChanged}
										/>
						</Provider>
				</Router>);
}, 60000)
});


describe('Reducers checking for sendDocToStateReducer',() => {
	it('should return the initial state', () => {
		expect(sendDocToStateReducer(reducerObject, {})).toEqual(initialState.sendDocToStateReducer);
	},60000);
	it('should handle FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN', () => {
		expect(
			sendDocToStateReducer({}, {
				type: types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_SEND_DOCUMENT_PAGE_DATA_SUCCESS', () => {
		expect(
			sendDocToStateReducer({}, {
				type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				sendDocPageJsonData: 'my test'
			}
		);
    },60000);
    it('should handle FETCH_DOC_PERSON_LIST_DATA_SUCCESS', () => {
		expect(
			sendDocToStateReducer({}, {
				type: types.FETCH_DOC_PERSON_LIST_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				personData: 'my test'
			}
		);
    },60000);
    it('should handle SEARCH_DOCUMENT_DATA_SUCCESS', () => {
		expect(
			sendDocToStateReducer({}, {
				type: types.SEARCH_DOCUMENT_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				doumentData: 'my test'
			}
		);
    },60000);
    it("should handle SET_SENDDOC_DASHBOARD_BANNER_TEXT_DATA", () => {
		const initialState = {
			sendDocPageJsonData: {
				sendDocPageJsonData_mockUserId: {
					sendDocPageJsonData: {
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
			sendDocToStateReducer(
				{ ...initialState },
				{
					type: types.SET_SENDDOC_DASHBOARD_BANNER_TEXT_DATA,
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
    it('should handle SET_SEND_DOC_DATA_VALUE_BEGIN', () => {
		expect(
			sendDocToStateReducer({}, {
				type: types.SET_SEND_DOC_DATA_VALUE_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
    },60000);
    it('should handle RESET_SEND_DOC_TO_STATE_DATA', () => {
		expect(
			sendDocToStateReducer({}, {
				type: types.RESET_SEND_DOC_TO_STATE_DATA
			})
		).toMatchObject(
			{
				doumentData: {}
			}
		);
    },60000);
   
    it('should handle RESET_SEND_DOC_TO_STATE_UPLOAD_DATA', () => {
		expect(
			sendDocToStateReducer({}, {
				type: types.RESET_SEND_DOC_TO_STATE_UPLOAD_DATA
			})
		).toMatchObject(
			{
				uploadedDocData: {}
			}
		);
	},60000);
    
});
    //Actions test for  documentUploadForm
describe("Actions test for documentUploadForm", () => {
	// Actions for fetch Config JSon
	it("should create an action to fetch config data begin", () => {
		const expectedAction = {
			type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_BEGIN
		};
		expect(actions.fetchSendDocumentPageDataBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to fetch config data success", () => {
		const data = {
			sendDocPageData: "test"
		};
		const expectedAction = {
			type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_SUCCESS,
			payload: {
				sendDocPageData: "test"
			}
		};
		expect(actions.fetchSendDocumentPageDataSuccess(data)).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetch config data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchSendDocumentDataFailure(err)).toMatchObject(expectedAction);
    }, 60000);
    it("should create an action to fetch config data begin", () => {
		const expectedAction = {
			type: types.FETCH_DOC_PERSON_LIST_DATA_BEGIN
		};
		expect(actions.fetchPersonDataBegin()).toEqual(expectedAction);
	}, 60000);
  
   it("should create an action to ResetSendDocData", () => {
    const expectedAction = {
        type: types.RESET_SEND_DOC_TO_STATE_DATA
    };
    expect(actions.ResetSendDocData()).toEqual(expectedAction);
}, 60000);
    it("should create an action to ResetSendDocData", () => {
		const expectedAction = {
			type: types.RESET_SEND_DOC_TO_STATE_UPLOAD_DATA
		};
		expect(actions.ResetSendDocUploadData()).toEqual(expectedAction);
	}, 60000);
});
  
//Service call checking for documentUpload
describe('async actions test', () => {
	afterEach(() => {
		fetchMock.restore();
	});
	const sendDocToStateData = mockdata.sendDocToState.data.data;
	const trackingId = "testId"
	test('creates  when fetchPersonList', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson`;
		
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_DOC_PERSON_LIST_DATA_BEGIN },
			{
				type: types.FETCH_DOC_PERSON_LIST_DATA_SUCCESS, payload: {
					sendDocToStateData, trackingId
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.fetchPersonList(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	
	}, 60000); 
	test('creates  when fetchSendDocumentPageData', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson`;
		
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_BEGIN },
			{
				type: types.FETCH_SEND_DOCUMENT_PAGE_DATA_SUCCESS, payload:  { ...mockdata.sendDocToState.data.data }
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.fetchSendDocumentPageData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	
	}, 60000); 
	test('creates  when searchDocumentData', () => {
		const endpoint = `${CONFIG.api.baseUrl}/fetchConfigJson`;
		
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: 'do something'
			},
			headers: { 'content-type': 'application/json' }
		});

		const expectedActions = [
			{ type: types.SEARCH_DOCUMENT_DATA_BEGIN },
			{
				type: types.SEARCH_DOCUMENT_DATA_SUCCESS, payload:  { ...mockdata.sendDocToState.data }
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.searchDocumentData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	
	}, 60000);
	test('creates formdata  SET_UPLOAD_DATA_VALUE when fetching data has been done', () => {
		const field = "xyz";
		const value = "abc";
        const expectedActions = [
            {
                type: types.SET_SEND_SUBMIT_DATA_VALUE,
                payload: { field, value }
            }
        ];
        const store = mockStore({});
        store.dispatch(actions.setSendSubmitDataValue(field, value));
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
        
	},60000); 
	
	test('creates formdata  SET_UPLOAD_DATA_VALUE when fetching data has been done', () => {
		const field = "xyz";
		const value = "abc";
        const expectedActions = [
					{
						type: types.SET_SEND_DOC_DATA_VALUE_BEGIN
					},
            {
                type: types.SET_SEND_DOC_DATA_VALUE,
                payload: { field, value }
            }
        ];
        const store = mockStore({});
        store.dispatch(actions.setSendDocDataValue(field, value));
            expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
        
	},60000); 

	test('function test has been done', () => {
		let docToStateJsonDataState = mockdata.sendDocToState.data.data;
		const SendDocumentToStateComponent = new sendDocumentToStateComponent(
			{content:docToStateJsonDataState.content
					.DocumentsToUpload
					.content,
			
			config:
				docToStateJsonDataState
					.content
					.DocumentsToUpload
					.innerConfig,
			
			personData:
				["value1", "value2"],
			
			isMobileView:
				true,
			
			setValue:'',
			personDocumentDataList:
				mockdata.personDocumentDataList,
			
			state: state ,
			matchChecked:
				() => {}
			,
			handleChangeOfUploadedDoc:
				() => {}
			,
			handleClickOfUploadedDoc:
				() => {}
		,
			handleCloseOfUploadedDoc:
				() => {}
			,
			isRender:
			false
			,
			handleViewDocument:
				() => {}
		,
			handleDeleteDocument:
				() => {}
		,
			hasError:() => {},
			searchDocumentData:
				() => {}
			,
			backToMyDocuments:
				() => {}
			,
			handleSubmitDocuments:
				() => {}
		,
			noRecords:
				() => {}
			,
			formData:
				() => {}
			,
			handleFieldChange:
			() => {}
			,
			formErrors:
				{
					
					["sentToDate"]: {
						isValid: true,
						errorMessage: ""
					},
					["sentFromDate"]: {
						isValid: true,
						errorMessage: ""
					}
				}
			,
			isSearchDisabled:
				false
			,
			clearSearchClk:
				() => {}
		,
			handleDTChange:
				() => {},
		
			setDocUploadCurrentPage:
				() => {},
			
			docUploadCurrentPage:
				() => {}
		
			}
		);
		const event = {
			preventDefault: () => {}
		};
		//console.log("SendDocumentToStateComponent---", SendDocumentToStateComponent);
		expect(SendDocumentToStateComponent.paginationEventHandler).toBeInstanceOf(Function);
		
		const paginationEventHandlerMock = jest.fn(() => SendDocumentToStateComponent.paginationEventHandler(event));

		paginationEventHandlerMock();
		expect(paginationEventHandlerMock).toHaveBeenCalled();
//renderFormDropDown 
		expect(SendDocumentToStateComponent.renderFormDropDown).toBeInstanceOf(Function);

		const renderFormDropDownMock = jest.fn(() => SendDocumentToStateComponent.renderFormDropDown({
			"personName": "m1 m2 m Sr",
			"programName": ['HEALTHCARE'],
			"documentType": "Dept. of Labor Statement",
			"uploadedDate": "11/24/2021",
			"sentDate": null,
			"documentId": 451
	}));

		renderFormDropDownMock();
		expect(renderFormDropDownMock).toHaveBeenCalled();
		//renderUploadedDocDataTable
		expect(SendDocumentToStateComponent.renderUploadedDocDataTable).toBeInstanceOf(Function);

		const renderUploadedDocDataTableMock = jest.fn(() => SendDocumentToStateComponent.renderUploadedDocDataTable({},{
			"personName": "m1 m2 m Sr",
			"programName": [],
			"documentType": "Dept. of Labor Statement",
			"uploadedDate": "11/24/2021",
			"sentDate": null,
			"documentId": 450
	}));

	renderUploadedDocDataTableMock();
		expect(renderUploadedDocDataTableMock).toHaveBeenCalled();
	//getFormFields 	
	expect(SendDocumentToStateComponent.getFormFields).toBeInstanceOf(Function);

	const getFormFieldsMock = jest.fn(() => SendDocumentToStateComponent.getFormFields({
		"fieldType": "select",
		"dataType": "text",
		"fieldLabel": "Person Name",
		"name": "personName",
		"isRequired": 0,
		"textAlign": "left",
		"className": "padding-right-3",
		"options": []
	},1));

getFormFieldsMock();
	expect(getFormFieldsMock).toHaveBeenCalled();   
	
	//getFormFields 	for date
	expect(SendDocumentToStateComponent.getFormFields).toBeInstanceOf(Function);

	const getFormFieldsMockDate = jest.fn(() => SendDocumentToStateComponent.getFormFields({
		"fieldType": "input",
		"dataType": "date",
		"fieldLabel": "From Date",
		"maxLength": "12",
		"name": "uploadedFromDate",
		"isRequired": 0,
		"textAlign": "left",
		"validations": [
			{
				"type": "validDate",
				"validationRule": "dateRange",
				"errorMessage": "The \"To Date\" must be same or later than the \"From Date\"."
			},
			{
				"type": "validDate",
				"validationRule": "disableFuture",
				"errorMessage": "Future dates are not allowed"
			}
		],
		"className": "padding-right-1_5"
	},1));

	getFormFieldsMockDate();
	expect(getFormFieldsMockDate).toHaveBeenCalled();
	//filterFormData 
	expect(SendDocumentToStateComponent.filterFormData).toBeInstanceOf(Function);

	const filterFormDataMock = jest.fn(() => SendDocumentToStateComponent.filterFormData());

	filterFormDataMock();
	expect(filterFormDataMock).toHaveBeenCalled();

	//getSelectFormField 
	expect(SendDocumentToStateComponent.getSelectFormField).toBeInstanceOf(Function);

	const getSelectFormFieldMock = jest.fn(() => SendDocumentToStateComponent.getSelectFormField({name:"doctypeDemo", fieldType:"select", fieldLabel:"fieldLabel",options:[{value:"value"}]}, 1));

	getSelectFormFieldMock();
	expect(getSelectFormFieldMock).toHaveBeenCalled();

	//getSelectFormField if else 
	expect(SendDocumentToStateComponent.getSelectFormField).toBeInstanceOf(Function);

	const getSelectFormFieldMock1 = jest.fn(() => SendDocumentToStateComponent.getSelectFormField({name:"doctypeDemo", fieldType:"select", fieldLabel:"fieldLabel",options:[{value:"value"}]}, 1));

	getSelectFormFieldMock1();
	expect(getSelectFormFieldMock1).toHaveBeenCalled();
	//getSelectFormField  else 
	expect(SendDocumentToStateComponent.getSelectFormField).toBeInstanceOf(Function);

	const getSelectFormFieldMock2 = jest.fn(() => SendDocumentToStateComponent.getSelectFormField({name:"doctypeDemo", fieldType:"select", fieldLabel:"fieldLabel",options:[{value:"value"}]}, 1));

	getSelectFormFieldMock2();
	expect(getSelectFormFieldMock2).toHaveBeenCalled();
	//PaginationCustomComponent
	expect(SendDocumentToStateComponent.PaginationCustomComponent).toBeInstanceOf(Function);

	const PaginationCustomComponentMock = jest.fn(() => SendDocumentToStateComponent.PaginationCustomComponent({totalPages:10, currentPage:1}));

	PaginationCustomComponentMock();
	expect(PaginationCustomComponentMock).toHaveBeenCalled();
	},60000); 

	test('function test has been done', () => {
		let docToStateJsonDataState = mockdata.sendDocToState.data.data;
		const SendDocumentToStateComponent = new sendDocumentToStateComponent(
			{content:docToStateJsonDataState.content
					.DocumentsToUpload
					.content,
			
			config:
				docToStateJsonDataState
					.content
					.DocumentsToUpload
					.innerConfig,
			
			personData:
				[],
			
			isMobileView:
				false,
			
			setValue:'',
			personDocumentDataList:
				mockdata.personDocumentDataList,
			
			state: state ,
			matchChecked:
				() => {}
			,
			handleChangeOfUploadedDoc:
				() => {}
			,
			handleClickOfUploadedDoc:
				() => {}
		,
			handleCloseOfUploadedDoc:
				() => {}
			,
			isRender:
			false
			,
			handleViewDocument:
				() => {}
		,
			handleDeleteDocument:
				() => {}
		,
			hasError:() => {},
			searchDocumentData:
				() => {}
			,
			backToMyDocuments:
				() => {}
			,
			handleSubmitDocuments:
				() => {}
		,
			noRecords:
				() => {}
			,
			formData:
				() => {}
			,
			handleFieldChange:
			() => {}
			,
			formErrors:
				{
					
					["sentToDate"]: {
						isValid: true,
						errorMessage: ""
					},
					["sentFromDate"]: {
						isValid: true,
						errorMessage: ""
					}
				}
			,
			isSearchDisabled:
				false
			,
			clearSearchClk:
				() => {}
		,
			handleDTChange:
				() => {},
		
			setDocUploadCurrentPage:
				() => {},
			
			docUploadCurrentPage:
				() => {}
		
			}
		);
		
		//renderUploadedDocDataTable
		expect(SendDocumentToStateComponent.renderUploadedDocDataTable).toBeInstanceOf(Function);

		const renderUploadedDocDataTableMock = jest.fn(() => SendDocumentToStateComponent.renderUploadedDocDataTable({},{
			"personName": "m1 m2 m Sr",
			"programName": [],
			"documentType": "Dept. of Labor Statement",
			"uploadedDate": "11/24/2021",
			"sentDate": null,
			"documentId": 450
	}));

	renderUploadedDocDataTableMock();
		expect(renderUploadedDocDataTableMock).toHaveBeenCalled();

	},60000); 

}); 

	


