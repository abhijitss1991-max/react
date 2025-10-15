import React from "react";
import "../matchMedia.mock";
import { render } from "@testing-library/react";
import { forgotPasswordService } from "../actions/forgotPassword/forgotPasswordService";
import { updatePasswordService } from "../actions/updatePassword/updatePasswordService";
import CONFIG from "../config/index";
import { BrowserRouter as Router } from "react-router-dom";
import Adapter from "enzyme-adapter-react-16";
import { shallow } from "enzyme";
import Enzyme from "enzyme";
import ForgotPasswordFormPage from "../components/forgotPasswordForm/forgotPasswordForm";
import { ForgotPasswordForm } from "../components/forgotPasswordForm/forgotPasswordForm";
import * as actions from "../actions/forgotPassword/forgotPasswordActions";
import * as update_actions from "../actions/updatePassword/updatePasswordActions";
import * as types from "../actions/actionTypes";
import forgotPasswordReducer from "../reducers/forgotPassword/forgotPasswordReducer";
import updatePasswordReducer from "../reducers/updatePassword/updatePasswordReducer";
import { initialState } from "../reducers/initialState";
import configureMockStore from "redux-mock-store";
import thunk from "redux-thunk";
import fetchMock from "fetch-mock";
import expect from "expect";
import axios from "axios";


jest.mock("axios");

const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let forgotPasswordPageData = {};
let updatePasswordPageData = {};

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

const cstState = {
	passwordStrength: "",
	passwordStrengthProgress: 0,
	forgotPasswordFormData: {
		answer0: "",
		answer1: "",
		answer2: "",
		confirmPassword: "",
		password: "",
		q0: "",
		q1: "",
		q2: "",
		userId: "",
		showPassword: false,
		showConfirmPassword: false
	},
	updateUserPassword: {
		data: {
			loginAttemptsRemaining: 4
		}
	},
	errors: {},
	isInvalid: {},
	passwordStrengthProgressColor: "",
	label: "",
	currentPage: 0,
	validate: false,
	show: false,
	resetUserPasswordSuccess: false
};

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const data = require("./__mocks__/forgotPasswordMock.json");
const updatePawordData = require("./__mocks__/updatePasswordMockData.json");

