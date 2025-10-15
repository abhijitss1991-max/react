import React from "react";
import "../matchMedia.mock";
import { render } from "@testing-library/react";
import Enzyme from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import CONFIG from "../config/index";
import { signUpService } from "../actions/signUp/signUpService";
import FormInput from "../components/materialUI/formInput/formInput";
import axios from "axios";
jest.mock("axios");

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let signUpData = {};
const data = require("./__mocks__/createAccountMockData.json");

//const data = require('./__mocks__/createAccountMockData.json');
//console.log(data)

describe("Material UI Form element Input Component Testing: ", () => {
	test("signUpService data should not be null", async () => {
		//signUpData = await signUpService(languageId, stateId);
		//signUpData = data;
		axios.post = jest.fn().mockResolvedValue(data);
		signUpData = await signUpService(languageId, stateId);
		expect(signUpData.statusCode).toBe(200);
		signUpData = signUpData.data;
		expect(signUpData.config).not.toBeNull();
		expect(signUpData.content).not.toBeNull();
	}, 60000);

	test("Form element Input Component should have all the required props", () => {
		signUpData.content.createAccount.content.userLoginDetails.forEach(elem => {
			if (elem.fieldType.toLowerCase() === "input") {
				render(
					<FormInput
						field={elem}
						fieldError={false}
						errorMessage={""}
						formData={"Test"}
						handleChange={() => {}}
					/>
				);
			}
		});
	});
	test("Form element Input Component with some data", () => {
		signUpData.content.createAccount.content.userLoginDetails.forEach(elem => {
			if (elem.fieldType.toLowerCase() === "input") {
				render(
					<FormInput
						field={elem}
						fieldError={true}
						errorMessage={"Field Should have some data"}
						formData={""}
						handleChange={() => {}}
					/>
				);
			}
		});
	});
	test("Form element Input Component for password", () => {
		signUpData.content.createAccount.content.userLoginDetails.forEach(elem => {
			if (elem.fieldType.toLowerCase() === "input" && elem.name === "password") {
				render(
					<FormInput
						field={elem}
						fieldError={false}
						showPassword={true}
						errorMessage={"Field Should have some data"}
						formData={"Test"}
						handleChange={() => {}}
					/>
				);
			}
		});
	});
	test("Form element Input Component for confirm password", () => {
		signUpData.content.createAccount.content.userLoginDetails.forEach(elem => {
			if (elem.fieldType.toLowerCase() === "input" && elem.name === "confirmPassword") {
				render(
					<FormInput
						field={elem}
						fieldError={false}
						showPassword={true}
						errorMessage={"Field Should have some data"}
						formData={"Test"}
						handleChange={() => {}}
					/>
				);
			}
		});
	});
});
