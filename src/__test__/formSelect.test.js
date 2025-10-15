
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import { signUpService } from '../actions/signUp/signUpService';
import FormSelect from '../components/materialUI/formSelect/formSelect';
import axios from "axios";
import { mount } from 'enzyme';
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let signUpData = {};
let fieldData = {
	"fieldType": "Select",
	"dataType": "",
	"fieldLabel": "Choose a Security Question <span class=\"MuiFormLabel-asterisk\">*<\/span>",
	"validations": [
		{
			"type": "empty",
			"validationRule": "",
			"errorMessage": "Select your Security question"
		}
	],
	"placeHolder": "",
	"maxLength": "",
	"minLength": "",
	"minValue": "",
	"maxValue": "",
	"prefix": "",
	"suffix": "",
	"name": "questionId",
	"isRequired": 1,
	"options": [
		{
			"title": "Choose a Security Question <span class=\"MuiFormLabel-asterisk\">*<\/span>",
			"value": "q0"
		},
		{
			"title": "Who is your favorite actor?",
			"value": "q1"
		},
		{
			"title": "What is the name of your high school?",
			"value": "q2"
		},
		{
			"title": "What is your favorite movie?",
			"value": "q3"
		},
		{
			"title": "What street did you grow up on?",
			"value": "q4"
		},
		{
			"title": "What is your favorite social media website?",
			"value": "q5"
		},
		{
			"title": "What is your mother's maiden name?",
			"value": "q6"
		},
		{
			"title": "What was your favorite place to visit as a child?",
			"value": "q7"
		},
		{
			"title": "In what city were you born?",
			"value": "q8"
		},
		{
			"title": "What is the name of your favorite pet?",
			"value": "q9"
		}
	],
	"hint": "",
	"textAlign": "left",
	"defaultValue": "q0",
	"href": ""
};
const data = require("./__mocks__/createAccountMockData.json");

//const data = require('./__mocks__/createAccountMockData.json');

// jest.mock('./service.ts', () => {
//   const mockedService = {
//     uploadSomething: jest.fn()
//   };
//   return {
//     Service: jest.fn(() => mockedService)
//   };
// });

describe('Material UI Form element Select Component Testing: ', () => {
	test('signUpService data should not be null', async () => {
		//signUpData = await signUpService(languageId, stateId);
		//signUpData = data;
		axios.post = jest.fn().mockResolvedValue(data);
		signUpData = await signUpService(languageId, stateId);
		expect(signUpData.statusCode).toBe(200);
		signUpData = signUpData.data;
		expect(signUpData.config).not.toBeNull();
		expect(signUpData.content).not.toBeNull();
	}, 60000);

	test('Form element Select Component should have all the required props',
		() => {
			signUpData.content.createAccount.content.securityQuestions.fields[0]
				.subFields.forEach((elem) => {
					if(elem.fieldType.toLowerCase() === 'select'){
						render(
							<FormSelect
								field={elem}
								fieldError={false}
								errorMessage={''}
								formData={'q1'}
								handleChange={() => { }}
								handleBlur={() => { }}
								
							/>
						);
					}
				});
		});
	test('Form element Select Component with some data', () => {
		signUpData.content.createAccount.content.securityQuestions
			.fields[0].subFields.forEach((elem) => {
				if(elem.fieldType.toLowerCase() === 'select'){
					render(
						<FormSelect
							field={elem}
							fieldError={true}
							errorMessage={'Field Should have some data'}
							formData={'q0'}
							handleChange={() => { }}
							handleBlur={() => { }}
						/>
					);
				}
			});
	});
	test('Form element Select Component with some data', () => {
		const handleChange = jest.fn();
		const DateInputComponent = mount(<FormSelect 
			field={fieldData}
			fieldError={true}
			errorMessage={'Field Should have some data'}
			formData={'q0'}
			handleChange={handleChange} />).find('input');
        DateInputComponent.simulate('change', { target: {value: 'q4'} });
        expect(handleChange).toHaveBeenCalled();
        
    });
    it('check the type of value', () => { 
		const DateInputComponent = mount(<FormSelect 
			field={fieldData}
			fieldError={true}
			errorMessage={'Field Should have some data'}
			formData={'q0'}
		/>);
        expect(DateInputComponent).toMatchSnapshot();
    });
});