//ForgotPasswordForm component render testing with forgotPasswordService
describe("forgotPasswordForm component testing", () => {
	test("forgotPasswordPageData should not be null", async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		forgotPasswordPageData = await forgotPasswordService(languageId,stateId);
		//forgotPasswordPageData = data;
		expect(forgotPasswordPageData.statusCode).toBe(200);
		forgotPasswordPageData = forgotPasswordPageData.data;
	}, 60000);
	test("forgotPasswordPageData should have config and content section", () => {
		//expect(forgotPasswordPageData.config).not.toBeNull();
		//expect(forgotPasswordPageData.config).toBeDefined();
		expect(forgotPasswordPageData.content).not.toBeNull();
		expect(forgotPasswordPageData.content).toBeDefined();
	}, 60000);
	test("forgotPassword config section should not be null", () => {
		expect(forgotPasswordPageData.content.forgotPassword.config.theme).not.toBeNull();
		expect(forgotPasswordPageData.content.forgotPassword.config.theme).toBeDefined();
	}, 60000);
	test("forgotPassword content section should not be null", () => {
		expect(forgotPasswordPageData.content.forgotPassword.content).not.toBeNull();
		expect(forgotPasswordPageData.content.forgotPassword.content).toBeDefined();
	}, 60000);

	it("forgotPasswordForm Component should have all the required props", () => {
		const component = shallow(
			<Router>
				<ForgotPasswordFormPage
					config={forgotPasswordPageData.content.forgotPassword.config}
					content={forgotPasswordPageData.content.forgotPassword.content}
					onSubmitButtonClicked={() => {}}
					renderWrongUserIdModal={() => {}}
					onHandleChanged={() => {}}
					accountLockedModal={
						forgotPasswordPageData.content.forgotPassword.content.modal[0]
							.accountLockedModal
					}
					wrongUserIdModal={
						forgotPasswordPageData.content.forgotPassword.content.modal[1]
							.wrongUserIdModal
					}
					showWrongUserId={true}
					show={false}
					resetUserPasswordSuccess={false}
					handleClose={() => {}}
					currentPage={0}
					fromDashboardScreen={false}
					{...cstState}
					handleBlockedNavigation = {()=>{}}
				/>
			</Router>
		);
		expect(component.debug()).toMatchSnapshot();
	}, 60000);

	test("forgotPasswordForm Component should render correctly", () => {
		render(
			<Router>
				<ForgotPasswordFormPage
					config={forgotPasswordPageData.content.forgotPassword.config}
					content={forgotPasswordPageData.content.forgotPassword.content}
					onSubmitButtonClicked={() => {}}
					renderWrongUserIdModal={() => {}}
					onHandleChanged={() => {}}
					accountLockedModal={
						forgotPasswordPageData.content.forgotPassword.content.modal[0]
							.accountLockedModal
					}
					wrongUserIdModal={
						forgotPasswordPageData.content.forgotPassword.content.modal[1]
							.wrongUserIdModal
					}
					showWrongUserId={true}
					show={false}
					resetUserPasswordSuccess={false}
					handleClose={() => {}}
					currentPage={0}
					fromDashboardScreen={false}
					{...cstState}
				/>
			</Router>
		);
	}, 60000);

	test("Should create instance of forgotPasswordForm component", () => {
		const forgotPasswordFormInstance = new ForgotPasswordForm({
			...forgotPasswordPageData.content.forgotPassword,
			onSubmitButtonClicked: () => {},
			renderWrongUserIdModal: () => {},
			onHandleChanged: () => {},
			accountLockedModal:
				forgotPasswordPageData.content.forgotPassword.content.modal[0].accountLockedModal,
			wrongUserIdModal:
				forgotPasswordPageData.content.forgotPassword.content.modal[1].wrongUserIdModal,
			showWrongUserId: true,
			show: false,
			resetUserPasswordSuccess: false,
			handleClose: () => {},
			getPrimaryButton: () => {},
			getSecondaryButton: () => {},
			getPrimaryField: () => {},
			showSurvey:() => {},
			currentPage: 0,
			fromDashboardScreen: false,
			history: {
				push: () => {}
			},
			...cstState
		});
		console.log("forgotPasswordFormInstance", forgotPasswordFormInstance)
		expect(forgotPasswordFormInstance.props.onHandleChanged).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.props.onSubmitButtonClicked).toBeInstanceOf(Function);

		const event = {
			preventDefault: () => {}
		};
		//onOkButtonClick 
		expect(forgotPasswordFormInstance.onOkButtonClick ).toBeInstanceOf(Function);
		
		const onOkButtonClickMock = jest.fn(() => forgotPasswordFormInstance.onOkButtonClick ("href"));

		onOkButtonClickMock();
		expect(onOkButtonClickMock).toHaveBeenCalled();

		//onClickSubmit is called
		const onClickSubmitMock = jest.fn(() => forgotPasswordFormInstance.onClickSubmit(event));

		onClickSubmitMock();
		expect(onClickSubmitMock).toHaveBeenCalled();
		//getSecondaryButton is called
		expect(forgotPasswordFormInstance.props.getSecondaryButton).toBeInstanceOf(Function);
		//onSecondaryButtonClick is called
		expect(forgotPasswordFormInstance.onSecondaryButtonClick).toBeInstanceOf(Function);
		const onSecondaryButtonClickMock = jest.fn(() =>
			forgotPasswordFormInstance.onSecondaryButtonClick(event, "/login")
		);
		onSecondaryButtonClickMock();
		expect(onSecondaryButtonClickMock).toHaveBeenCalled();

		//getPrimaryButton is called
		expect(forgotPasswordFormInstance.props.getPrimaryButton).toBeInstanceOf(Function);

		const getPrimaryButtonMock = jest.fn(() =>
			forgotPasswordFormInstance.props.getPrimaryButton(
				forgotPasswordFormInstance.props.content.primaryButton
			)
		);

		getPrimaryButtonMock();
		expect(getPrimaryButtonMock).toHaveBeenCalled();

		//getPrimaryField is called
		expect(forgotPasswordFormInstance.props.getPrimaryField).toBeInstanceOf(Function);
		const getPrimaryFieldMock = jest.fn(() =>
			forgotPasswordFormInstance.props.getPrimaryField(
				forgotPasswordPageData.content.forgotPassword.content.pages[0].content.primaryField,
				"1"
			)
		);

		getPrimaryFieldMock();
		expect(getPrimaryFieldMock).toHaveBeenCalled();

		expect(forgotPasswordFormInstance.renderAccountLockedModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderWrongUserIdModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderOldPasswordModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderInvalidCredentialModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderSuccessModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderErrorModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderWarningModal).toBeInstanceOf(Function);
	}, 60000);
});

