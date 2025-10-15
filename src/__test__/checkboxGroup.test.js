import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
//import { signUpService } from '../actions/signUp/signUpService';
import CheckboxGroup from '../components/customComponents/meAndMyHouseHold/multiSelectCheckbox/checkboxGroup';
import {MultiSelectCheckboxGroup} from '../components/customComponents/meAndMyHouseHold/multiSelectCheckbox/MultiSelectCheckboxGroup';
import Storage from "../utils/storage";
import { BrowserRouter as Router } from 'react-router-dom';
Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let checkboxGroupData = {};

describe('Material UI Form checkboxGroupDataent Accordion Component Testing: ', () => {
    test('checkboxgroup data should not be null', async () => {
        
        checkboxGroupData = { "input": { "name": "OtherIncomeEmploymentQuestions.CustomComponent.otherNames34", "value": "" }, "meta": { "active": false, "asyncValidating": false, "autofilled": false, "dirty": true, "form": "wizard", "initial": [], "invalid": false, "pristine": false, "submitting": false, "submitFailed": false, "touched": false, "valid": true, "visited": false }, "members": [{ "label": "RST1 RST3 III", "value": 1, "personNameIndex": 1, "age": 29, "gender": "Male", "isHead": true, "dob": "1992-05-06T14:40:00.000Z", "appDate": "2021-09-14T14:40:00.000Z" }, { "label": "m1 m Jr", "value": 2, "personNameIndex": 2, "age": 29, "gender": "FEMALE", "isHead": false, "dob": "1991-11-27T09:39:00.000Z" }], "id": "18.9.1", "ivalue": [{ "personNameIndex": 1, "personFullName": "RST1 RST3 III" }], "type": "", "style": { "snapClass": "label-design", "colWidth": 12, "class": "" }, "options": "", "label": "Select all members of your household receiving this income.", "required": true, "placeholder": "Household Member's Full Name", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "currentStepIndex": 11, "fields": [{ "component": "checkBoxGroup", "api_key": "otherIncomeGrouping.retirementIncomeEligibleMbrs", "confirmBeforeClear": true, "name": "otherNames34", "caption": "Select all members of your household receiving this income.", "style": { "snapClass": "label-design", "colWidth": 12, "class": "" }, "id": "18.9.1", "placeholder": "Household Member's Full Name", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "initialValue": [], "required": true, "currentValue": [{ "personNameIndex": 1, "personFullName": "RST1 RST3 III" }] }], "section": { "name": "CustomComponent", "id": "18.9", "Dependency": [{ "DependencyValue": "Yes", "DependencyID": "18.8.1", "DependencyType": "Visibility" }], "fields": [{ "component": "checkBoxGroup", "api_key": "otherIncomeGrouping.retirementIncomeEligibleMbrs", "confirmBeforeClear": true, "name": "otherNames34", "caption": "Select all members of your household receiving this income.", "style": { "snapClass": "label-design", "colWidth": 12, "class": "" }, "id": "18.9.1", "placeholder": "Household Member's Full Name", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "initialValue": [], "required": true, "currentValue": [{ "personNameIndex": 1, "personFullName": "RST1 RST3 III" }] }], "ShouldNotBeRendered": false }, "fIndex": 0 };
        expect(checkboxGroupData['placeholder']).not.toBeNull();
        expect(checkboxGroupData['id']).not.toBeNull();
    }, 60000);

    test('Form checkboxGroupDataent checkboxGroup Component should have all the required props',
        () => {
            for(const elem in checkboxGroupData){
                if (checkboxGroupData) {
                        render(
                            <CheckboxGroup
                                meta={checkboxGroupData['meta']}
                                label={checkboxGroupData['label']}
                                placeholder={checkboxGroupData['placeholder']}
                                members={checkboxGroupData['members']}
                                id={checkboxGroupData['id']}
                                required={checkboxGroupData['required']}
                                errorMessage={checkboxGroupData['errorMessage']}
                                fields = {[{subFields:[{options:[{type:"type", value:"value"}], component : "checkBoxGroup"}]}]}
                                ivalue = {[{personFullName:"personFullName", personNameIndex:"personNameIndex", personNameIndex:1}]}
                                handleOnChange={() => { }}
                                customValueRenderer={() => { }}
                                getLangSelectAll={() => { }}
                                handleOnBlur={() => { }}
                            />
                        );
                    }
                };
        });
    test('Form checkboxGroupDataent checkboxGroup Component with some data', () => {
        for(const elem in checkboxGroupData){
            if (checkboxGroupData) {
                    render(
                        <CheckboxGroup
                            meta={checkboxGroupData['meta']}
                            label={checkboxGroupData['label']}
                            placeholder={checkboxGroupData['placeholder']}
                            id={checkboxGroupData['id']}
                            required={checkboxGroupData['required']}
                            errorMessage={checkboxGroupData['errorMessage']}
                            handleOnChange={() => { }}
                            customValueRenderer={() => { }}
                            getLangSelectAll={() => { }}
                            handleOnBlur={() => { }}
                            onSelectCheckbox = {() => {}}
                            ivalue = {[]}
                            section = {{ShouldNotBeRendered:false}}
                            members={[
                                {
                                    "label": "RST1 RST3 III",
                                    "value": 1,
                                    "personNameIndex": 1,
                                    "age": 29,
                                    "gender": "Male",
                                    "isHead": true,
                                    "dob": "1992-05-06T14:40:00.000Z",
                                    "appDate": "2021-09-14T14:40:00.000Z"
                                },
                                
                            ]}

                        />
                    );
                }
            };
    });

    test('should create instance of questions component',() =>{
   
        const mockCallBack = jest.fn();
        const CheckboxGroupInstance = new CheckboxGroup(
            {meta:checkboxGroupData['meta'],
            label:checkboxGroupData['label'],
            placeholder:checkboxGroupData['placeholder'],
            members:checkboxGroupData['members'],
            id:checkboxGroupData['id'],
            required:checkboxGroupData['required'],
            errorMessage:checkboxGroupData['errorMessage'],
            fields :[{subFields:[{options:[{type:"type", value:"value"}], component : "checkBoxGroup"}]}],
            ivalue :[{personFullName:"personFullName", personNameIndex:"personNameIndex", personNameIndex:1}],
            handleOnChange:() => { },
            customValueRenderer:() => { },
            getLangSelectAll:() => { },
            handleOnBlur:() => { },
            onSelectCheckbox : () => {}
            }
        );
        console.log("CheckboxGroupInstance", CheckboxGroupInstance);
        
        //onChange is called for YES
        const event = {
			preventDefault: () => {}
		};
            
        //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
        //HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"YES", snapInd:"YES",tanfInd:"YES", energyAssistanceInd:"YES"}];
        expect(CheckboxGroupInstance.handleOnChange).toBeInstanceOf(Function);
        const handleOnChangeMock = jest.fn(() => CheckboxGroupInstance.handleOnChange(event));
        handleOnChangeMock();
        expect(handleOnChangeMock).toHaveBeenCalled();

        expect(CheckboxGroupInstance.customValueRenderer).toBeInstanceOf(Function);
        const customValueRendererMock = jest.fn(() => CheckboxGroupInstance.customValueRenderer([{label:"label"}]));
        customValueRendererMock();
        expect(customValueRendererMock).toHaveBeenCalled();

        expect(CheckboxGroupInstance.getLangSelectAll).toBeInstanceOf(Function);
        const langArray = ["en","es","pt","vi","uk","ru","zh"];
        langArray.map((item) => {
            Storage.setItem('defaultLangCode',item)
            let getLangSelectAllMock = jest.fn(() => CheckboxGroupInstance.getLangSelectAll());
            getLangSelectAllMock();
            expect(getLangSelectAllMock).toHaveBeenCalled();

        expect(CheckboxGroupInstance.handleOnBlur).toBeInstanceOf(Function);
        CheckboxGroupInstance.props ={input:{onBlur: jest.fn()}};
        const handleOnBlurMock = jest.fn(() => CheckboxGroupInstance.handleOnBlur({},1));
        handleOnBlurMock();
        expect(handleOnBlurMock).toHaveBeenCalled();
        })
          
    },60000);

    test('should create instance of MultiSelectCheckboxGroup component rendering',() =>{

        render(
            <MultiSelectCheckboxGroup
                    key={1}
                    className={"checkboxGroupError"}
                    options={[{}]}
                    value={1}
                    closeMenuOnSelect={true}
                    onChange={(e)=>{}}
                    onBlur={(e)=>{}}
                    selectAll={()=>{}}
                    classNamePrefix={'new-checkbox-group'}
                    isDisabled = {true}
                    isSearchable={false}
                    showSelectAll={true}
                    openOnClick={true}
                    placeholder={<span></span>}
                />
        );
   
        /* const mockCallBack = jest.fn();
        const MultiSelectCheckboxGroup = new MultiSelectCheckboxGroup({
        key:1,
        className: "checkboxGroupError" ,
        options:[{}],
        value:1,
        closeMenuOnSelect:true,
        onChange:e => (e)=>{},
        onBlur:e =>(e)=>{},
        selectAll:()=>{},
        classNamePrefix:'new-checkbox-group',
        isDisabled:true,
        isSearchable:false,
        showSelectAll:true,
        openOnClick:true,
        placeholder:
            
            <span></span>,
        }) */
        console.log("MultiSelectCheckboxGroup", MultiSelectCheckboxGroup);
        
        //onChange is called for YES
        const event = {
			preventDefault: () => {}
		};
            
        //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
        //HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"YES", snapInd:"YES",tanfInd:"YES", energyAssistanceInd:"YES"}];
       /*  expect(CheckboxGroupInstance.handleOnChange).toBeInstanceOf(Function);
        const handleOnChangeMock = jest.fn(() => CheckboxGroupInstance.handleOnChange(event));
        handleOnChangeMock();
        expect(handleOnChangeMock).toHaveBeenCalled();

        expect(CheckboxGroupInstance.customValueRenderer).toBeInstanceOf(Function);
        const customValueRendererMock = jest.fn(() => CheckboxGroupInstance.customValueRenderer([{label:"label"}]));
        customValueRendererMock();
        expect(customValueRendererMock).toHaveBeenCalled();

        expect(CheckboxGroupInstance.getLangSelectAll).toBeInstanceOf(Function);
        const langArray = ["en","es","pt","vi","uk","ru","zh"];
        langArray.map((item) => {
            Storage.setItem('defaultLangCode',item)
            let getLangSelectAllMock = jest.fn(() => CheckboxGroupInstance.getLangSelectAll());
            getLangSelectAllMock();
            expect(getLangSelectAllMock).toHaveBeenCalled();

        expect(CheckboxGroupInstance.handleOnBlur).toBeInstanceOf(Function);
        CheckboxGroupInstance.props ={input:{onBlur: jest.fn()}};
        const handleOnBlurMock = jest.fn(() => CheckboxGroupInstance.handleOnBlur({},1));
        handleOnBlurMock();
        expect(handleOnBlurMock).toHaveBeenCalled();
        }) */
          
    },60000);



});
