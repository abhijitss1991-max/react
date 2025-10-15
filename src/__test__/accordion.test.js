
import React from 'react';
import { render } from '@testing-library/react';
import '../matchMedia.mock';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import Accordion from '../containers/wizard/accordions';
import { WizardContext } from "../containers/wizard/contextProvider";
import { reduxForm } from 'redux-form';

Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let accordionData = { "input": { "name": "OtherIncomeEmploymentQuestions.retirementIncome.type", "value": "" }, "meta": { "active": false, "asyncValidating": false, "autofilled": false, "dirty": false, "form": "wizard", "initial": "", "invalid": false, "pristine": true, "submitting": false, "submitFailed": false, "touched": false, "valid": true, "visited": false }, "members": [{ "label": "RST1 RST3 III", "value": 1, "personNameIndex": 1, "age": 29, "gender": "Male", "isHead": true, "dob": "1992-05-06T14:40:00.000Z", "appDate": "2021-09-14T14:40:00.000Z" }, { "label": "m1 m Jr", "value": 2, "personNameIndex": 2, "age": 29, "gender": "FEMALE", "isHead": false, "dob": "1991-11-27T09:39:00.000Z" }], "id": "18.8.1", "ivalue": "Yes", "type": "", "style": "custom-radio", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "label": "Is anyone in your household currently receiving retirement Income? ", "required": true, "placeholder": "", "validations": [{ "message": "Please select Yes or No", "validation": "IsMandatory" }], "currentStepIndex": 11, "fields": [{ "component": "radio", "api_key": "otherIncomeGrouping.retirementIncomeInd", "confirmBeforeClear": true, "name": "type", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Is anyone in your household currently receiving retirement Income? ", "style": { "colWidth": "", "class": "custom-radio" }, "id": "18.8.1", "validations": [{ "message": "Please select Yes or No", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "Yes" }], "section": { "name": "retirementIncome", "id": "18.8", "fields": [{ "component": "radio", "api_key": "otherIncomeGrouping.retirementIncomeInd", "confirmBeforeClear": true, "name": "type", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Is anyone in your household currently receiving retirement Income? ", "style": { "colWidth": "", "class": "custom-radio" }, "id": "18.8.1", "validations": [{ "message": "Please select Yes or No", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "Yes" }] }, "fIndex": 0 };
let selectData = require('./__mocks__/selectMockData.js');


describe('Material UI Form element Accordion Component Testing: ', () => {
    test('addMore data should not be null', async () => {
        
        //accordionData = Object.entries(accordionData);
        expect(accordionData['section']).not.toBeNull();
        expect(accordionData['fields']).not.toBeNull();
    }, 60000);

    test('Form element Accordion Component should have all the required props',
        () => {
            let members=[{ "label": "RST1 RST3 III", "value": 1, "personNameIndex": 1, "age": 29, "gender": "Male", "isHead": true, "dob": "1992-05-06T14:40:00.000Z", "appDate": "2021-09-14T14:40:00.000Z" }]
            let currentStepIndex = 1;
            const removebuttonCC = jest.fn();
            const onAddMember = jest.fn();
            const updateSubFields = jest.fn();
            const onsubfieldsblur = jest.fn();
            const onCustomModalClose = jest.fn();
            const onChangedDataMap = jest.fn();
            const onChangeSelectedMelissaData = jest.fn();
            /* for(const elem in accordionData){
                if (accordionData) { */
                        render(reduxForm(
                            <WizardContext.Provider value={{
                                members,
                                currentStepIndex,
                                removebuttonCC,
                                onAddMember,
                                updateSubFields,
                                onsubfieldsblur,
                                onCustomModalClose,
                                onChangedDataMap,
                                onChangeSelectedMelissaData
                            }}>
                            <Accordion
                                members = {accordionData['members']}
                                subFields={accordionData['subFields']}
                                fields={accordionData['fields']}
                                section={accordionData['section']}
                            />
                            </WizardContext.Provider>
                        ));
                    
        });
    test('Form element Accordion Component with some data', () => {
        let members=[{ "label": "RST1 RST3 III", "value": 1, "personNameIndex": 1, "age": 29, "gender": "Male", "isHead": true, "dob": "1992-05-06T14:40:00.000Z", "appDate": "2021-09-14T14:40:00.000Z" }]
            let currentStepIndex = 1;
            const removebuttonCC = jest.fn();
            const onAddMember = jest.fn();
            const updateSubFields = jest.fn();
            const onsubfieldsblur = jest.fn();
            const onCustomModalClose = jest.fn();
            const onChangedDataMap = jest.fn();
            const onChangeSelectedMelissaData = jest.fn();
       /*  for(const elem in accordionData){
            if (accordionData) { */
                    render(reduxForm(
                        <WizardContext.Provider value={{
                            members,
                            currentStepIndex,
                            removebuttonCC,
                            onAddMember,
                            updateSubFields,
                            onsubfieldsblur,
                            onCustomModalClose,
                            onChangedDataMap,
                            onChangeSelectedMelissaData
                        }}>
                        <Accordion
                            subFields={accordionData['subFields']}
                            fields={accordionData['fields']}
                            section={accordionData['section']}
                            members = {accordionData['members']}
                        />
                        </WizardContext.Provider>
                    ));
                
    });



});
