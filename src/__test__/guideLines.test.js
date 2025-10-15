
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import { signUpService } from '../actions/signUp/signUpService';
import GuideLines from '../components/guideLines/guideLines';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let signUpData = {};
const data = require('./__mocks__/createAccountMockData.json');

describe('GuideLines Component Testing: ', () => {
	test('signUpService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		signUpData = await signUpService(languageId, stateId);
		//signUpData = data;
		expect(signUpData.statusCode).toBe(200);
		signUpData = signUpData.data;
		expect(signUpData.config).not.toBeNull();
		expect(signUpData.content).not.toBeNull();
	}, 60000);

	test('Form element GuideLines Component should have all the required props',
		() => {
			signUpData.content.createAccount.content.userLoginDetails
				.forEach((elem) => {
					if(elem.fieldType.toLowerCase() === 'input'){
						if(elem.guidelineInfo && elem.guidelineInfo
							.content.guidelines.length){
							render(
								<GuideLines
									{...elem.guidelineInfo.content}
								/>
							);
						}
					}
				});
		});

		test('Form element GuideLines Component should have all the required props for else',
		() => {
			
					
						
							render(
								<GuideLines
								//customClassName ={}
								 iconDetails ={{url:""}}
								//title ={}
								 guidelines ={[]}
								/>
							);
						
					
				
		});
});
