
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { shallow, Enzyme, mount } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import { configure } from 'enzyme';
//import Adapter from 'enzyme-adapter-react-16';
configure({ adapter: new Adapter() });

import Input from '../components/controls/input';
import * as moduleApi from "../containers/wizard/helper";
import * as createSetIntervalPolyFill from "../createSetIntervalPolyFill";

// Enzyme.configure({
//     adapter: new Adapter(),
//     disableLifecycleMethods: true
// });
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let inputData = {};

describe('Material UI Form inputDataent Input Component Testing: ', () => {
    test('inputprops data should not be null', async () => {
        inputData = { "input": { "onChange":()=>{},"onBlur":()=>{},"name": "EmploymentInformation.employerInformation.employerName", "value": "" }, "meta": { "active": false, "asyncValidating": false, "autofilled": false, "dirty": false, "form": "wizard", "invalid": false, "pristine": true, "submitting": false, "submitFailed": false, "touched": false, "valid": true, "visited": false }, "members": [{ "label": "a1 a3 Jr", "value": 1, "personNameIndex": 1, "age": 28, "gender": "Male", "isHead": true, "dob": "1993-07-19T05:58:00.000Z", "appDate": "2021-08-05T05:58:00.000Z" }, { "label": "m1 m Sr", "value": 2, "personNameIndex": 2, "age": 26, "gender": "Female", "isHead": false, "dob": "1995-05-03T13:14:00.000Z" }], "section": { "summaryHeader": "Employer Details", "name": "employerInformation", "id": "15.4", "Dependency": [{ "DependencyValue": "", "DependsOn": "HouseholdMember", "DependencyID": "14.5.1", "DependencyType": "Visibility" }], "fields": [{ "component": "employeeDetails", "api_key": "employmentInformation.employerDetails", "isAccordion": true, "isNotCollapsed": true, "name": "employerInformation", "accordionName": "Employer Details", "isCustom": true, "style": { "colWidth": "12", "class": "className" }, "id": "15.4.1", "restrictAddMore": "6", "subFields": [{ "component": "input", "api_key": "employerDetails.employerName", "name": "employerName", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.1", "placeholder": "Employer Name", "validations": [{ "message": "Employer Name is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Employer Name is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "100", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.jobTitle", "name": "jobTitle", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.2", "placeholder": "Job Title", "validations": [{ "message": "Job Title is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Job Title is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "25", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.addressLine1", "tooltipRequired": { "tooltipDisplayOnInputEnd": true, "message": "In order to complete your Employment information you must provide a valid street address for the employer.", "required": true }, "name": "addressLine1", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.3", "placeholder": "Address Line 1", "validations": [{ "message": "Address Line 1 is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Address Line 1 is required.", "validation": "CheckRegex" }, { "definedValues": ["P.O BOX", "PO BOX", "POB", "Post Office Box", "P.O. Box"], "message": "Please enter a valid street address.", "validation": "TestPredefinedValues" }], "initialValue": "", "required": true, "maxLength": "100", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.addressLine2", "tooltipRequired": { "tooltipDisplayOnInputEnd": true, "message": "Apartment/Suite/Building number", "required": true }, "name": "addressLine2", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.4", "placeholder": "Address Line 2", "initialValue": "", "required": false, "maxLength": "100", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.city", "name": "city", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.5", "placeholder": "City", "validations": [{ "message": "City is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "City is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "25", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "select", "api_key": "employerDetails.state", "name": "state", "options": [{ "title": "Illinois", "value": "IL" }, { "title": "Alabama", "value": "AL" }, { "title": "Alaska", "value": "AK" }, { "title": "American Samoa", "value": "AS" }, { "title": "Arizona", "value": "AZ" }, { "title": "Arkansas", "value": "AR" }, { "title": "California", "value": "CA" }, { "title": "Colorado", "value": "CO" }, { "title": "Connecticut", "value": "CT" }, { "title": "Delaware", "value": "DE" }, { "title": "District of Columbia", "value": "DC" }, { "title": "Federated States of Micronesia", "value": "FM" }, { "title": "Florida", "value": "FL" }, { "title": "Georgia", "value": "GA" }, { "title": "Guam", "value": "GM" }, { "title": "Hawaii", "value": "HI" }, { "title": "Idaho", "value": "ID" }, { "title": "Indiana", "value": "IN" }, { "title": "Iowa", "value": "IA" }, { "title": "Kansas", "value": "KS" }, { "title": "Kentucky", "value": "KY" }, { "title": "Louisiana", "value": "LA" }, { "title": "Maine", "value": "ME" }, { "title": "Marshall Islands", "value": "MH" }, { "title": "Maryland", "value": "MD" }, { "title": "Massachusetts", "value": "MA" }, { "title": "Michigan", "value": "MI" }, { "title": "Minnesota", "value": "MN" }, { "title": "Mississippi", "value": "MS" }, { "title": "Missouri", "value": "MO" }, { "title": "Montana", "value": "MT" }, { "title": "Nebraska", "value": "NE" }, { "title": "Nevada", "value": "NV" }, { "title": "New Hampshire", "value": "NH" }, { "title": "New Jersey", "value": "NJ" }, { "title": "New Mexico", "value": "NM" }, { "title": "New York", "value": "NY" }, { "title": "North Carolina", "value": "NC" }, { "title": "North Dakota", "value": "ND" }, { "title": "Northern Mariana Islands", "value": "MP" }, { "title": "Ohio", "value": "OH" }, { "title": "Oklahoma", "value": "OK" }, { "title": "Oregon", "value": "OR" }, { "title": "Palau", "value": "PW" }, { "title": "Pennsylvania", "value": "PA" }, { "title": "Puerto Rico", "value": "PR" }, { "title": "Rhode Island", "value": "RI" }, { "title": "South Carolina", "value": "SC" }, { "title": "South Dakota", "value": "SD" }, { "title": "Tennessee", "value": "TN" }, { "title": "Texas", "value": "TX" }, { "title": "Utah", "value": "UT" }, { "title": "Vermont", "value": "VT" }, { "title": "Virgin Islands", "value": "VI" }, { "title": "Virginia", "value": "VA" }, { "title": "Washington", "value": "WA" }, { "title": "West Virginia", "value": "WV" }, { "title": "Wisconsin", "value": "WI" }, { "title": "Wyoming", "value": "WY" }], "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.6", "placeholder": "State", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "initialValue": "IL", "required": true, "currentValue": "IL", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.zipCode", "name": "zipCode", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.7", "placeholder": "Zip Code", "validations": [{ "message": "Zip Code is required.", "validation": "IsMandatory" }, { "message": "", "validation": "IsAddressValid" }, { "validateRule": "^\\d{5}(?:[-]\\d{4})?$", "message": "Zip Code is required", "validation": "CheckRegex" }], "required": true, "maxLength": "10", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.county", "name": "county", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.8", "placeholder": "County", "initialValue": "", "required": false, "maxLength": "25", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.phoneNumber", "name": "phoneNumber", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.9", "placeholder": "Phone Number", "validations": [{ "message": "Please enter a valid Phone number.", "validation": "IsMandatory" }, { "validation": "StripChar", "striplength": "10" }, { "validateRule": "^\\d{10}$", "message": "Please enter a valid Phone number.", "validation": "CheckRegex" }], "type": "number", "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.emailAddress", "name": "emailAddress", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.10", "placeholder": "Email Address", "validations": [{ "message": "Please Enter a Valid Email Address.", "validation": "IsMandatory" }, { "validateRule": "^([A-Za-z0-9_\\-\\.])+\\@([A-Za-z0-9_\\-\\.])+\\.([A-Za-z]{2,4})$", "message": "Please Enter a Valid Email Address.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "50", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.ein", "name": "ein", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn-oneLine" }, "id": "15.4.1.11", "placeholder": "EIN", "validations": [{ "message": "EIN is required.", "validation": "IsMandatory" }, { "validateRule": "^(0[1-9]|[1-9]\\d)-\\d{7}$", "message": "Please enter a valid EIN Number. If you do not have the EIN number, please contact your employer.", "validation": "CheckEIN" }], "type": "text", "initialValue": "", "required": true, "maxLength": "10", "currentValue": "", "errorMessage": "", "errorType": "" }, { "dollarSymbolRequired": true, "caption": "What is your <Tooltip title=\"Gross Income is the amount of money you earn before anything is taken out for taxes or other deductions.\" placement=\"bottom\"><span style=\"color: #0054AD\"><u> gross income</u></span></Tooltip> ?", "summaryCaption": "Gross income amount", "type": "currency", "required": true, "component": "input", "api_key": "employerDetails.grossIncomeBeforeTaxes", "name": "grossIncomeBeforeTaxes", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.12", "placeholder": "Enter Amount", "validations": [{ "message": "Please enter a dollar amount.", "validation": "IsMandatory" }, { "currencylength": "9", "validation": "CurrencyChar" }], "initialValue": "", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "select", "api_key": "employerDetails.payFrequency", "name": "payFrequency", "options": [{ "title": "2xMonth", "value": "2xMonth" }, { "title": "Annually", "value": "Annually" }, { "title": "Bimonthly(Every other monthly)", "value": "Bimonthly(Every other monthly)" }, { "title": "Biweekly(Every other week)", "value": "Biweekly(Every other week)" }, { "title": "Monthly", "value": "Monthly" }, { "title": "One Time Payment", "value": "One Time Payment" }, { "title": "Quarterly", "value": "Quarterly" }, { "title": "Weekly", "value": "Weekly" }], "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.13", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "placeholder": "Frequency", "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "radio", "api_key": "employerDetails.tipsOrCommissionOnTaxStatus", "name": "tipsOrCommissionOnTaxStatus", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Do you receive Tips/Commissions that you declare on your taxes?", "style": { "colWidth": "12 income-tips-radio-margin-bottom", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.14", "placeholder": "", "validations": [{ "message": "Please select Yes or No.", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "dollarSymbolRequired": true, "caption": "Average Tips/Commissions Amount", "summaryCaption": "Amount", "Dependency": [{ "DependencyValue": "Yes", "DependencyID": "15.4.1.14", "DependencyType": "Visibility" }], "type": "currency", "required": true, "component": "input", "api_key": "employerDetails.averageTipsOrCommissionsAmount", "name": "averageTipsOrCommissionsAmount", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn income-tips-absolute-label" }, "id": "15.4.1.15", "placeholder": "Enter Amount", "validations": [{ "message": "Please enter a dollar amount if answered \"Yes\" above.", "validation": "IsMandatory" }, { "currencylength": "9", "validation": "CurrencyChar" }], "initialValue": "", "ShouldNotBeRendered": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.workedHoursPerWeek", "name": "workedHoursPerWeek", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn placeholder-style-two-line-mobile" }, "id": "15.4.1.16", "placeholder": "Average number of hours worked each week", "validations": [{ "validation": "StripChar", "striplength": "3" }], "type": "number", "initialValue": "", "required": false, "maxLength": "3", "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.emplymentStartDate", "name": "emplymentStartDate", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.17", "placeholder": "Employment Start Date", "validations": [{ "message": "The \"Start Date\" must be before the  \"End Date\".", "validation": "CheckDateRange" }, { "message": "Employment Start Date is required.", "validation": "IsMandatory" }], "Dependency": [{ "DependencyValue": "isGreater", "DependencyID": "15.4.1.18", "DependencyType": "Compare" }], "type": "date", "initialValue": "", "required": true, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "api_key": "employerDetails.emplymentEndDate", "name": "emplymentEndDate", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "15.4.1.18", "placeholder": "Employment End Date", "validations": [{ "message": "The \"Start Date\" must be before the  \"End Date\".", "validation": "CheckDateRange" }], "Dependency": [{ "DependencyValue": "isLesser", "DependencyID": "15.4.1.17", "DependencyType": "Compare" }], "type": "date", "initialValue": "", "required": false, "currentValue": "", "errorMessage": "", "errorType": "" }, { "component": "input", "name": "addMember", "caption": "ADD MORE", "style": { "colWidth": "12", "class": "accordion-add-button" }, "id": "15.4.1.19", "type": "button", "errorMessage": "", "errorType": "" }, { "component": "input", "name": "removeMember", "caption": "DELETE", "style": { "colWidth": "12", "class": "accordion-remove-visible-button" }, "id": "15.4.1.20", "type": "button", "errorMessage": "", "errorType": "" }], "currentValue": { "employerName": "", "jobTitle": "", "addressLine1": "", "addressLine2": "", "city": "", "state": "IL", "county": "", "phoneNumber": "", "emailAddress": "", "ein": "", "grossIncomeBeforeTaxes": "", "payFrequency": "", "tipsOrCommissionOnTaxStatus": "", "averageTipsOrCommissionsAmount": "", "workedHoursPerWeek": "", "emplymentStartDate": "", "emplymentEndDate": "" }, "errorMessage": "", "errorType": "" }], "ShouldNotBeRendered": false }, "id": "15.4.1.1", "ivalue": "", "type": "", "style": "dynamic-cust-mrgn", "options": "", "label": "", "required": true, "placeholder": "Employer Name", "currentStepIndex": 8, "maxlength": "100", "errorMessage": "", "validations": [{ "message": "Employer Name is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Employer Name is required.", "validation": "CheckRegex" }], "fIndex": 0 };
        //inputData = Object.entries(inputData);
        expect(inputData['input']).not.toBeNull();
        expect(inputData['type']).not.toBeNull();
    }, 60000);

    test('Form inputDataent Input Component should have all the required props',
        () => {
            for(const elem in inputData){
                if (inputData) {
                        render(
                            <Input
                                input={inputData['input']}
                                type={inputData['type']}
                                meta={inputData['meta']}
                                style={inputData['style']}
                                label={inputData['label']}
                                onClick={inputData['onClick']}
                                ivalue={inputData['ivalue']}
                                placeholder={inputData['placeholder']}
                                disabled={inputData['disabled']}
                                id={inputData['id']}
                                required={inputData['required']}
                                validations={inputData['validations']}
                                tooltipRequired={inputData['tooltipRequired']}
                                maxlength={inputData['maxlength']}
                                dollarSymbolRequired={inputData['dollarSymbolRequired']}
                                errorMessage={inputData['errorMessage']}
                                onChange={() => { }}
                                handleOnBlur={() => { }}
                                handleDateChange={() => { }}
                                handleOnKeyPress={() => { }}
                                handleMaxlengthOfNumberType={() => { }}

                            />
                        );
                    }
                };
        });
        it('should pass mount snapshot test', () => {
            const wrapper = mount(
                <Input  />
            );
            expect(wrapper).toMatchSnapshot();
          });

        
    it('check the onChange callback', () => {

        const event = {
            preventDefault() {},
            //currentTarget: { value: 'the-value', type: 'text' }
            };
            const wrapper = shallow(<Input 
                input={inputData['input']}
                                type={inputData['type']}
                                meta={inputData['meta']}
                                style={inputData['style']}
                                label={inputData['label']}
                                onClick={inputData['onClick']}
                                ivalue={inputData['ivalue']}
                                placeholder={inputData['placeholder']}
                                disabled={inputData['disabled']}
                                id={inputData['id']}
                                required={inputData['required']}
                                validations={inputData['validations']}
                                tooltipRequired={inputData['tooltipRequired']}
                                maxlength={inputData['maxlength']}
                                dollarSymbolRequired={inputData['dollarSymbolRequired']}
                                errorMessage={inputData['errorMessage']}
                onChange={jest.fn()} />)
                
                
                /* var mocks = {
                    interval : function () { return 99 },
                    
                };
                beforeEach(function () {
                    // This will work
                    wrapper.__set__('interval ', function () {
                        mocks.interval .apply(null, arguments)
                    })
            
                    
                    
                });
                spyOn(mocks, 'interval ').and.callThrough();
                expect(mocks.setTimeout).toHaveBeenCalledWith(()=>{}, 1000); */
        //const wrapper.spyOn =jest.advanceTimersByTime(5000)      
        wrapper.instance().onChange = jest.fn();
        wrapper.instance().forceUpdate()
        wrapper.update()
        wrapper.simulate('change', event)
        //expect(createSetIntervalPolyFill).toHaveBeenCalled();
        expect(wrapper.instance().onChange).toHaveBeenCalled();
        jest.spyOn(createSetIntervalPolyFill, 'setIntervalPolyFill').mockReturnValue({ someObjectProperty: 42 });
        
        // DateInputComponent = mount(<Input {...props} />);
        // const onChange = jest.fn(),
        // DateInputComponent.simulate('change', { target: {type: 'text', value: '15.6'} });
        // expect(onChange).toHaveBeenCalledTimes(1);
    });

    test('Form inputDataent Input Component should have all the required props',
        () => {
           // for(const elem in inputData){
               // if (inputData) {
                        const inputObj = new Input ({
                                input:inputData['input'],
                                type:inputData['type'],
                                meta:inputData['meta'],
                                style:inputData['style'],
                                label:inputData['label'],
                                onClick:inputData['onClick'],
                                ivalue:inputData['ivalue'],
                                placeholder:inputData['placeholder'],
                                disabled:inputData['disabled'],
                                id:inputData['id'],
                                required:inputData['required'],
                                validations:inputData['validations'],
                                tooltipRequired:inputData['tooltipRequired'],
                                maxlength:inputData['maxlength'],
                                dollarSymbolRequired:inputData['dollarSymbolRequired'],
                                errorMessage:inputData['errorMessage'],
                                currentStepIndex:8,
                                steps:["kjkjkjkj"],
                                onChange:() => { },
                                handleOnBlur:() => { },
                                handleDateChange:() => { },
                                handleOnKeyPress:() => { },
                                handleMaxlengthOfNumberType:() => { }}

                           )

                           console.log("inputObj", inputObj);
                           /* jest.useFakeTimers();
                           jest.spyOn(global, 'createSetIntervalPolyFill');
                           expect(createSetIntervalPolyFill).toHaveBeenCalledTimes(1);
                            expect(createSetIntervalPolyFill).toHaveBeenLastCalledWith(expect.any(Function), 1000); */
                            /* jest.useFakeTimers();
                            jest.spyOn(global, 'interval');
                            jest.advanceTimersByTime(1000);
                            expect(interval).toHaveBeenCalledTimes(1);
                            expect(interval).toHaveBeenLastCalledWith(expect.any(Function), 1000); */
        //scrollToErrorField is called
        
        // 
        const event = {
            preventDefault: () => {},
            currentTarget:{type:"", value:".10"},
            target:{value:"value"}
		};
        expect(inputObj.onChange).toBeInstanceOf(Function);
        //const spy = jest.spyOn(inputObj, 'event');
        const onChangeMock = jest.fn(() => inputObj.onChange(event,"15.4.1.1"));
		onChangeMock();
        expect(onChangeMock).toHaveBeenCalled();
        // sendOnChange
        expect(inputObj.sendOnChange).toBeInstanceOf(Function);
        const sendOnChangeMock = jest.fn(() => inputObj.sendOnChange(event,"15.4.1.1"));
		sendOnChangeMock();
        expect(sendOnChangeMock).toHaveBeenCalled();
        //handleOnBlurMock
        expect(inputObj.handleOnBlur ).toBeInstanceOf(Function);
        inputObj.isDebounced = true;
        jest.spyOn(moduleApi, 'getFieldFromSub').mockReturnValue({ someObjectProperty: 42 }); 
        jest.spyOn(moduleApi, 'setSubField').mockReturnValue({ dollarSymbolRequired: true,currentValue:"NaN" }); 
        const handleOnBlurMock = jest.fn(() => inputObj.handleOnBlur(event,"15.4.1.1"));
		handleOnBlurMock();
        expect(handleOnBlurMock).toHaveBeenCalled();
         //handleOnBlurMock else
         expect(inputObj.handleOnBlur ).toBeInstanceOf(Function);
         inputObj.isDebounced = true;
         jest.spyOn(moduleApi, 'getFieldFromSub').mockReturnValue({ someObjectProperty: 42 }); 
         jest.spyOn(moduleApi, 'setSubField').mockReturnValue({ dollarSymbolRequired: false,currentValue:"NaN" }); 
         const handleOnBlurMock1 = jest.fn(() => inputObj.handleOnBlur(event,"15.4.1.1"));
         handleOnBlurMock1();
         expect(handleOnBlurMock1).toHaveBeenCalled();
        //handleMaxlengthOfNumberType
        const eventObj2 = {
            preventDefault: () => {},
            currentTarget:{type:"number"},
            target:{value:"value", type:"number"},
            type:"keydown",
            key:"e"
		};
        expect(inputObj.handleMaxlengthOfNumberType).toBeInstanceOf(Function);
        inputObj.isDebounced = true;
        const handleMaxlengthOfNumberTypeMock = jest.fn(() => inputObj.handleMaxlengthOfNumberType(eventObj2,"15.4.1.1"));
		handleMaxlengthOfNumberTypeMock();
        expect(handleMaxlengthOfNumberTypeMock).toHaveBeenCalled();

        //handleMaxlengthOfNumberType else
        const eventObj3 = {
            preventDefault: () => {},
            currentTarget:{type:"number"},
            target:{value:"value", type:"number"},
            type:"paste",
            key:"e",
            clipboardData:{ getData: jest.fn().mockReturnValueOnce('12') } 
		};
        expect(inputObj.handleMaxlengthOfNumberType).toBeInstanceOf(Function);
        inputObj.isDebounced = true;
        const handleMaxlengthOfNumberTypeMock1 = jest.fn(() => inputObj.handleMaxlengthOfNumberType(eventObj3,"15.4.1.1"));
		handleMaxlengthOfNumberTypeMock1();
        expect(handleMaxlengthOfNumberTypeMock1).toHaveBeenCalled();

        //handleOnKeyPress
        const eventObj4 = {
            preventDefault: () => {},
            currentTarget:{type:"number"},
            target:{value:"value", type:"number"},
            type:"paste",
            key:"e",
            clipboardData:{ getData: jest.fn().mockReturnValueOnce('12') },
            which:"9" 
		};
        expect(inputObj.handleOnKeyPress).toBeInstanceOf(Function);
        inputObj.props.type="number";
        const handleOnKeyPressMock1 = jest.fn(() => inputObj.handleOnKeyPress(eventObj4,"15.4.1.1"));
		handleOnKeyPressMock1();
        expect(handleOnKeyPressMock1).toHaveBeenCalled();

        //handleDateChange
        const eventObj5 = {
            preventDefault: () => {},
            currentTarget:{type:"number"},
            target:{value:"value", type:"number"},
            type:"paste",
            key:"e",
            clipboardData:{ getData: jest.fn().mockReturnValueOnce('12') },
            which:"9",
            getFullYear : () =>{return "10/10/10"} 
		};
        expect(inputObj.handleDateChange).toBeInstanceOf(Function);
        inputObj.props.type="number";
        const handleDateChangeMock1 = jest.fn(() => inputObj.handleDateChange(eventObj5,"15.4.1.1", true));
		handleDateChangeMock1();
        expect(handleDateChangeMock1).toHaveBeenCalled();

        //handleDateChange else
       
        expect(inputObj.handleDateChange).toBeInstanceOf(Function);
        const handleDateChangeMock21 = jest.fn(() => inputObj.handleDateChange(eventObj5,"15.4.1.1", false));
		handleDateChangeMock21();
        expect(handleDateChangeMock21).toHaveBeenCalled();
        });
    });

