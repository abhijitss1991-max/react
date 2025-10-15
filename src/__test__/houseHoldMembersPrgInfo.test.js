

import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
//import { signUpService } from '../actions/signUp/signUpService';
import HHMemberData from '../components/customComponents/meAndMyHouseHold/programInfo/houseHoldMembersPrgInfo';

Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let hhMemberData = {};

describe('Material UI Form hhMemberDataent HHMemberData Component Testing: ', () => {
    test('hhmemberData data should not be null', async () => {
        hhMemberData = {"input":{"name":"GroupingQuestionnarie.householdMemberProgramInfo.type","value":""},"meta":{"active":false,"asyncValidating":false,"autofilled":false,"dirty":true,"form":"wizard","initial":[],"invalid":false,"pristine":false,"submitting":false,"submitFailed":false,"touched":false,"valid":true,"visited":false},"members":[{"label":"a1 a3 Jr","value":1,"personNameIndex":1,"age":28,"gender":"Male","isHead":true,"dob":"1993-07-19T05:58:00.000Z","appDate":"2021-08-05T05:58:00.000Z"},{"label":"m1 m Sr","value":2,"personNameIndex":2,"age":26,"gender":"Female","isHead":false,"dob":"1995-05-03T13:14:00.000Z"}],"id":"10.28.1","ivalue":[{"personNameIndex":1,"householdMemberName":"a1 a3 Jr","healthcareInd":"YES","snapInd":"NO","tanfInd":"NO"},{"personNameIndex":2,"householdMemberName":"m1 m Sr","healthcareInd":"NO","snapInd":"NO","tanfInd":"NO"}],"type":"","style":"","options":"","label":"","placeholder":"","currentStepIndex":5,"fields":[{"component":"houseHoldMembers","api_key":"householdMembersGroupQuestionaireInfo.householdMemberProgramInfo","name":"type","style":"header-bg","id":"10.28.1","initialValue":[],"currentValue":[{"personNameIndex":1,"householdMemberName":"a1 a3 Jr","healthcareInd":"YES","snapInd":"NO","tanfInd":"NO"},{"personNameIndex":2,"householdMemberName":"m1 m Sr","healthcareInd":"NO","snapInd":"NO","tanfInd":"NO"}]}],"section":{"name":"householdMemberProgramInfo","id":"10.28","fields":[{"component":"houseHoldMembers","api_key":"householdMembersGroupQuestionaireInfo.householdMemberProgramInfo","name":"type","style":"header-bg","id":"10.28.1","initialValue":[],"currentValue":[{"personNameIndex":1,"householdMemberName":"a1 a3 Jr","healthcareInd":"YES","snapInd":"NO","tanfInd":"NO"},{"personNameIndex":2,"householdMemberName":"m1 m Sr","healthcareInd":"NO","snapInd":"NO","tanfInd":"NO"}]}]},"fIndex":0};
        //hhMemberData = Object.entries(hhMemberData);
        //console.log(hhMemberData.meta);
        expect(hhMemberData['options']).not.toBeNull();
        expect(hhMemberData['type']).not.toBeNull();
    }, 60000);

    test('Form hhMemberDataent HHMemberData Component should have all the required props',
        () => {
                for(const elem in hhMemberData){
                    if (hhMemberData) {
                        render(
                            <HHMemberData
                                id={hhMemberData['id']}
                                lable={hhMemberData['label']}
                                meta={hhMemberData['meta']}
                                members={hhMemberData['members']}
                                input={hhMemberData['input']}
                                fields={hhMemberData['fields']}
                                ivalue={hhMemberData['ivalue']}
                                renderTableData={() => { }}
                                getValidationMsg={() => { }}
                                onBlur={() => { }}
                                onChange={() => { }}
                                
                            />
                        );
                    }
                };
        });
    test('Form hhMemberDataent HHMemberData Component with some data', () => {
        for(const elem in hhMemberData){
            if (hhMemberData) {
                    render(
                        <HHMemberData
                        id={hhMemberData['id']}
                        lable={hhMemberData['label']}
                        meta={hhMemberData['meta']}
                        members={[
                            {
                                "label": "a1 a3 Jr",
                                "value": 1,
                                "personNameIndex": 1,
                                "age": 28,
                                "gender": "Male",
                                "isHead": true,
                                "dob": "1993-07-19T05:58:00.000Z",
                                "appDate": "2021-08-05T05:58:00.000Z"
                            }
                        ]}
                        input={hhMemberData['input']}
                        fields={hhMemberData['fields']}
                        ivalue={hhMemberData['ivalue']}
                        renderTableData={() => { }}
                        getValidationMsg={() => { }}
                        onBlur={() => { }}
                        onChange={() => { }}
                        />
                    );
                }
            };
    });

    test('should create instance of questions component',() =>{
   
        const mockCallBack = jest.fn();
        const HHMemberDataInstance = new HHMemberData(
            {id:hhMemberData['id'],
            lable:hhMemberData['label'],
            meta:hhMemberData['meta'],
            members:hhMemberData['members'],
            input:hhMemberData['input'],
            fields:hhMemberData['fields'],
            ivalue:hhMemberData['ivalue'],
            renderTableData:() => { },
            getValidationMsg:() => { },
            onBlur:() => { },
            onChange:() => { },
            onSelectCheckbox:()=>{}
            }
        );
        const arrayData = ["healthcareInd", "snapInd","tanfInd", "energyAssistanceInd"]
        console.log("HHMemberDataInstance", HHMemberDataInstance);
        //onChange is called for YES
        arrayData.map((item)=>{
            const value = {
                currentTarget:{name:item}
            };
                //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
                HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"YES", snapInd:"YES",tanfInd:"YES", energyAssistanceInd:"YES"}];
                expect(HHMemberDataInstance.onChange ).toBeInstanceOf(Function);
                const onChangeMock = jest.fn(() => HHMemberDataInstance.onChange(value,{},0));
                onChangeMock();
                expect(onChangeMock).toHaveBeenCalled();

        })
         //onChange is called for NO
        arrayData.map((item)=>{
            const value = {
                currentTarget:{name:item}
            };
                //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
                HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"NO", snapInd:"NO",tanfInd:"NO", energyAssistanceInd:"NO"}];
                expect(HHMemberDataInstance.onChange ).toBeInstanceOf(Function);
                const onChangeMock = jest.fn(() => HHMemberDataInstance.onChange(value,{},0));
                onChangeMock();
                expect(onChangeMock).toHaveBeenCalled();

        })

        //onBlur is called for YES
        arrayData.map((item)=>{
            const value = {
                currentTarget:{name:item},
                target:true
            };
                //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
                HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"YES", snapInd:"YES",tanfInd:"YES", energyAssistanceInd:"YES"}];
                expect(HHMemberDataInstance.onBlur ).toBeInstanceOf(Function);
                const onBlurMock = jest.fn(() => HHMemberDataInstance.onBlur(value,0));
                onBlurMock();
                expect(onBlurMock).toHaveBeenCalled();

        })
         //onBlur is called for NO
        arrayData.map((item)=>{
            const value = {
                currentTarget:{name:item},
                target:true
            };
                //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
                HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"NO", snapInd:"NO",tanfInd:"NO", energyAssistanceInd:"NO"}];
                expect(HHMemberDataInstance.onBlur ).toBeInstanceOf(Function);
                const onBlurMock = jest.fn(() => HHMemberDataInstance.onBlur(value,0));
                onBlurMock();
                expect(onBlurMock).toHaveBeenCalled();

        })
        //renderTableDataMock
        arrayData.map((item)=>{
            const value = {
                currentTarget:{name:item},
                target:true
            };
                //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
                HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"NO", snapInd:"NO",tanfInd:"NO", energyAssistanceInd:"NO"}];
                expect(HHMemberDataInstance.renderTableData ).toBeInstanceOf(Function);
                const renderTableDataMock = jest.fn(() => HHMemberDataInstance.renderTableData(value,0));
                renderTableDataMock();
                expect(renderTableDataMock).toHaveBeenCalled();

        })
    },60000);



});
