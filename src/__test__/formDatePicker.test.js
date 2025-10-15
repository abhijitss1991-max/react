

import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import { mount } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import FormDatePicker from '../components/materialUI/formDatePicker/formDatePicker';
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let props = {};
//const data = require("./__mocks__/createAccountMockData.json");

describe('Material UI Form element Select Component Testing: ', () => {
	test('signUpService data should not be null',  () => {
		props = {
            "field": {
                "isRequired": 1,
                "textAlign": "left",
                "dataType": "date",
                "fieldLabel": "Expiration Date",
                "format": "MM/yyyy",
                "name": "expDate",
                "className": "extra-padding-left",
                "validations": [
                    {
                        "validationRule": "",
                        "errorMessage": "Expiration Date is required",
                        "type": "empty"
                    },
                    {
                        "validationRule": "disablePast",
                        "errorMessage": "Past dates are not allowed",
                        "type": "validDate"
                    }
                ],
                "fieldType": "input",
                "placeHolder": "Expiration Date",
                "maxLength": "12",
                "pickerShowType": [
                    "year",
                    "month"
                ]
            },
            "fieldError": false,
            "isClearable": true,
            "disabled": true,
            "format": "MM/yyyy",
            "pickerShowTypeExists": true,
            "pickerShowType": [
                "year",
                "month"
            ]
        }
		
		expect(props.field).not.toBeNull();
		expect(props.formData).not.toBeNull();
	});

	test('Form element Select Component should have all the required props',
		() => {
            render(
                <FormDatePicker
                    {...props}
                />
            );
		});
	test('Form element Select Component with some data', () => {
		const handleDateChange = jest.fn();
        const DateInputComponent = mount(<FormDatePicker {...props} handleDateChange={handleDateChange} />).find('input');
        DateInputComponent.simulate('change', { target: {value: '2018-01-22'} });
        expect(handleDateChange).toHaveBeenCalled();
        
    });
    it('check the type of value', () => { 
        const DateInputComponent = mount(<FormDatePicker {...props} />);
        expect(DateInputComponent).toMatchSnapshot();
    });
});
