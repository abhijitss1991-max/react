
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { Enzyme , mount } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
//import { signUpService } from '../actions/signUp/signUpService';
import Radio from '../components/controls/radio';

// Enzyme.configure({
//     adapter: new Adapter(),
//     disableLifecycleMethods: true
// });
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let radioData = {};

describe('Material UI Form radioDataent Radio Component Testing: ', () => {
    test('radio data should not be null', async () => {
        
        radioData = { "input": { "name": "OtherIncomeEmploymentQuestions.retirementIncome.type", "value": "" }, "meta": { "active": false, "asyncValidating": false, "autofilled": false, "dirty": false, "form": "wizard", "initial": "", "invalid": false, "pristine": true, "submitting": false, "submitFailed": false, "touched": false, "valid": true, "visited": false }, "members": [{ "label": "RST1 RST3 III", "value": 1, "personNameIndex": 1, "age": 29, "gender": "Male", "isHead": true, "dob": "1992-05-06T14:40:00.000Z", "appDate": "2021-09-14T14:40:00.000Z" }, { "label": "m1 m Jr", "value": 2, "personNameIndex": 2, "age": 29, "gender": "FEMALE", "isHead": false, "dob": "1991-11-27T09:39:00.000Z" }], "id": "18.8.1", "ivalue": "Yes", "type": "", "style": "custom-radio", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "label": "Is anyone in your household currently receiving retirement Income? ", "required": true, "placeholder": "", "validations": [{ "message": "Please select Yes or No", "validation": "IsMandatory" }], "currentStepIndex": 11, "fields": [{ "component": "radio", "api_key": "otherIncomeGrouping.retirementIncomeInd", "confirmBeforeClear": true, "name": "type", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Is anyone in your household currently receiving retirement Income? ", "style": { "colWidth": "", "class": "custom-radio" }, "id": "18.8.1", "validations": [{ "message": "Please select Yes or No", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "Yes" }], "section": { "name": "retirementIncome", "id": "18.8", "fields": [{ "component": "radio", "api_key": "otherIncomeGrouping.retirementIncomeInd", "confirmBeforeClear": true, "name": "type", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Is anyone in your household currently receiving retirement Income? ", "style": { "colWidth": "", "class": "custom-radio" }, "id": "18.8.1", "validations": [{ "message": "Please select Yes or No", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "Yes" }] }, "fIndex": 0 };
        //radioData = Object.entries(radioData);
        expect(radioData['options']).not.toBeNull();
        expect(radioData['type']).not.toBeNull();
    }, 60000);

    test('Form radioDataent Radio Component should have all the required props',
        () => {
                    render(
                            <Radio
                                options={radioData['options']}
                                meta={radioData['meta']}
                                label={radioData['label']}
                                ivalue={radioData['ivalue']}
                                disabled={radioData['disabled']}
                                id={radioData['id']}
                                required={radioData['required']}
                                tooltipRequired={radioData['tooltipRequired']}
                                errorMessage={radioData['errorMessage']}
                                onChange={()=>{}}
                                onBlur={()=>{}}
                            />
                        );
        });
    test('Form radioDataent Radio Component with some data', () => {
              render(
                        <Radio
                            options={[
                                {
                                    "title": "Yes",
                                    "value": "Yes"
                                },
                                {
                                    "title": "No",
                                    "value": "No"
                                }
                            ]}
                            meta={radioData['meta']}
                                label={'Custom Radio'}
                                ivalue={radioData['ivalue']}
                                disabled={radioData['disabled']}
                                id={radioData['id']}
                                required={radioData['required']}
                                tooltipRequired={radioData['tooltipRequired']}
                                errorMessage={radioData['errorMessage']}
                            onChange={()=>{}}
                            onBlur={()=>{}}
                        />
                    );
    });
    
    it('should call onChange prop with input value', () => {
		const onChange = jest.fn();
		const DateInputComponent = mount(<Radio 
			options={[
                {
                    "title": "Yes",
                    "value": "Yes"
                },
                {
                    "title": "No",
                    "value": "No"
                }
            ]}
            meta={radioData['meta']}
            label={'Custom Radio'}
            ivalue={radioData['ivalue']}
            disabled={radioData['disabled']}
            id={radioData['id']}
            required={radioData['required']}
            tooltipRequired={radioData['tooltipRequired']}
            errorMessage={radioData['errorMessage']}
            onChange={onChange} 
        />).find('input');
        DateInputComponent.simulate('change', { target: {value: 'Yes'} });
        expect(onChange).toHaveBeenCalled();
    });

   /*  it('should call onChange prop with input value', () => {

        const onChange = jest.fn();
        //const component = Enzyme.mount(<Input onChange={onChange} value="custom value" />);
        const component = mount(<Radio onChange={onChange} id="15.6" value="value" />);
        const event = {target: {name: "username", id: "15.6"}};
        const fnd = component.find('input').at(0);
        //console.log(fnd);
        component.simulate('change',event);
        expect(onChange).toBeCalled();
    }); */

});
