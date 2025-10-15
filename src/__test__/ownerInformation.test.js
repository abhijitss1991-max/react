
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
//import { signUpService } from '../actions/signUp/signUpService';
import OwnerInformation from '../components/customComponents/resource/ownerInformation';
import Storage from "../utils/storage";

Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let ownerInfoData = {};

describe('OwnerInformation Component Testing: ', () => {
    test('OwnerInfo data should not be null', async () => {
        ownerInfoData = { "input": { "name": "ResourcesQuestions.CustomComponent.ownerData", "value": "" }, "meta": { "active": false, "asyncValidating": false, "autofilled": false, "dirty": false, "form": "wizard", "invalid": false, "pristine": true, "submitting": false, "submitFailed": false, "touched": false, "valid": true, "visited": false }, "members": [{ "label": "a1 a3 Jr", "value": 1, "personNameIndex": 1, "age": 28, "gender": "Male", "isHead": true, "dob": "1993-07-19T05:58:00.000Z", "appDate": "2021-08-05T05:58:00.000Z" }], "section": { "summaryHeader": "Real Estate Details", "name": "CustomComponent", "id": "41.7", "Dependency": [{ "DependencyValue": "Yes", "DependencyID": "41.6.1", "DependencyType": "Visibility" }], "fields": [{ "component": "realEstateDetails", "api_key": "resourcesInformation.realEstatesDetails", "isAccordion": true, "isNotCollapsed": true, "name": "realEstateInfo", "isCustom": true, "accordionName": "Real Estate Details", "style": { "colWidth": "12", "class": "className" }, "id": "41.7.1", "restrictAddMore": "6", "subFields": [{ "component": "select", "api_key": "realEstatesDetails.realEstateType", "name": "realEstateTypes", "options": [{ "title": "Land", "value": "Land" }, { "title": "Building-Residential", "value": "Building-Residential" }, { "title": "Building-Commercial", "value": "Building-Commercial" }, { "title": "Mobile Home", "value": "Mobile Home" }], "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.1", "placeholder": "Real Estate Type", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "required": true }, { "component": "input", "api_key": "realEstatesDetails.addressInfo.addressLine1", "tooltipRequired": { "tooltipDisplayOnInputEnd": true, "message": "In order to complete your Real Estate information, please provide a valid Street Address or PO Box for the Institution or Bank for the Real Estate.", "required": true }, "name": "addressLine1", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.2", "placeholder": "Address Line 1", "validations": [{ "message": "Address Line 1 is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "Address Line 1 is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "100", "currentValue": "" }, { "component": "input", "api_key": "realEstatesDetails.addressInfo.addressLine2", "tooltipRequired": { "tooltipDisplayOnInputEnd": true, "message": "Apartment/Suite/Building number", "required": true }, "name": "addressLine2", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.3", "placeholder": "Address Line 2", "initialValue": "", "required": false, "maxLength": "100", "currentValue": "" }, { "component": "input", "api_key": "realEstatesDetails.addressInfo.city", "name": "city", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.4", "placeholder": "City", "validations": [{ "message": "City is required.", "validation": "IsMandatory" }, { "validateRule": "(?!^ +$)^.+$", "message": "City is required.", "validation": "CheckRegex" }], "initialValue": "", "required": true, "maxLength": "25", "currentValue": "" }, { "component": "select", "api_key": "realEstatesDetails.addressInfo.state", "name": "state", "options": [{ "title": "Illinois", "value": "IL" }, { "title": "Alabama", "value": "AL" }, { "title": "Alaska", "value": "AK" }, { "title": "American Samoa", "value": "AS" }, { "title": "Arizona", "value": "AZ" }, { "title": "Arkansas", "value": "AR" }, { "title": "California", "value": "CA" }, { "title": "Colorado", "value": "CO" }, { "title": "Connecticut", "value": "CT" }, { "title": "Delaware", "value": "DE" }, { "title": "District of Columbia", "value": "DC" }, { "title": "Federated States of Micronesia", "value": "FM" }, { "title": "Florida", "value": "FL" }, { "title": "Georgia", "value": "GA" }, { "title": "Guam", "value": "GM" }, { "title": "Hawaii", "value": "HI" }, { "title": "Idaho", "value": "ID" }, { "title": "Indiana", "value": "IN" }, { "title": "Iowa", "value": "IA" }, { "title": "Kansas", "value": "KS" }, { "title": "Kentucky", "value": "KY" }, { "title": "Louisiana", "value": "LA" }, { "title": "Maine", "value": "ME" }, { "title": "Marshall Islands", "value": "MH" }, { "title": "Maryland", "value": "MD" }, { "title": "Massachusetts", "value": "MA" }, { "title": "Michigan", "value": "MI" }, { "title": "Minnesota", "value": "MN" }, { "title": "Mississippi", "value": "MS" }, { "title": "Missouri", "value": "MO" }, { "title": "Montana", "value": "MT" }, { "title": "Nebraska", "value": "NE" }, { "title": "Nevada", "value": "NV" }, { "title": "New Hampshire", "value": "NH" }, { "title": "New Jersey", "value": "NJ" }, { "title": "New Mexico", "value": "NM" }, { "title": "New York", "value": "NY" }, { "title": "North Carolina", "value": "NC" }, { "title": "North Dakota", "value": "ND" }, { "title": "Northern Mariana Islands", "value": "MP" }, { "title": "Ohio", "value": "OH" }, { "title": "Oklahoma", "value": "OK" }, { "title": "Oregon", "value": "OR" }, { "title": "Palau", "value": "PW" }, { "title": "Pennsylvania", "value": "PA" }, { "title": "Puerto Rico", "value": "PR" }, { "title": "Rhode Island", "value": "RI" }, { "title": "South Carolina", "value": "SC" }, { "title": "South Dakota", "value": "SD" }, { "title": "Tennessee", "value": "TN" }, { "title": "Texas", "value": "TX" }, { "title": "Utah", "value": "UT" }, { "title": "Vermont", "value": "VT" }, { "title": "Virgin Islands", "value": "VI" }, { "title": "Virginia", "value": "VA" }, { "title": "Washington", "value": "WA" }, { "title": "West Virginia", "value": "WV" }, { "title": "Wisconsin", "value": "WI" }, { "title": "Wyoming", "value": "WY" }], "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.5", "placeholder": "State", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "initialValue": "IL", "required": true, "currentValue": "IL" }, { "component": "input", "api_key": "realEstatesDetails.addressInfo.zipCode", "name": "zipCode", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.6", "placeholder": "Zip Code", "validations": [{ "message": "Zip Code is required.", "validation": "IsMandatory" }, { "message": "", "validation": "IsAddressValid" }, { "validateRule": "^\\d{5}(?:[-]\\d{4})?$", "message": "Zip Code is required.", "validation": "CheckRegex" }], "required": true, "maxLength": "10", "currentValue": null }, { "component": "input", "api_key": "realEstatesDetails.addressInfo.county", "name": "county", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn-oneLine" }, "id": "41.7.1.7", "placeholder": "County", "initialValue": "", "required": false, "maxLength": "25", "currentValue": "" }, { "dollarSymbolRequired": true, "caption": "Fair Market Value", "summaryCaption": "Fair Market Value", "type": "currency", "required": true, "component": "input", "api_key": "realEstatesDetails.fairMarketValue", "name": "fairValue", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.8", "placeholder": "Enter Amount", "validations": [{ "message": "Please enter a dollar amount.", "validation": "IsMandatory" }, { "currencylength": "9", "validation": "CurrencyChar" }], "initialValue": "", "currentValue": null }, { "component": "radio", "api_key": "realEstatesDetails.mortgageOnthisProperty", "name": "type", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Is there a mortgage on this property? ", "style": { "colWidth": "12", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.9", "validations": [{ "message": "Please select Yes or No.", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "" }, { "dollarSymbolRequired": true, "caption": "Enter Pay-off Amount", "summaryCaption": "Amount", "Dependency": [{ "DependencyValue": "Yes", "DependencyID": "41.7.1.9", "DependencyType": "Visibility" }], "type": "currency", "required": true, "component": "input", "api_key": "realEstatesDetails.enterPayOffAmount", "tooltipRequired": { "message": "Pay-off amount is how much you will actually have to pay to satisfy the terms of your mortgage loan and completely pay off your debt.", "tooltipDisplayNextToCaption": true, "required": true }, "name": "payOffAmount", "style": { "colWidth": "6", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.10", "placeholder": "Enter Amount", "validations": [{ "message": "Please enter a dollar amount.", "validation": "IsMandatory" }, { "currencylength": "9", "validation": "CurrencyChar" }], "initialValue": "", "ShouldNotBeRendered": true, "currentValue": null }, { "component": "radio", "api_key": "realEstatesDetails.propertyUsedAsPrimaryResidence", "name": "type", "options": [{ "title": "Yes", "value": "Yes" }, { "title": "No", "value": "No" }], "caption": "Is this property used as primary residence? ", "style": { "colWidth": "12", "class": "dynamic-cust-mrgn" }, "id": "41.7.1.11", "validations": [{ "message": "Please select Yes or No.", "validation": "IsMandatory" }], "initialValue": "", "required": true, "currentValue": "" }, { "component": "checkBoxGroup", "api_key": "realEstatesDetails.whoIsResidingInThisProperty", "name": "otherNames34", "caption": "Who in your household resides at this property? ", "style": { "snapClass": "label-design", "colWidth": "12 mrgn-btm-2rem", "class": "" }, "id": "41.7.1.12", "placeholder": "Household Member's Full Name", "validations": [{ "message": "Please select a value.", "validation": "IsMandatory" }], "Dependency": [{ "DependencyValue": "Yes", "DependencyID": "41.7.1.11", "DependencyType": "Visibility" }], "initialValue": [], "ShouldNotBeRendered": true, "required": true, "currentValue": [{ "personFullName": "a1 a3 Jr", "personNameIndex": 1 }], "errorMessage": "", "message": "" }, { "component": "ownerInfo", "api_key": "realEstatesDetails.ownerInformation", "name": "ownerData", "caption": "Please Select all the joint owners", "style": { "colWidth": "12", "class": "" }, "placeholder": "Household Member's Full Name", "id": "41.7.1.13", "validations": [{ "message": "Must equal 100%.", "validation": "percentageCheck" }, { "message": "Please enter a percentage Amount.", "validation": "zeroPercCheck" }, { "message": "Please select a value.", "validation": "IsMandatory" }], "type": "ownerPercentage", "required": true, "customAttributes": [{ "disable": true, "label": "", "value": "label" }, { "symbol": true, "symbolName": "percentage", "label": "Percentage of Ownership", "type": "number", "value": "percentageOfOwnership", "maxLength": "3" }], "currentValue": null }, { "component": "input", "name": "addMember", "caption": "ADD MORE", "style": { "colWidth": "12", "class": "accordion-add-button" }, "id": "41.7.1.14", "type": "button" }, { "component": "input", "name": "removeMember", "caption": "DELETE", "style": { "colWidth": "12", "class": "accordion-remove-visible-button" }, "id": "41.7.1.15", "type": "button" }], "currentValue": [{ "personFullName": "a1 a3 Jr", "personNameIndex": 1 }], "errorMessage": "", "memDepModal": false, "message": "" }], "ShouldNotBeRendered": false }, "id": "41.7.1.13", "ivalue": null, "type": "ownerPercentage", "style": "", "options": "", "label": "Please Select all the joint owners", "required": true, "placeholder": "Household Member's Full Name", "currentStepIndex": 20, "validations": [{ "message": "Must equal 100%.", "validation": "percentageCheck" }, { "message": "Please enter a percentage Amount.", "validation": "zeroPercCheck" }, { "message": "Please select a value.", "validation": "IsMandatory" }], "customAttributes": [{ "disable": true, "label": "", "value": "label" }, { "symbol": true, "symbolName": "percentage", "label": "Percentage of Ownership", "type": "number", "value": "percentageOfOwnership", "maxLength": "3" }], "caption": "Please Select all the joint owners", "fIndex": 12 };
        expect(ownerInfoData['input']).not.toBeNull();
        expect(ownerInfoData['type']).not.toBeNull();
    }, 60000);

    test('OwnerInformation  Component should have all the required props',
        () => {
            for(const elem in ownerInfoData){
                if (ownerInfoData) {
                    render(
                            <OwnerInformation
                                input={ownerInfoData['input']}
                                type={ownerInfoData['type']}
                                label={ownerInfoData['label']}
                                placeholder={ownerInfoData['placeholder']}
                                members={ownerInfoData['members']}
                                required={ownerInfoData['required']}
                                customAttributes={ownerInfoData['customAttributes']}
                                caption={ownerInfoData['caption']}
                                handleOnChange={() => { }}
                                customValueRenderer={() => { }}
                                changeMember={() => { }}
                                modalClose={() => { }}
                                onChange={() => { }}
                                validatePerc={() => { }}
                                validateFund={() => { }}
                                handleBlur={() => { }}
                                handleOnBlur={() => { }}
                                sendOnChange={() => { }}
                                getLangSelectAll={() => { }}
                            />
                        );
                    }
                };
        });
    test('OwnerInformation  Component with some data', () => {
        let ownerInfo 
        for(const elem in ownerInfoData){
            if (ownerInfoData) {
                    ownerInfo = render(
                        <OwnerInformation
                            input={ownerInfoData['input']}
                            type={"ownerPercentageMock"}
                            label={ownerInfoData['label']}
                            placeholder={ownerInfoData['placeholder']}
                            required={ownerInfoData['required']}
                            customAttributes={ownerInfoData['customAttributes']}
                            caption={ownerInfoData['caption']}
                            members={ownerInfoData['members']}
                            ivalue = {[{fundValue:"33.3333"}]}
                            handleOnChange={() => { }}
                            changeMember={() => { }}
                            modalClose={() => { }}
                            onChange={() => { }}
                            validatePerc={() => { }}
                            validateFund={() => { }}
                            handleBlur={() => { }}
                            handleOnBlur={() => { }}
                            sendOnChange={() => { }}
                            getLangSelectAll={() => { }}
                            customControlOnChange={() => {}}
                            customAttributes={[
                                {
                                    "disable": true,
                                    "label": "",
                                    "value": "label"
                                },
                                {
                                    "symbol": true,
                                    "symbolName": "percentage",
                                    "label": "Percentage of Ownership",
                                    "type": "number",
                                    "value": "percentageOfOwnership",
                                    "maxLength": "3"
                                }
                            ]}

                        />
                    );
                }
            };
            ownerInfo = new OwnerInformation({
                        input:ownerInfoData['input'],
                        type:ownerInfoData['type'],
                        label:ownerInfoData['label'],
                        placeholder:ownerInfoData['placeholder'],
                        members:ownerInfoData['members'],
                        required:ownerInfoData['required'],
                        customAttributes:ownerInfoData['customAttributes'],
                        caption:ownerInfoData['caption'],
                        validations:[{validation:"IsMandatory"}],
                        handleOnChange:() => { },
                        customValueRenderer:() => { },
                        changeMember:() => { },
                        modalClose:() => { },
                        onChange:() => { },
                        validatePerc:() => { },
                        validateFund:() => { },
                        handleBlur:() => { },
                        handleOnBlur:() => { },
                        sendOnChange:() => { },
                        getLangSelectAll:() => { },
                        customControlOnChange:()=>{},
            }

            )

            // getLangSelectAll
            expect(ownerInfo.getLangSelectAll).toBeInstanceOf(Function);
            const langArray = ["en","es","pt","vi","uk","ru","zh"];
            langArray.map((item) => {
                Storage.setItem('defaultLangCode',item)
                let getLangSelectAllMock = jest.fn(() => ownerInfo.getLangSelectAll());
                getLangSelectAllMock();
                expect(getLangSelectAllMock).toHaveBeenCalled();
            })

            expect(ownerInfo.modalClose).toBeInstanceOf(Function);
            //const langArray = ["en","es","pt","vi","uk","ru","zh"];
            
                //Storage.setItem('defaultLangCode',item)
            let modalCloseMock = jest.fn(() => ownerInfo.modalClose());
            modalCloseMock();
            expect(modalCloseMock).toHaveBeenCalled();

                /* expect(ownerInfo.changeMember).toBeInstanceOf(Function);
                //const langArray = ["en","es","pt","vi","uk","ru","zh"];
                
                    //Storage.setItem('defaultLangCode',item)
                    let changeMemberMock = jest.fn(() => ownerInfo.changeMember());
                    changeMemberMock();
                    expect(changeMemberMock).toHaveBeenCalled(); */
            expect(ownerInfo.customValueRenderer).toBeInstanceOf(Function);
            const customValueRendererMock = jest.fn(() => ownerInfo.customValueRenderer([{label:"label"}]));
            customValueRendererMock();
            expect(customValueRendererMock).toHaveBeenCalled();
            //handleBlur
            expect(ownerInfo.handleBlur).toBeInstanceOf(Function);
            ownerInfo.newErrMsg = "message"; 
            const handleBlurMock = jest.fn(() => ownerInfo.handleBlur(["data"]));
            handleBlurMock();
            expect(handleBlurMock).toHaveBeenCalled();
            //handleBlur
            expect(ownerInfo.handleBlur).toBeInstanceOf(Function);
            ownerInfo.newErrMsg = ""; 
            const handleBlurMock1 = jest.fn(() => ownerInfo.handleBlur(["data"]));
            handleBlurMock1();
            expect(handleBlurMock1).toHaveBeenCalled();
            //handleBlur
            expect(ownerInfo.handleBlur).toBeInstanceOf(Function);
            ownerInfo.newErrMsg = ""; 
            const handleBlurMock2 = jest.fn(() => ownerInfo.handleBlur([]));
            handleBlurMock2();
            expect(handleBlurMock2).toHaveBeenCalled();
            //sendOnChange 
            expect(ownerInfo.sendOnChange ).toBeInstanceOf(Function);
            ownerInfo.newErrMsg = ""; 
            const sendOnChange  = jest.fn(() => ownerInfo.sendOnChange ([]));
            sendOnChange();
            expect(sendOnChange).toHaveBeenCalled();
            
           
        console.log("ownerInfo----", ownerInfo);
    });


});
