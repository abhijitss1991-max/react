
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';

//import { signUpService } from '../actions/signUp/signUpService';
import AddMore from '../components/customComponents/meAndMyHouseHold/addMore/addMore';

Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let addMoreData = {};

describe('Material UI Form element Input Component Testing: ', () => {
    test('inputprops data should not be null', async () => {
        addMoreData = {"input":{"name":"HeadOfHouseHoldInfo.OtherNames Section.otherNames","value":""},"meta":{"active":false,"asyncValidating":false,"autofilled":false,"dirty":false,"form":"wizard","invalid":false,"pristine":true,"submitting":false,"submitFailed":false,"touched":false,"valid":true,"visited":false},"members":[{"label":"a1 a3 Jr","value":1,"personNameIndex":1,"age":28,"gender":"Male","isHead":true,"dob":"1993-07-19T05:58:00.000Z","appDate":"2021-08-05T05:58:00.000Z"},{"label":"m1 m Sr","value":2,"personNameIndex":2,"age":26,"gender":"Female","isHead":false,"dob":"1995-05-03T13:14:00.000Z"}],"id":"1.4.2","type":"button","style":"","options":"","label":"Add more","placeholder":"","currentStepIndex":0,"fields":[{"component":"addMore","api_key":"headOfhouseholdInfo.otherNames","name":"otherNames","isCustom":true,"caption":"Add more","style":{"colWidth":"12","class":""},"id":"1.4.1","type":"button","restrictAddMore":"3","isNotCollapsed":false},{"component":"addMore","api_key":"headOfhouseholdInfo.otherNames","name":"otherNames","isCustom":true,"caption":"Add more","style":{"colWidth":"12","class":""},"id":"1.4.2","type":"button","restrictAddMore":"3","isNotCollapsed":false,"key":"1.4.2"}],"section":{"name":"OtherNames Section","caption":"Other Names Known by (Maiden Name, Nickname, etc.)","style":"","id":"1.4","fields":[{"component":"addMore","api_key":"headOfhouseholdInfo.otherNames","name":"otherNames","isCustom":true,"caption":"Add more","style":{"colWidth":"12","class":""},"id":"1.4.1","type":"button","restrictAddMore":"3","isNotCollapsed":false},{"component":"addMore","api_key":"headOfhouseholdInfo.otherNames","name":"otherNames","isCustom":true,"caption":"Add more","style":{"colWidth":"12","class":""},"id":"1.4.2","type":"button","restrictAddMore":"3","isNotCollapsed":false,"key":"1.4.2"}]},"fIndex":1};
        expect(addMoreData['input']).not.toBeNull();
        expect(addMoreData['type']).not.toBeNull();
    }, 60000);

    test('Form element AddMore Component should have all the required props',
        () => {
            for(const elem in addMoreData){
                if (addMoreData) {
                        render(
                            <AddMore
                                id={addMoreData['id']}
                                ivalue={addMoreData['ivalue']}
                                fields={addMoreData['fields']}
                                onAddrowValueChange={()=>{}}
                                
                            />
                        );
                    }
                };
        });
    


});

