
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import { signUpService } from '../actions/signUp/signUpService';
import PasswordStrengthProgressBar
	from '../components/passwordStrengthProgressBar/passwordStrengthProgressBar';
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


describe('PasswordStrengthProgressBar Component Testing: ', () => {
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

	test('PasswordStrengthProgressBar Component should have all the required props',
		() => {
			signUpData.content.createAccount.content.userLoginDetails
				.forEach((elem) => {
					if(elem.fieldType.toLowerCase() === 'progressbar'){
						if(elem.guidelineInfo && elem.guidelineInfo
							.content.guidelines.length){
							render(
								<PasswordStrengthProgressBar
									passwordStrength={''}
									passwordStrengthProgress={0}
									item={elem}
								/>
							);
						}
					}
				});
		});
	test('PasswordStrengthProgressBar Component should when weak', () => {
		signUpData.content.createAccount.content.userLoginDetails
			.forEach((elem) => {
				if(elem.fieldType.toLowerCase() === 'progressbar'){
					if(elem.guidelineInfo && elem.guidelineInfo.content
						.guidelines.length){
						render(
							<PasswordStrengthProgressBar
								passwordStrength={'Weak'}
								passwordStrengthProgress={33}
								item={elem}
							/>
						);
					}
				}
			});
	});
	test('PasswordStrengthProgressBar Component should when medium', () => {
		signUpData.content.createAccount.content.userLoginDetails
			.forEach((elem) => {
				if(elem.fieldType.toLowerCase() === 'progressbar'){
					if(elem.guidelineInfo && elem.guidelineInfo
						.content.guidelines.length){
						render(
							<PasswordStrengthProgressBar
								passwordStrength={'Medium'}
								passwordStrengthProgress={66}
								item={elem}
							/>
						);
					}
				}
			});
	});
	test('PasswordStrengthProgressBar Component should when strong', () => {
		signUpData.content.createAccount.content.userLoginDetails
			.forEach((elem) => {
				if(elem.fieldType.toLowerCase() === 'progressbar'){
					if(elem.guidelineInfo && elem.guidelineInfo
						.content.guidelines.length){
						render(
							<PasswordStrengthProgressBar
								passwordStrength={'Strong'}
								passwordStrengthProgress={100}
								item={elem}
							/>
						);
					}
				}
			});
	});
});
