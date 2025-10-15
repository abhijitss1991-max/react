
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import { mount } from 'enzyme';
//import { signUpService } from '../actions/signUp/signUpService';
import Select from '../components/controls/select';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from '../store/configureStore';
import {shallow} from 'enzyme'
const store = configureStore().store;

Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let selectData = {};

describe('Material UI Form selectDataent Select Component Testing: ', () => {
    test('select data should not be null', async () => {
        
        selectData = {"input": { "onChange":"()=>{}","onBlur": "()=>{}", "name": "EmploymentInformation.employerInformation.payFrequency", "value": "" }, "meta": { "active": false, "asyncValidating": false, "autofilled": false, "dirty": false, "form": "wizard", "invalid": false, "pristine": true, "submitting": false, "submitFailed": false, "touched": false, "valid": true, "visited": false }, "members": [{ "label": "a1 a3 Jr", "value": 1, "personNameIndex": 1, "age": 28, "gender": "Male", "isHead": true, "dob": "1993-07-19T05:58:00.000Z", "appDate": "2021-08-05T05:58:00.000Z" }], "section": { "summaryHeader": "Employer Details", "name": "employerInformation", "id": "15.4", "Dependency": [{ "DependencyValue": "", "DependsOn": "HouseholdMember", "DependencyID": "14.5.1", "DependencyType": "Visibility" }], "fields": [{ "component": "employeeDetails", "api_key": "employmentInformation.employerDetails", "isAccordion": true, "isNotCollapsed": true, "name": "employerInformation", "isCustom": true, "accordionName": "Employer Details", "style": { "colWidth": "12", "class": "className" }, "id": "15.4.1", "restrictAddMore": "6", "subFields": [{ "component": "input", "api_key": "employerDetails.employerName", "name": "employerName", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.1", "placeholder": "Employer Name", "validations": [{ "message": "Employer Name is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Employer Name is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "100", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.jobTitle", "name": "jobTitle", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.2", "placeholder": "Job Title", "validations": [{ "message": "Job Title is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Job Title is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "25", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.addressLine1", "tooltipRequired": { "tooltipDisplayOnInputEnd": true, "message": "In order to complete your Employment information you must provide a valid street address for the employer.", "required": true }, "name": "addressLine1", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.3", "placeholder": "Address Line 1", "validations": [{ "message": "Address Line 1 is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Address Line 1 is required.", "validation": "CheckRegex" }, { "definedValues": ["P.O BOX", "PO BOX", "POB", "Post Office Box", "P.O. Box"], "message": "Please enter a valid street address.", "validation": "TestPredefinedValues" }], "initialValue": "", "required": true, "maxLength": "100", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.addressLine2", "tooltipRequired": { "tooltipDisplayOnInputEnd": true, "message": "Apartment/Suite/Building number", "required": true }, "name": "addressLine2", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.4", "placeholder": "Address Line 2", "initialValue": "", "required": false, "maxLength": "100", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.city", "name": "city", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.5", "placeholder": "City", "validations": [{ "message": "City is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "City is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "25", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "select", "api_key": "employerDetails.state", "name": "state", "options": [{ "title": "Illinois", "value": "IL" }, { "title": "Alabama", "value": "AL" }, { "title": "Alaska", "value": "AK" }, { "title": "American Samoa", "value": "AS" }, { "title": "Arizona", "value": "AZ" }, { "title": "Arkansas", "value": "AR" }, { "title": "California", "value": "CA" }, { "title": "Colorado", "value": "CO" }, { "title": "Connecticut", "value": "CT" }, { "title": "Delaware", "value": "DE" }, { "title": "District of Columbia", "value": "DC" }, { "title": "Federated States of Micronesia", "value": "FM" }, { "title": "Florida", "value": "FL" }, { "title": "Georgia", "value": "GA" }, { "title": "Guam", "value": "GM" }, { "title": "Hawaii", "value": "HI" }, { "title": "Idaho", "value": "ID" }, { "title": "Indiana", "value": "IN" }, { "title": "Iowa", "value": "IA" }, { "title": "Kansas", "value": "KS" }, { "title": "Kentucky", "value": "KY" }, { "title": "Louisiana", "value": "LA" }, { "title": "Maine", "value": "ME" }, { "title": "Marshall Islands", "value": "MH" }, { "title": "Maryland", "value": "MD" }, { "title": "Massachusetts", "value": "MA" }, { "title": "Michigan", "value": "MI" }, { "title": "Minnesota", "value": "MN" }, { "title": "Mississippi", "value": "MS" }, { "title": "Missouri", "value": "MO" }, { "title": "Montana", "value": "MT" }, { "title": "Nebraska", "value": "NE" }, { "title": "Nevada", "value": "NV" }, { "title": "New Hampshire", "value": "NH" }, { "title": "New Jersey", "value": "NJ" }, { "title": "New Mexico", "value": "NM" }, { "title": "New York", "value": "NY" }, { "title": "North Carolina", "value": "NC" }, { "title": "North Dakota", "value": "ND" }, { "title": "Northern Mariana Islands", "value": "MP" }, { "title": "Ohio", "value": "OH" }, { "title": "Oklahoma", "value": "OK" }, { "title": "Oregon", "value": "OR" }, { "title": "Palau", "value": "PW" }, { "title": "Pennsylvania", "value": "PA" }, { "title": "Puerto Rico", "value": "PR" }, { "title": "Rhode Island", "value": "RI" }, { "title": "South Carolina", "value": "SC" }, { "title": "South Dakota", "value": "SD" }, { "title": "Tennessee", "value": "TN" }, { "title": "Texas", "value": "TX" }, { "title": "Utah", "value": "UT" }, { "title": "Vermont", "value": "VT" }, { "title": "Virgin Islands", "value": "VI" }, { "title": "Virginia", "value": "VA" }, { "title": "Washington", "value": "WA" }, { "title": "West Virginia", "value": "WV" }, { "title": "Wisconsin", "value": "WI" }, { "title": "Wyoming", "value": "WY" }], "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.6", "placeholder": "State", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "initialValue": "IL", "required": true, "currentValue": "IL", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.zipCode", "name": "zipCode", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.7", "placeholder": "Zip Code", "validations": [{ "message": "Zip Code is required.", "validation": "IsMandatory" }, { "message": "", "validation": "IsAddressValid" }, { "validateRule": "^\\d{5}(?:[-]\\d{4})?$", "message": "Zip Code is required", "validation": "CheckRegex" }], "required": true, "maxLength": "10", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.county", "name": "county", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.8", "placeholder": "County", "initialValue": "", "required": false, "maxLength": "25", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.phoneNumber", "name": "phoneNumber", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.9", "placeholder": "Phone Number", "validations": [{ "message": "Please enter a valid Phone number.", "validation": "IsMandatory" }, { "validation": "StripChar", "striplength": "10" }, { "validateRule": "^\\d{10}$", "message": "Please enter a valid Phone number.", "validation": "CheckRegex" }], "type": "number", "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.emailAddress", "name": "emailAddress", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.10", "placeholder": "Email Address", "validations": [{ "message": "Please Enter a Valid Email Address.", "validation": "IsMandatory" }, { "validateRule": "^([A-Za-z0-9_\\-\\.])+\\@([A-Za-z0-9_\\-\\.])+\\.([A-Za-z]{2,4})$", "message": "Please Enter a Valid Email Address.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "50", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.ein", "name": "ein", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn-oneLine" }, "id": "15.4.1.11", "placeholder": "EIN", "validations": [{ "message": "EIN is required.", "validation": "IsMandatory" }, { "validateRule": "^(0[1-9]|[1-9]\\d)-\\d{7}$", "message": "Please enter a valid EIN Number. If you do not have the EIN number, please contact your employer.", "validation": "CheckEIN" }], "type": "text", "initialValue": "", "required": true, "maxLength": "10", "currentValue": "", "errorMessage": "", "errorType": "" }, { "dollarSymbolRequired": true, "caption": "What is your <Tooltip title=\"Gross Income is the amount of money you earn before anything is taken out for taxes or other deductions.\" placement=\"bottom\"><span style=\"color: #0054AD\"><u> gross income</u></span></Tooltip> ?", "summaryCaption": "Gross income amount", "type": "currency", "required": true, "component": "input", "api_key": "employerDetails.grossIncomeBeforeTaxes", "name": "grossIncomeBeforeTaxes", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.12", "placeholder": "Enter Amount", "validations": [{ "message": "Please enter a dollar amount.", "validation": "IsMandatory" }, { "currencylength": "9", "validation": "CurrencyChar" }], "initialValue": "", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "select", "api_key": "employerDetails.payFrequency", "name": "payFrequency", "options": [{ "title": "2xMonth", "value": "2xMonth" }, { "title": "Annually", "value": "Annually" }, { "title": "Bimonthly(Every other monthly)", "value": "Bimonthly(Every other monthly)" }, { "title": "Biweekly(Every other week)", "value": "Biweekly(Every other week)" }, { "title": "Monthly", "value": "Monthly" }, { "title": "One Time Payment", "value": "One Time Payment" }, { "title": "Quarterly", "value": "Quarterly" }, { "title": "Weekly", "value": "Weekly" }], "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.13", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "placeholder": "Frequency", "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "radio", "api_key": "employerDetails.tipsOrCommissionOnTaxStatus", "name": "tipsOrCommissionOnTaxStatus", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Do you receive Tips/Commissions that you declare on your taxes?", "style": { "colWidth": "12 income-tips-radio-margin-bottom", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.14", "placeholder": "", "validations": [{ "message": "Please select Yes or No.", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "dollarSymbolRequired": true, "caption": "Average Tips/Commissions Amount", "summaryCaption": "Amount", "Dependency": [{ "DependencyValue": "Yes", "DependencyID": "15.4.1.14", "DependencyType": "Visibility" }], "type": "currency", "required": true, "component": "input", "api_key": "employerDetails.averageTipsOrCommissionsAmount", "name": "averageTipsOrCommissionsAmount", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn income-tips-absolute-label" }, "id": "15.4.1.15", "placeholder": "Enter Amount", "validations": [{ "message": "Please enter a dollar amount if answered \"Yes\" above.", "validation": "IsMandatory" }, { "currencylength": "9", "validation": "CurrencyChar" }], "initialValue": "", "ShouldNotBeRendered": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.workedHoursPerWeek", "name": "workedHoursPerWeek", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.16", "placeholder": "Average number of hours worked each week", "validations": [{ "validation": "StripChar", "striplength": "3" }], "type": "number", "initialValue": "", "required": false, "maxLength": "3", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.emplymentStartDate", "name": "emplymentStartDate", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.17", "placeholder": "Employment Start Date", "validations": [{ "message": "The \"Start Date\" must be before the  \"End Date\".", "validation": "CheckDateRange" }, { "message": "Employment Start Date is required.", "validation": "IsMandatory" }], "Dependency": [{ "DependencyValue": "isGreater", "DependencyID": "15.4.1.18", "DependencyType": "Compare" }], "type": "date", "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.emplymentEndDate", "name": "emplymentEndDate", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.18", "placeholder": "Employment End Date", "validations": [{ "message": "The \"Start Date\" must be before the  \"End Date\".", "validation": "CheckDateRange" }], "Dependency": [{ "DependencyValue": "isLesser", "DependencyID": "15.4.1.17", "DependencyType": "Compare" }], "type": "date", "initialValue": "", "required": false, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "name": "addMember", "caption": "ADD MORE", "style": { "colWidth": "12", "class": "accordion-add-button" }, "id": "15.4.1.19", "type": "button", "errorMessage": "", "errorType": "" }, { "component": "input", "name": "removeMember", "caption": "DELETE", "style": { "colWidth": "12", "class": "accordion-remove-visible-button" }, "id": "15.4.1.20", "type": "button", "errorMessage": "", "errorType": "" }], "currentValue": { "employerName": "", "jobTitle": "", "addressLine1": "", "addressLine2": "", "city": "", "state": "IL", "county": "", "phoneNumber": "", "emailAddress": "", "ein": "", "grossIncomeBeforeTaxes": "", "payFrequency": "", "tipsOrCommissionOnTaxStatus": "", "averageTipsOrCommissionsAmount": "", "workedHoursPerWeek": "", "emplymentStartDate": "", "emplymentEndDate": "" }, "errorMessage": "", "errorType": "" }], "ShouldNotBeRendered": false }, "id": "15.4.1.13", "ivalue": "", "type": "", "style": "dynamic-cust-mrgn", "options": [{ "title": "2xMonth", "value": "2xMonth" }, { "title": "Annually", "value": "Annually" }, { "title": "Bimonthly(Every other monthly)", "value": "Bimonthly(Every other monthly)" }, { "title": "Biweekly(Every other week)", "value": "Biweekly(Every other week)" }, { "title": "Monthly", "value": "Monthly" }, { "title": "One Time Payment", "value": "One Time Payment" }, { "title": "Quarterly", "value": "Quarterly" }, { "title": "Weekly", "value": "Weekly" }], "label": "", "required": true, "placeholder": "Frequency", "currentStepIndex": 7, "errorMessage": "", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "fIndex": 12 };
        expect(selectData['input']).not.toBeNull();
        expect(selectData['type']).not.toBeNull();
    }, 60000);

    test('Form selectDataent Select Component should have all the required props',
        () => {
                        render(
                            <Select
                                input={selectData['input']}
                                meta={selectData['meta']}
                                label={selectData['label']}
                                options={selectData['options']}
                                placeholder={selectData['placeholder']}
                                disabled={selectData['disabled']}
                                id={selectData['id']}
                                required={false}
                                members={selectData['members']}
                                ivalue={[{personNameIndex:1}]}
                                errorMessage={selectData['errorMessage']}
                                onChange={() => { }}
                                handleOnBlur={() => { }}
                            />
                        );
        });
    
        test('Form selectDataent Select Component should have all the required props',
        () => {
                        render(
                            <Select
                                input={selectData['input']}
                                meta={selectData['meta']}
                                label={selectData['label']}
                                options={selectData['options']}
                                placeholder={selectData['placeholder']}
                                disabled={selectData['disabled']}
                                id={selectData['id']}
                                required={false}
                                members={selectData['members']}
                                ivalue={[]}
                                isMemDep={true}
                                errorMessage={selectData['errorMessage']}
                                onChange={() => { }}
                                handleOnBlur={() => { }}
                                onSelectCheckbox={() =>{}}
                            />
                        );
        });

    test('Form selectDataent Select Component with some data', () => {
        const mockCallBack = jest.fn();
        const selectComp = mount(
                        <Select
                        input={selectData['input']}
                        meta={selectData['meta']}
                        label={selectData['label']}
                            options={[
                                {
                                    "title": "2xMonth",
                                    "value": "2xMonth"
                                },
                                {
                                    "title": "Annually",
                                    "value": "Annually"
                                },
                                {
                                    "title": "Bimonthly(Every other monthly)",
                                    "value": "Bimonthly(Every other monthly)"
                                },
                                {
                                    "title": "Biweekly(Every other week)",
                                    "value": "Biweekly(Every other week)"
                                },
                                {
                                    "title": "Monthly",
                                    "value": "Monthly"
                                },
                                {
                                    "title": "One Time Payment",
                                    "value": "One Time Payment"
                                },
                                {
                                    "title": "Quarterly",
                                    "value": "Quarterly"
                                },
                                {
                                    "title": "Weekly",
                                    "value": "Weekly"
                                }
                            ]}
                            placeholder={selectData['placeholder']}
                                disabled={selectData['disabled']}
                                id={"testSelect1234"}
                                required={false}
                                members={selectData['members']}
                                errorMessage={selectData['errorMessage']}
                                onChange={() => { }}
                                handleOnBlur={() => { }}
                        />
                    );
                    console.log("selectComp", selectComp);
                   // selectComp.find("#testSelect1234").simulate('click');
                    expect(selectComp).toMatchSnapshot();
    });

    test('Form selectDataent Select Component with some data', () => {
        const mockCallBack = jest.fn();
        const selectCompObj = new Select({
                        input:selectData['input'],
                        meta:selectData['meta'],
                        label:selectData['label'],
                            options:[
                                {
                                    "title": "2xMonth",
                                    "value": "2xMonth"
                                },
                                {
                                    "title": "Annually",
                                    "value": "Annually"
                                },
                                {
                                    "title": "Bimonthly(Every other monthly)",
                                    "value": "Bimonthly(Every other monthly)"
                                },
                                {
                                    "title": "Biweekly(Every other week)",
                                    "value": "Biweekly(Every other week)"
                                },
                                {
                                    "title": "Monthly",
                                    "value": "Monthly"
                                },
                                {
                                    "title": "One Time Payment",
                                    "value": "One Time Payment"
                                },
                                {
                                    "title": "Quarterly",
                                    "value": "Quarterly"
                                },
                                {
                                    "title": "Weekly",
                                    "value": "Weekly"
                                }
                            ],
                            placeholder:selectData['placeholder'],
                                disabled:selectData['disabled'],
                                id:"testSelect1234",
                                required:false,
                                members:selectData['members'],
                                errorMessage:selectData['errorMessage'],
                                ivalue:[{personNameIndex:1}],
                                onChange:() => { },
                                handleOnBlur:() => { }})
                        
                        
                    console.log("selectCompObj", selectCompObj);

                    //handleDateChange else
        const event = {
            preventDefault: () => {},
            currentTarget:{type:""},
            target:{value:"value"}
        };
        expect(selectCompObj.handleOnBlur).toBeInstanceOf(Function);
        selectCompObj.props.input.onBlur = jest.fn();
        const handleOnBlurMock = jest.fn(() => selectCompObj.handleOnBlur(event,"15.4.1.1"));
        
		handleOnBlurMock();
        expect(handleOnBlurMock).toHaveBeenCalled();
        //onchange
        expect(selectCompObj.onChange).toBeInstanceOf(Function);
        selectCompObj.props.onSelectCheckbox = jest.fn();
        const onChangeMock = jest.fn(() => selectCompObj.onChange(event,true));
        
		onChangeMock();
        expect(onChangeMock).toHaveBeenCalled();

        const onChangeMock1 = jest.fn(() => selectCompObj.onChange(event,false));
        selectCompObj.props.input.onChange = jest.fn();
		onChangeMock1();
        expect(onChangeMock1).toHaveBeenCalled();
                   // selectComp.find("#testSelect1234").simulate('click');
                    //expect(selectComp).toMatchSnapshot();
    });


});

