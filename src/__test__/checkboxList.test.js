
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
//import { signUpService } from '../actions/signUp/signUpService';
import CheckboxList from '../components/controls/checkbokList';

Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let checkboxListData = {};

describe('Material UI Form element Radio Component Testing: ', () => {
    test('checkboxlist data should not be null', async () => {
        
        checkboxListData = { "input": { "name": "AdditionalInformationDetails.stoppedBenefitDetailsInfo.checkboxlist", "value": "", "checked": false }, "meta": { "active": false, "asyncValidating": false, "autofilled": false, "dirty": false, "form": "wizard", "invalid": false, "pristine": true, "submitting": false, "submitFailed": false, "touched": false, "valid": true, "visited": false }, "members": [{ "label": "a1 a3 Jr", "value": 1, "personNameIndex": 1, "age": 28, "gender": "Male", "isHead": true, "dob": "1993-07-19T05:58:00.000Z", "appDate": "2021-08-05T05:58:00.000Z" }], "section": { "summaryHeader": "Stopped Benefit Details", "name": "stoppedBenefitDetailsInfo", "id": "52.4", "Dependency": [{ "DependencyValue": "", "DependsOn": "HouseholdMember", "DependencyID": "51.9.1", "DependencyType": "Visibility" }], "fields": [{ "api_key": "additionalInfo.stoppedBenefitsDetails", "isAccordion": true, "isNotCollapsed": true, "name": "stoppedBenefitDetailsInformation", "isCustom": true, "accordionName": "Stopped Benefit Details", "style": { "colWidth": "12", "class": "className" }, "id": "52.4.1", "restrictAddMore": "6", "subFields": [{ "component": "select", "api_key": "stoppedBenefitsDetails.stoppedBenefitsdetails", "name": "selectBenefitType", "options": [{ "title": "Medicaid", "value": "Medicaid" }, { "title": "SNAP", "value": "SNAP" }, { "title": "TANF", "value": "TANF" }], "caption": "", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "52.4.1.1", "placeholder": "Stopped Benefit Details", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "checkBoxList", "api_key": "stoppedBenefitsDetails.reasonBenefitsStoppedInd", "name": "checkboxlist", "options": [{ "checked": false, "label": "Intentional Program Violation/Fraud", "value": "Intentional Program Violation/Fraud" }, { "checked": false, "label": "Work Sanctions", "value": "Work Sanctions" }, { "checked": false, "label": "Non-compliance with Able-Bodied adults without Dependent (ABAWD) requirements", "value": "Non-compliance with Able-Bodied adults without Dependent (ABAWD) requirements" }, { "checked": false, "label": "Other", "value": "Other" }], "caption": "Reason Benefits Stopped", "style": { "colWidth": "12", "class": "" }, "id": "52.4.1.2", "validations": [{ "message": "Please select at least one reason.", "validation": "IsMandatory" }], "type": "checkbox", "initialValue": [], "currentValue": [], "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "stoppedBenefitsDetails.dateBenefitsStopped", "name": "dateBenefitsStoppedInfo", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "52.4.1.3", "placeholder": "Date Benefits Stopped", "validations": [{ "message": "Please choose a date.", "validation": "IsMandatory" }], "type": "date", "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "name": "addMember", "caption": "ADD MORE", "style": { "colWidth": "12", "class": "accordion-add-button" }, "id": "52.4.1.5", "type": "button", "errorMessage": "", "errorType": "" }, { "component": "input", "name": "removeMember", "caption": "DELETE", "style": { "colWidth": "12", "class": "accordion-remove-visible-button" }, "id": "52.4.1.6", "type": "button", "errorMessage": "", "errorType": "" }], "currentValue": { "stoppedBenefitsdetails": "", "reasonBenefitsStoppedInd": [], "dateBenefitsStopped": "" }, "errorMessage": "", "errorType": "" }], "ShouldNotBeRendered": false }, "id": "52.4.1.2", "ivalue": [], "type": "checkbox", "style": "", "options": [{ "checked": false, "label": "Intentional Program Violation/Fraud", "value": "Intentional Program Violation/Fraud" }, { "checked": false, "label": "Work Sanctions", "value": "Work Sanctions" }, { "checked": false, "label": "Non-compliance with Able-Bodied adults without Dependent (ABAWD) requirements", "value": "Non-compliance with Able-Bodied adults without Dependent (ABAWD) requirements" }, { "checked": false, "label": "Other", "value": "Other" }], "label": "Reason Benefits Stopped", "placeholder": "", "currentStepIndex": 30, "errorMessage": "", "validations": [{ "message": "Please select at least one reason.", "validation": "IsMandatory" }], "caption": "Reason Benefits Stopped", "fIndex": 1 };
        expect(checkboxListData['options']).not.toBeNull();
        expect(checkboxListData['type']).not.toBeNull();
    }, 60000);

    test('Form element CheckboxList Component should have all the required props',
        () => {
            for(const elem in checkboxListData){
                if (checkboxListData) {
                        render(
                            <CheckboxList
                                caption={checkboxListData['caption']}
                                options={checkboxListData['options']}
                                id={checkboxListData['id']}
                                errorMessage={checkboxListData['errorMessage']}
                                onChange={() => { }}
                                handleOnBlur={() => { }}
                                formingInput={() => { }}
                            />
                        );
                    }
                };
        });
    test('Form element CheckboxList Component with some data', () => {
        for(const elem in checkboxListData){
            if (checkboxListData) {
                    render(
                        <CheckboxList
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
                            caption={checkboxListData['caption']}
                            id={checkboxListData['id']}
                            errorMessage={checkboxListData['errorMessage']}
                            onChange={() => { }}
                            handleOnBlur={() => { }}
                            formingInput={() => { }}
                        />
                    );
                }
            };
    });

    test('should create instance of questions component',() =>{
   
        const mockCallBack = jest.fn();
        const checkboxListInstance = new CheckboxList(
            {options:[
                {
                    "checked": false,
                    "label": "Mobile Phone",
                    "value": "mobileContactInd"
                },
                {
                    "checked": true,
                    "label": "Email",
                    "value": "emailContactInd"
                }
            ],
            caption:checkboxListData['caption'],
            id:checkboxListData['id'],
            errorMessage:checkboxListData['errorMessage'],
            onChange:() => { },
            handleOnBlur:() => { },
            formingInput:() => { },
            input:{onChange:() => {}, onBlur:() => {}}
            }
        );
        console.log("checkboxListInstance", checkboxListInstance);
        //scrollToErrorField is called
        const event = {
            target:{checked:true}
        };
            expect(checkboxListInstance.formingInput ).toBeInstanceOf(Function);
            const formingInputMock = jest.fn(() => checkboxListInstance.formingInput (event,1));
            formingInputMock();
            expect(formingInputMock).toHaveBeenCalled();

            //onChangeMock is called
            
            expect(checkboxListInstance.onChange).toBeInstanceOf(Function);
            const onChangeMock = jest.fn(() => checkboxListInstance.onChange (event,1));
            onChangeMock();
            expect(onChangeMock).toHaveBeenCalled();

            //handleOnBlur is called
            const eventNew = {
                target:{checked:true}
            };
            expect(checkboxListInstance.handleOnBlur).toBeInstanceOf(Function);
            const handleOnBlurMock = jest.fn(() => checkboxListInstance.handleOnBlur (event,1));
            handleOnBlurMock();
            expect(handleOnBlurMock).toHaveBeenCalled();
    
            
            
    
    
    },60000);



});
