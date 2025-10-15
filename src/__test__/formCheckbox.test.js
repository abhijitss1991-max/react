
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import { loginService } from '../actions/login/loginService';
import FormCheckbox from '../components/materialUI/formCheckbox/formCheckbox';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let loginData = {};
const data = require("./__mocks__/loginMock.json");

describe('Material UI Form element Checkbox Component Testing: ', () => {
	test('loginService data should not be null', async () => {
		// loginData = await loginService(languageId, stateId);
		loginData = data;
		expect(loginData.statusCode).toBe(200);
		loginData = loginData.data;
		expect(loginData.config).not.toBeNull();
		expect(loginData.content).not.toBeNull();
	}, 60000);

	test('Form element Checkbox Component should have all the required props',
		() => {
			loginData.content.login.content.userLoginDetails.forEach((elem) => {
				if(elem.fieldType.toLowerCase() === 'checkbox'){
					render(
						<FormCheckbox
							field={elem}
							fieldError={true}
							errorMessage={''}
							formData={true}
							handleChange={() => { }}
						/>
					);
				}
			});
		});
});
