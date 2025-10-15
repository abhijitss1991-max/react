
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';

//import { signUpService } from '../actions/signUp/signUpService';
import RelationMatrix from '../components/customComponents/meAndMyHouseHold/relationMatrix/householdMemberRelationshipMatrix';
import * as getRelationshipMatrixBasedOnLangObj from "../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON"
Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let hhrelationData = {};

describe('Material UI Form element Input Component Testing: ', () => {
    jest.spyOn(getRelationshipMatrixBasedOnLangObj, 'getRelationshipMatrixBasedOnLang').mockReturnValue({ headers: [], relationship:[{value:"value", title:"value"}] }); 
    test('inputprops data should not be null', async () => {
        hhrelationData = {"input":{"name":"GroupingQuestionnarie.householdMemberRelationshipInfo.householdMemberRelationshipInfo","value":""},"meta":{"active":false,"asyncValidating":false,"autofilled":false,"dirty":true,"form":"wizard","initial":[],"invalid":false,"pristine":false,"submitting":false,"submitFailed":false,"touched":false,"valid":true,"visited":false},"members":[{"label":"a1 a3 Jr","value":1,"personNameIndex":1,"age":28,"gender":"Male","isHead":true,"dob":"1993-07-19T05:58:00.000Z","appDate":"2021-08-05T05:58:00.000Z"},{"label":"m1 m Sr","value":2,"personNameIndex":2,"age":26,"gender":"Female","isHead":false,"dob":"1995-05-03T13:14:00.000Z"}],"id":"10.26.1","ivalue":[{"personSelectedIndex":1,"selectMemberName":"a1 a3 Jr","selectRelationshipType":"Brother/Sister","personSelectedAnotherIndex":2,"selectAnotherMemberName":"m1 m Sr","relationshipError":""},{"personSelectedIndex":2,"selectMemberName":"m1 m Sr","selectRelationshipType":"Brother/Sister","personSelectedAnotherIndex":1,"selectAnotherMemberName":"a1 a3 Jr","relationshipError":""}],"type":"","style":"","options":"","label":"","placeholder":"","currentStepIndex":5,"fields":[{"component":"ccRelationMatrix","api_key":"householdMembersGroupQuestionaireInfo.householdMemberRelationshipInfo","name":"householdMemberRelationshipInfo","style":"header-bg","id":"10.26.1","Dependency":[{"DependencyID":"","DependencyRuleName":["HasNoMember"],"DependencyType":"Visibility","DependencyRule":"Hide"}],"initialValue":[],"ShouldNotBeRendered":false,"currentValue":[{"personSelectedIndex":1,"selectMemberName":"a1 a3 Jr","selectRelationshipType":"Brother/Sister","personSelectedAnotherIndex":2,"selectAnotherMemberName":"m1 m Sr","relationshipError":""},{"personSelectedIndex":2,"selectMemberName":"m1 m Sr","selectRelationshipType":"Brother/Sister","personSelectedAnotherIndex":1,"selectAnotherMemberName":"a1 a3 Jr","relationshipError":""}]}],"section":{"name":"householdMemberRelationshipInfo","id":"10.26","fields":[{"component":"ccRelationMatrix","api_key":"householdMembersGroupQuestionaireInfo.householdMemberRelationshipInfo","name":"householdMemberRelationshipInfo","style":"header-bg","id":"10.26.1","Dependency":[{"DependencyID":"","DependencyRuleName":["HasNoMember"],"DependencyType":"Visibility","DependencyRule":"Hide"}],"initialValue":[],"ShouldNotBeRendered":false,"currentValue":[{"personSelectedIndex":1,"selectMemberName":"a1 a3 Jr","selectRelationshipType":"Brother/Sister","personSelectedAnotherIndex":2,"selectAnotherMemberName":"m1 m Sr","relationshipError":""},{"personSelectedIndex":2,"selectMemberName":"m1 m Sr","selectRelationshipType":"Brother/Sister","personSelectedAnotherIndex":1,"selectAnotherMemberName":"a1 a3 Jr","relationshipError":""}]}]},"fIndex":0};
        expect(hhrelationData['input']).not.toBeNull();
        expect(hhrelationData['type']).not.toBeNull();
    }, 60000);

    test('Form element RelationMatrix Component should have all the required props',
        () => {
            for(const elem in hhrelationData){
                if (hhrelationData) {
                        render(
                            <RelationMatrix
                                id={hhrelationData['id']}
                                ivalue={hhrelationData['ivalue']}
                                members={hhrelationData['members']}
                                addRelation={()=>{}}
                                customControlOnChange={()=>{}}
                                
                            />
                        );
                    }
                };
        },60000);

        test('Form element RelationMatrix Component should have all the required props else part',
        () => {
            
            for(const elem in hhrelationData){
                if (hhrelationData) {
                        render(
                            <RelationMatrix
                                id={hhrelationData['id']}
                                ivalue={[]}
                                members={hhrelationData['members']}
                                addRelation={()=>{}}
                                customControlOnChange={()=>{}}
                                
                            />
                        );
                    }
                };
        },60000);

        test('should create instance of RelationMatrix component',() =>{
   
            const mockCallBack = jest.fn();
            const RelationMatrixInstance = new RelationMatrix(
                {
                id:hhrelationData['id'],
                members:hhrelationData['members'],
                ivalue:hhrelationData['ivalue'],
                addRelation:() => { },
                customControlOnChange:() =>{}
                
                }
            );
            console.log("RelationMatrixInstance", RelationMatrixInstance);
             const arrayData = ["healthcareInd", "snapInd","tanfInd", "energyAssistanceInd"]
            //onChange is called for YES
           // arrayData.map((item)=>{
                const value = {
                    target:{name:"Select a value"}
                };
                    //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
                    //HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"YES", snapInd:"YES",tanfInd:"YES", energyAssistanceInd:"YES"}];
                    expect(RelationMatrixInstance.addRelation ).toBeInstanceOf(Function);
                    const addRelationMock = jest.fn(() => RelationMatrixInstance.addRelation(0, value));
                    //const addRelationMock = jest.fn(() => RelationMatrixInstance.addRelation(value,{},0));
                    addRelationMock();
                    expect(addRelationMock).toHaveBeenCalled();
                    RelationMatrixInstance.mockHouseholdMemberRelationship={validations:[{relationshipError:""}]}
                    const valueNew = {
                        target:{value:"Select a value"}
                    };
                        //HHMemberDataInstance.updater.state(householdMemberProgramInfo[{healthcareInd:"YES"}]);
                        //HHMemberDataInstance.state.householdMemberProgramInfo=[{healthcareInd:"YES", snapInd:"YES",tanfInd:"YES", energyAssistanceInd:"YES"}];
                        expect(RelationMatrixInstance.addRelation ).toBeInstanceOf(Function);
                        const addRelationMockEmpty = jest.fn(() => RelationMatrixInstance.addRelation(0, valueNew));
                        //const addRelationMock = jest.fn(() => RelationMatrixInstance.addRelation(value,{},0));
                        addRelationMockEmpty();
                        expect(addRelationMockEmpty).toHaveBeenCalled();
    
         
        },60000);

        test('should create instance of RelationMatrix component without ivalue',() =>{
   
            const mockCallBack = jest.fn();
            const RelationMatrixInstance = new RelationMatrix(
                {
                id:hhrelationData['id'],
                members:hhrelationData['members'],
                
                addRelation:() => { },
                customControlOnChange:() =>{}
                
                }
            );
            console.log("hhrelationData['ivalue']", hhrelationData['ivalue']);
            RelationMatrixInstance.state.relationMatrix = hhrelationData['ivalue'];
            console.log("RelationMatrixInstance", RelationMatrixInstance);
             
         
        },60000);
    


});

