
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import FormRadio from '../components/materialUI/formRadio/formRadio';
import { mount } from 'enzyme';
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
let fieldData = {
    "textAlign": "left",
    "defaultValue": "NO",
    "dataType": "",
    "fieldLabel": "",
    "name": "premiumInd",
    "options": [
        {
            "title": "Premium Amount",
            "value": "NO"
        },
        {
            "title": "Other Amount",
            "value": "YES"
        }
    ],
    "className": "extra-padding-right",
    "fieldType": "radio",
    "placeHolder": ""
}


describe('Material UI Form element Select Component Testing: ', () => {

	test('Form element Select Component should have all the required props',
		() => {
                render(
                    <FormRadio
                        field={fieldData}
                        fieldError={false}
                        errorMessage={''}
                        formData={"NO"}
                        isRequired={false}
                        handleChange={() => { }}
                        handleBlur={() => { }}
                        
                    />
                );
		});
	test('Form element Select Component with some data', () => {
        render(
            <FormRadio
                field={fieldData}
                fieldError={true}
                errorMessage={'Field Should have some data'}
                formData={"NO"}
                isRequired={false}
                handleChange={() => { }}
                handleBlur={() => { }}
            />
        );	
	});
	test('Form element Select Component with some data', () => {
		const handleChange = jest.fn();
		const DateInputComponent = mount(<FormRadio 
			field={fieldData}
			fieldError={true}
			errorMessage={'Field Should have some data'}
			formData={"NO"}
            isRequired={false}
			handleChange={handleChange} />).find('input');
        DateInputComponent.simulate('change', { target: {value: 'NO'} });
        expect(handleChange).toHaveBeenCalled();
        
    });
    it('check the type of value', () => { 
		const DateInputComponent = mount(<FormRadio 
			field={fieldData}
			fieldError={true}
			errorMessage={'Field Should have some data'}
			formData={"NO"}
            isRequired={false}
		/>);
        expect(DateInputComponent).toMatchSnapshot();
    });
});