//ForgotPasswordForm component render testing with updatePasswordService
describe("forgotPasswordForm using updatePassword component testing", () => {
	test("updatePasswordPageData should not be null", async () => {
		axios.post = jest.fn().mockResolvedValue(updatePawordData);
		updatePasswordPageData = await updatePasswordService(languageId, stateId);
		//updatePasswordPageData = updatePawordData.data;
		expect(updatePasswordPageData.statusCode).toBe(200);
		updatePasswordPageData = updatePasswordPageData.data;
	}, 60000);
	test("updatePasswordPageData should have config and content section", () => {
		expect(updatePasswordPageData.config).not.toBeNull();
		expect(updatePasswordPageData.config).toBeDefined();
		expect(updatePasswordPageData.content).not.toBeNull();
		expect(updatePasswordPageData.content).toBeDefined();
	}, 60000);
	test("updatePassword config section should not be null", () => {
		expect(updatePasswordPageData.content.updatePassword.config.theme).not.toBeNull();
		expect(updatePasswordPageData.content.updatePassword.config.theme).toBeDefined();
	}, 60000);
	test("updatePassword content section should not be null", () => {
		expect(updatePasswordPageData.content.updatePassword.content).not.toBeNull();
		expect(updatePasswordPageData.content.updatePassword.content).toBeDefined();
	}, 60000);

	it("forgotPasswordForm Component should have all the required props", () => {
		const component = shallow(
			<Router>
				<ForgotPasswordFormPage
					config={updatePasswordPageData.content.updatePassword.config}
					content={updatePasswordPageData.content.updatePassword.content}
					onSubmitButtonClicked={() => {}}
					onHandleChanged={() => {}}
					renderAccountLockedModal={() => {}}
					renderOldPasswordModal={() => {}}
					renderWarningModal={() => {}}
					renderInvalidCredentialModal={() => {}}
					renderSuccessModal={() => {}}
					renderErrorModal={() => {}}
					showSuccessModal={true}
					showAccountLockedError={true}
					showInvalidCredentialError={true}
					showOldPasswordError={true}
					showWarningError={true}
					showErrorModal={true}
					invalidCredentialModal={
						updatePasswordPageData.content.updatePassword.content.modal[0]
							.invalidCredential
					}
					accountLockedModal={
						updatePasswordPageData.content.updatePassword.content.modal[1]
							.accountLockedModal
					}
					oldPasswordModal={
						updatePasswordPageData.content.updatePassword.content.modal[2]
							.oldPasswordModal
					}
					warningModal={
						updatePasswordPageData.content.updatePassword.content.modal[3]
							.warningModal
					}
					successModal={
						updatePasswordPageData.content.updatePassword.content.modal[4]
							.successModal
					}
					errorModal={
						updatePasswordPageData.content.updatePassword.content.modal[5]
							.errorModal
					}
					showWrongUserId={true}
					show={false}
					resetUserPasswordSuccess={false}
					handleClose={() => {}}
					currentPage={0}
					fromDashboardScreen={true}
					{...cstState}
				/>
			</Router>
		);

		expect(component.debug()).toMatchSnapshot();
	}, 60000);
	test("forgotPasswordForm Component should render correctly", () => {
		render(
			<Router>
				<ForgotPasswordFormPage
					config={updatePasswordPageData.content.updatePassword.config}
					content={updatePasswordPageData.content.updatePassword.content}
					onSubmitButtonClicked={() => {}}
					onHandleChanged={() => {}}
					renderAccountLockedModal={() => {}}
					renderOldPasswordModal={() => {}}
					renderWarningModal={() => {}}
					renderInvalidCredentialModal={() => {}}
					renderSuccessModal={() => {}}
					renderErrorModal={() => {}}
					showSuccessModal={true}
					showAccountLockedError={true}
					showInvalidCredentialError={true}
					showOldPasswordError={true}
					showWarningError={true}
					showErrorModal={true}
					invalidCredentialModal={
						updatePasswordPageData.content.updatePassword.content.modal[0]
							.invalidCredential
					}
					accountLockedModal={
						updatePasswordPageData.content.updatePassword.content.modal[1]
							.accountLockedModal
					}
					oldPasswordModal={
						updatePasswordPageData.content.updatePassword.content.modal[2]
							.oldPasswordModal
					}
					warningModal={
						updatePasswordPageData.content.updatePassword.content.modal[3]
							.warningModal
					}
					successModal={
						updatePasswordPageData.content.updatePassword.content.modal[4]
							.successModal
					}
					errorModal={
						updatePasswordPageData.content.updatePassword.content.modal[5]
							.errorModal
					}
					showWrongUserId={true}
					show={false}
					resetUserPasswordSuccess={false}
					handleClose={() => {}}
					currentPage={0}
					fromDashboardScreen={true}
					{...cstState}
				/>
			</Router>
		);
	}, 60000);

	test("Should create instance of forgotPasswordForm component", () => {
		const forgotPasswordFormInstance = new ForgotPasswordForm({
			...updatePasswordPageData.content.updatePassword,
			onSubmitButtonClicked: () => {},
			renderWrongUserIdModal: () => {},
			onHandleChanged: () => {},
			accountLockedModal:
				updatePasswordPageData.content.updatePassword.content.modal[0].accountLockedModal,
			wrongUserIdModal:
				updatePasswordPageData.content.updatePassword.content.modal[1].wrongUserIdModal,
			showWrongUserId: true,
			show: false,
			resetUserPasswordSuccess: false,
			handleClose: () => {},
			getPrimaryButton: () => {},
			getSecondaryButton: () => {},
			getPrimaryField: () => {},
			currentPage: 0,
			fromDashboardScreen: true,
			history: {
				push: () => {}
			},
			...cstState
		});

		expect(forgotPasswordFormInstance.props.onHandleChanged).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.props.onSubmitButtonClicked).toBeInstanceOf(Function);

		const event = {
			preventDefault: () => {}
		};

		//onClickSubmit is called
		const onClickSubmitMock = jest.fn(() => forgotPasswordFormInstance.onClickSubmit(event));

		onClickSubmitMock();
		expect(onClickSubmitMock).toHaveBeenCalled();
		expect(forgotPasswordFormInstance.props.getSecondaryButton).toBeInstanceOf(Function);
		//onSecondaryButtonClick is called
		expect(forgotPasswordFormInstance.onSecondaryButtonClick).toBeInstanceOf(Function);
		const onSecondaryButtonClickMock = jest.fn(() =>
			forgotPasswordFormInstance.onSecondaryButtonClick(event, "/login")
		);
		onSecondaryButtonClickMock();
		expect(onSecondaryButtonClickMock).toHaveBeenCalled();

		//getPrimaryButton is called
		expect(forgotPasswordFormInstance.props.getPrimaryButton).toBeInstanceOf(Function);

		const getPrimaryButtonMock = jest.fn(() =>
			forgotPasswordFormInstance.props.getPrimaryButton(
				forgotPasswordFormInstance.props.content.primaryButton
			)
		);
		getPrimaryButtonMock();
		expect(getPrimaryButtonMock).toHaveBeenCalled();

		//getPrimaryField is called
		expect(forgotPasswordFormInstance.props.getPrimaryField).toBeInstanceOf(Function);

		const getPrimaryFieldMock = jest.fn(() =>
			forgotPasswordFormInstance.props.getPrimaryField(
				forgotPasswordPageData.content.forgotPassword.content.pages[0].content.primaryField,
				"1"
			)
		);

		getPrimaryFieldMock();
		expect(getPrimaryFieldMock).toHaveBeenCalled();

		expect(forgotPasswordFormInstance.renderAccountLockedModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderWrongUserIdModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderOldPasswordModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderInvalidCredentialModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderSuccessModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderErrorModal).toBeInstanceOf(Function);
		expect(forgotPasswordFormInstance.renderWarningModal).toBeInstanceOf(Function);
	}, 60000);
});

//Actions test for  ForgotPasswordForm
describe("Actions test for forgotPasswordForm", () => {
	// Actions for fetch Config JSon
	it("should create an action to fetch config data begin", () => {
		const expectedAction = {
			type: types.FETCH_FORGOT_PASSWORD_DATA_BEGIN
		};
		expect(actions.fetchForgotPasswordDataBegin()).toEqual(expectedAction);
	}, 60000);
	it("should create an action to fetch config data success", () => {
		const expectedAction = {
			type: types.FETCH_FORGOT_PASSWORD_DATA_SUCCESS,
			payload: {
				forgotPasswordData: "test"
			}
		};
		expect(actions.fetchForgotPasswordDataSuccess("test")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetch config data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.FETCH_FORGOT_PASSWORD_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.fetchForgotPasswordDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch validateForgotPasswordData JSon
	it("should create an action to fetch validate forgotPassword data success", () => {
		const expectedAction = {
			type: types.VALIDATE_USER_ID_SUCCESS,
			payload: {
				validatedUserIdData: forgotPasswordPageData
			}
		};
		expect(actions.validatedUserIdSuccess(forgotPasswordPageData)).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetch validate forgotPassword data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.VALIDATE_USER_ID_FALIURE,
			payload: {
				error: err
			}
		};
		expect(actions.validatedUserIdFaliure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch validateForgotPasswordSecurityQuestionsData JSon
	it("should create an action to fetch validate forgotPasswordSecurityQuestion data success", () => {
		const expectedAction = {
			type: types.VALIDATE_SECURITY_QUESTIONS_SUCCESS,
			payload: {
				validatedSecurityQuestionsData: forgotPasswordPageData
			}
		};
		expect(actions.validatedSecurityQuestionsSuccess(forgotPasswordPageData)).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetch validate forgotPasswordSecurityQuestion data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.VALIDATE_SECURITY_QUESTIONS_FALIURE,
			payload: {
				error: err
			}
		};
		expect(actions.validatedSecurityQuestionsFaliure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch validateForgotPasswordResetUserPassword Data JSon
	it("should create an action to fetch validate forgotPasswordResetUserPassword data success", () => {
		const expectedAction = {
			type: types.RESET_USER_PASSWORD_DATA_SUCCESS,
			payload: {
				resetUserPasswordData: forgotPasswordPageData
			}
		};
		expect(actions.resetUserPasswordDataSuccess(forgotPasswordPageData)).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetch validate forgotPasswordResetUserPassword data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.RESET_USER_PASSWORD_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(actions.resetUserPasswordDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);
});

//Service call checking for ForgotPasswordForm
describe("async actions test", () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test("creates RESET_USER_PASSWORD_DATA_SUCCESS when fetching data has been done", async () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/changepassword/`;
		const userPassword = {
			authToken:
				"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJyYWh1bDI5MTEiLCJpYXQiOjE1NjkzMTA1NDAsImV4cCI6MTU2OTMxNDE0MH0.hlOMhvjpOxhM82BjUSR3nksJj7uVGI86HBIjQxbXi84",
			password: "Password@1234"
		};
		// fetchMock.getOnce(endpoint, {
		// 	resData: {
		// 		statusCode: 200,
		// 		success: true,
		// 		data: 'do something'
		// 	},
		// 	headers: { 'content-type': 'application/json' }
		// });
		axios.post = jest.fn().mockResolvedValue(data);
		forgotPasswordPageData = await forgotPasswordService(languageId,stateId);
		//expect(axios.post).toHaveBeenCalledWith(endpoint + queryparams, params,{ httpsAgent: agent, headers });
		expect(axios.post).toHaveBeenCalledTimes(1);
		const expectedActions = [
			{
				type: types.RESET_USER_PASSWORD_DATA_SUCCESS,
				payload: {
					data: {
						userId: "rahul2911",
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.resetUserPasswordData(userPassword)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates RESET_USER_PASSWORD_DATA_FAILURE when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/changepassword/`;
		const userPassword = {
			authToken:
				"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJyYWh1bDI5MTEiLCJpYXQiOjE1NjkzMTA1NDAsImV4cCI6MTU2OTMxNDE0MH0.hlOMhvjpOxhM82BjUSR3nksJj7uVGI86HBIjQxbXi84",
			password: "Password@1234"
		};
		// fetchMock.getOnce(endpoint, {
		// 	resData: {
		// 		statusCode: 500,
		// 		success: false,
		// 		data: 'do something'
		// 	},
		// 	headers: { 'content-type': 'application/json' }
		// });

		//mockAxios.mockResponseFor(endpoint, { data: "test" });

		const expectedActions = [
			{
				type: types.RESET_USER_PASSWORD_DATA_FAILURE,
				payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		return store.dispatch(actions.resetUserPasswordData("", "")).catch(error => {
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch("error");
		});
	}, 60000);

	test("creates VALIDATE_SECURITY_QUESTIONS_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/fpquestioncheck/`;
		const userInfo = {
			userId: "rahul2911",
			questionId: 2,
			answer: "answer2"
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 200,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{
				type: types.VALIDATE_SECURITY_QUESTIONS_SUCCESS,
				payload: {
					data: {
						userId: "rahul2911",
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateSecurityQuestionsData(userInfo)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates VALIDATE_SECURITY_QUESTIONS_FALIURE when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/fpquestioncheck/`;
		const userInfo = {
			userId: "rahul2911",
			questionId: 2,
			answer: "answer2"
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: false,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{
				type: types.VALIDATE_SECURITY_QUESTIONS_FALIURE,
				payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateSecurityQuestionsData("")).catch(error => {
			//expect.assertions(1);
			//Promise.reject(error);
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
			//expect(error).rejects.toMatch('error');
		});
	}, 60000);

	test("creates VALIDATE_USER_ID_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/forgotpassword/`;
		const userId = "vid_1234";
		const pathparams = userId;
		fetchMock.getOnce(endpoint  + pathparams, {
			resData: {
				questionId: "q1",
				statusCode: 200,
				success: true,
				timestamp: 1635939567678,
				userId: "vid_1234"
			},
			headers: { "content-type": "application/json" }
		});
		
		const expectedActions = [
			{
				type: types.VALIDATE_USER_ID_FALIURE,
				payload: {
					data:{
						questionId: "q1",
						statusCode: 200,
						success: true,
						timestamp: 1635939567678,
						userId: "vid_1234"
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateUserIdData(userId)).then((res) => {
			// return of async actions
			console.log("sdsd",res)
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates VALIDATE_USER_ID_FALIURE when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/forgotpassword/`;
		const userId = "rahul2911";
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 500,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{
				type: types.VALIDATE_USER_ID_FALIURE,
				payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.validateUserIdData("")).catch(error => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch("error");
		});
	}, 60000);

	test("creates FETCH_FORGOT_PASSWORD_DATA_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += "&screenName=forgotPassword";

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{ type: types.FETCH_FORGOT_PASSWORD_DATA_BEGIN },
			{
				type: types.FETCH_FORGOT_PASSWORD_DATA_SUCCESS,
				payload: {
					data: {
						userId: "rahul2911",
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(actions.fetchForgotPasswordData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates FETCH_FORGOT_PASSWORD_DATA_FAILURE when fetching data has been done", done => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += "&screenName=forgotPassword";

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 500,
				success: false,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{ type: types.FETCH_FORGOT_PASSWORD_DATA_BEGIN },
			{
				type: types.FETCH_FORGOT_PASSWORD_DATA_FAILURE,
				payload: {
					data: {}
				}
			}
		];
		const store = mockStore({});
		setTimeout(function() {
			done();
		}, 20000);

		return store.dispatch(actions.fetchForgotPasswordData("", "")).catch(error => {
			expect.assertions(1);
			Promise.reject(error);
			expect(error).rejects.toMatch("error");
		});
		// return of async actions
	}, 60000);
});

//Reducers Checking for ForgotPasswordForm
describe("Reducers checking for ForgotPasswordForm", () => {
	it("should return the initial state", () => {
		expect(forgotPasswordReducer(undefined, {})).toEqual(initialState.forgotPasswordReducer);
	}, 60000);

	it("should handle FETCH_FORGOT_PASSWORD_DATA_BEGIN", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.FETCH_FORGOT_PASSWORD_DATA_BEGIN
				}
			)
		).toMatchObject({
			loading: true,
			error: null
		});
	}, 60000);
	it("should handle FETCH_FORGOT_PASSWORD_DATA_SUCCESS", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.FETCH_FORGOT_PASSWORD_DATA_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: false,
			forgotPasswordData: "my test"
		});
	}, 60000);
	it("should handle FETCH_FORGOT_PASSWORD_DATA_FAILURE", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.FETCH_FORGOT_PASSWORD_DATA_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: false,
			forgotPasswordData: {},
			error: "my test error"
		});
	}, 60000);

	it("should handle VALIDATE_USER_ID_SUCCESS", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.VALIDATE_USER_ID_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: false,
			validatedUserIdData: "my test"
		});
	}, 60000);

	it("should handle VALIDATE_USER_ID_FALIURE", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.VALIDATE_USER_ID_FALIURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: false,
			validatedUserIdData: {},
			error: { error: "my test error" }
		});
	}, 60000);

	it("should handle VALIDATE_SECURITY_QUESTIONS_SUCCESS", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.VALIDATE_SECURITY_QUESTIONS_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: false,
			validatedSecurityQuestionsData: "my test"
		});
	}, 60000);

	it("should handle VALIDATE_SECURITY_QUESTIONS_FALIURE", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.VALIDATE_SECURITY_QUESTIONS_FALIURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: false,
			validatedSecurityQuestionsData: {},
			error: { error: "my test error" }
		});
	}, 60000);

	it("should handle RESET_USER_PASSWORD_DATA_SUCCESS", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.RESET_USER_PASSWORD_DATA_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: false,
			resetUserPasswordData: "my test"
		});
	}, 60000);

	it("should handle RESET_USER_PASSWORD_DATA_FAILURE", () => {
		expect(
			forgotPasswordReducer(
				{},
				{
					type: types.RESET_USER_PASSWORD_DATA_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: false,
			resetUserPasswordData: {},
			error: { error: "my test error" }
		});
	}, 60000);
});

//Actions (((updatePassword Actions))) test for  ForgotPasswordForm
describe("Actions test for forgotPasswordForm", () => {
	// Actions for fetch Config JSon
	it("should create an action to fetch config data begin", () => {
		const expectedAction = {
			type: types.FETCH_UPDATE_PASSWORD_DATA_BEGIN
		};
		expect(update_actions.fetchUpdatePasswordDataBegin()).toEqual(expectedAction);
	}, 60000);

	it("should create an action to fetch config data success", () => {
		const expectedAction = {
			type: types.FETCH_UPDATE_PASSWORD_DATA_SUCCESS,
			payload: {
				updatePasswordData: "test"
			}
		};
		expect(update_actions.fetchUpdatePasswordDataSuccess("test")).toMatchObject(expectedAction);
	}, 60000);
	it("should create an action to fetch config data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.FETCH_UPDATE_PASSWORD_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(update_actions.fetchUpdatePasswordDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);

	// Actions for fetch validateForgotPasswordResetUserPassword Data JSon
	it("should create an action to fetch validate updateUserPasswordData data success", () => {
		const data = {
			updateUserPasswordData: {
				userId: "rahul2911",
				loginAttemptsRemaining: 4
			}
		};

		const expectedAction = {
			type: types.UPDATE_USER_PASSWORD_DATA_SUCCESS,
			payload: {
				updatePasswordDataSuccess: data
			}
		};
		expect(update_actions.updateUserPasswordDataSuccess(data)).toMatchObject(expectedAction);
	}, 60000);

	it("should create an action to fetch validate updateUserPasswordData data error", () => {
		const err = "Error occured";
		const expectedAction = {
			type: types.UPDATE_USER_PASSWORD_DATA_FAILURE,
			payload: {
				error: err
			}
		};
		expect(update_actions.updateUserPasswordDataFailure(err)).toMatchObject(expectedAction);
	}, 60000);
});

//Service call checking for ForgotPasswordForm
describe("async actions test", () => {
	afterEach(() => {
		fetchMock.restore();
	});

	test("creates UPDATE_USER_PASSWORD_DATA_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/changepassword/`;
		const updateUserPasswordDataPost = {
			authToken: "",
			password: "Password@12345",
			userId: "rahul2911",
			oldPassword: "Password@1234",
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 400,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{
				type: types.UPDATE_USER_PASSWORD_DATA_SUCCESS,
				payload: {
					updateUserPasswordData: {
						userId: "rahul2911",
						loginAttemptsRemaining: 4,
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(update_actions.updateUserPasswordData(updateUserPasswordDataPost)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates UPDATE_USER_PASSWORD_DATA_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/changepassword/`;
		const updateUserPasswordDataPost = {
			authToken: "",
			password: "Password@12345",
			userId: "rahul2911",
			oldPassword: "Password@1234",
		};
		fetchMock.getOnce(endpoint, {
			resData: {
				statusCode: 400,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{
				type: types.UPDATE_USER_PASSWORD_DATA_SUCCESS,
				payload: {
					updateUserPasswordData: {
						userId: "rahul2911",
						loginAttemptsRemaining: 4,
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(update_actions.updateUserPasswordData("","Password@12345", "rahul2911","Password@1234")).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);
	test("creates FETCH_UPDATE_PASSWORD_DATA_SUCCESS when fetching data has been done", () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += "&screenName=updatePassword";

		fetchMock.getOnce(endpoint + queryparams, {
			resData: {
				statusCode: 200,
				success: true,
				data: "do something"
			},
			headers: { "content-type": "application/json" }
		});

		const expectedActions = [
			{ type: types.FETCH_UPDATE_PASSWORD_DATA_BEGIN },
			{
				type: types.FETCH_UPDATE_PASSWORD_DATA_SUCCESS,
				payload: {
					data: {
						userId: "rahul2911",
						consumerAccountId: 7
					}
				}
			}
		];
		const store = mockStore({});

		return store.dispatch(update_actions.fetchUpdatePasswordData(languageId, stateId)).then(() => {
			// return of async actions
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		});
	}, 60000);

	test("creates FETCH_UPDATE_PASSWORD_DATA_FAILURE when fetching data has been done", async () => {
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
		let queryparams = `languageId=${languageId}`;
		queryparams += `&stateId=${stateId}`;
		queryparams += "&screenName=updatePassword";

		fetchMock.getOnce(endpoint + queryparams, () => {
			Promise.reject({
				error: "Something bad happened :("
			});
		});

		const expectedActions = [
			{ type: types.FETCH_UPDATE_PASSWORD_DATA_BEGIN },
			{
				type: types.FETCH_UPDATE_PASSWORD_DATA_FAILURE,
				payload: {
					data: {
						userId: "rahul2911",
						consumerAccountId: 7
					}
				}
			}
		];
		/*
		it("dispatches GET_USERS action and returns an error", async () => {
			mockAxios.get.mockImplementationOnce(() =>
				Promise.reject({
					error: "Something bad happened :("
				})
			);

			try {
				await store.dispatch(getUsers());
			} catch {
				const actions = store.getActions();

				expect.assertions(3);
				expect(actions[0].type).toEqual("GET_USERS_PENDING");
				expect(actions[1].type).toEqual("GET_USERS_REJECTED");
				expect(actions[1].payload.error).toEqual("Something bad happened :(");
			}
		}); */

		const store = mockStore({});

		try {
			await store.dispatch(update_actions.fetchUpdatePasswordData(languageId, stateId));
		} catch {
			let attempt = 1;
			if (attempt < CONFIG.api.attemptAllowed) {
				setTimeout(() => {
					store.dispatch(update_actions.fetchUpdatePasswordData(languageId, stateId));
				}, 3000);
			} else {
				attempt = 0;
				store.dispatch(update_actions.fetchUpdatePasswordDataFailure("Something went wrong"));
			}
			expect(store.getActions()[0].type).toEqual(expectedActions[0].type);
		}
	}, 60000);
});

//Reducers Checking for ForgotPasswordForm
describe("Reducers checking for ForgotPasswordForm", () => {
	it("should return the initial state", () => {
		expect(updatePasswordReducer(undefined, {})).toEqual(initialState.updatePasswordReducer);
	}, 60000);

	it("should handle FETCH_UPDATE_PASSWORD_DATA_BEGIN", () => {
		expect(
			updatePasswordReducer(
				{},
				{
					type: types.FETCH_UPDATE_PASSWORD_DATA_BEGIN
				}
			)
		).toMatchObject({
			loading: true,
			error: null
		});
	}, 60000);
	it("should handle FETCH_UPDATE_PASSWORD_DATA_SUCCESS", () => {
		expect(
			updatePasswordReducer(
				{},
				{
					type: types.FETCH_UPDATE_PASSWORD_DATA_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: false,
			updatePasswordData: "my test"
		});
	}, 60000);
	it("should handle FETCH_UPDATE_PASSWORD_DATA_FAILURE", () => {
		expect(
			updatePasswordReducer(
				{},
				{
					type: types.FETCH_UPDATE_PASSWORD_DATA_FAILURE,
					payload: {
						error: "my test error"
					}
				}
			)
		).toMatchObject({
			loading: false,
			error: "my test error"
		});
	}, 60000);
	it("should handle UPDATE_USER_PASSWORD_DATA_SUCCESS", () => {
		expect(
			updatePasswordReducer(
				{},
				{
					type: types.UPDATE_USER_PASSWORD_DATA_SUCCESS,
					payload: "my test"
				}
			)
		).toMatchObject({
			loading: false
		});
	}, 60000);
	it("should handle UPDATE_USER_PASSWORD_DATA_FAILURE", () => {
		expect(
			updatePasswordReducer(
				{},
				{
					type: types.UPDATE_USER_PASSWORD_DATA_FAILURE,
					payload: "my test error"
				}
			)
		).toMatchObject({
			loading: false,
			error: "my test error"
		});
	}, 60000);
});

//ForgotPasswordForm content section testing
describe("forgotPassword content section testing", () => {
	test("forgotPassword content section should have pages", async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		forgotPasswordPageData = await forgotPasswordService(languageId,stateId);
		forgotPasswordPageData = forgotPasswordPageData.data;
		const pages = forgotPasswordPageData.content.forgotPassword.content.pages;
		expect(pages).not.toBeNull();
		expect(pages).toBeDefined();
		expect(pages.length).toBeGreaterThan(0);
		pages.map(function(page) {
			expect(page.content).not.toBeNull();
			expect(page.content).toBeDefined();
			expect(page.content.headline).toBeDefined();
			expect(page.content.headline).not.toBeNull();
			expect(page.content.headline.text).not.toBeNull();
			expect(page.content.headline.iconDetails.url).not.toBeNull();
			expect(page.content.headline.iconDetails.url).toBeDefined();
			page.content.primaryField.map(function(field) {
				expect(field.fieldType).not.toBeNull();
				expect(field.fieldType).toBeDefined();
				expect(field.fieldLabel).not.toBeNull();
				expect(field.fieldLabel).toBeDefined();
				expect(field.validations).toBeDefined();
				expect(field.name).not.toBeNull();
				expect(field.name).toBeDefined();
			});
		});
	}, 60000);
	test("forgotPassword content section should have modal", () => {
		const modals = forgotPasswordPageData.content.forgotPassword.content.modal;
		expect(modals.length).toBeGreaterThan(0);
		modals.map(function(modal) {
			expect(modal.accountLockedModal).not.toBeNull();
			expect(modal.wrongUserIdModal).not.toBeNull();
		});
	}, 60000);
	test("forgotPassword content section should have primaryButton", () => {
		const primaryButtons = forgotPasswordPageData.content.forgotPassword.content.primaryButton;
		primaryButtons.map(function(primaryButton) {
			expect(primaryButton.href).not.toBeNull();
			expect(primaryButton.name).not.toBeNull();
		});
	}, 60000);
	test("forgotPassword content section should have secondaryButton", () => {
		const secondaryButtons = forgotPasswordPageData.content.forgotPassword.content.secondaryButton;
		secondaryButtons.map(function(secondaryButton) {
			expect(secondaryButton.href).not.toBeNull();
			expect(secondaryButton.href).toBeDefined();
			expect(secondaryButton.name).not.toBeNull();
			expect(secondaryButton.name).toBeDefined();
		});
	}, 60000);
	test("forgotPassword content section should have backToLoginLink", () => {
		const backToLoginLinks = forgotPasswordPageData.content.forgotPassword.content.backToLoginLink;
		backToLoginLinks.map(function(backToLoginLink) {
			expect(backToLoginLink.href).not.toBeNull();
			expect(backToLoginLink.href).toBeDefined();
			expect(backToLoginLink.name).not.toBeNull();
			expect(backToLoginLink.name).toBeDefined();
		});
	}, 60000);
	test("forgotPassword content section should have questions", () => {
		const questions = forgotPasswordPageData.content.forgotPassword.content.questions;
		questions.map(function(question) {
			expect(question.value).not.toBeNull();
			expect(question.value).toBeDefined();
		});
	}, 60000);
});
