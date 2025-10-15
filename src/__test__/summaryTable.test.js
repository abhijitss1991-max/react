
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
//import { signUpService } from '../actions/signUp/signUpService';
import SummaryTable from '../components/customComponents/meAndMyHouseHold/summary/summaryTable';

Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let summaryTableData = {};

describe('Material UI Form element SummaryTable Component Testing: ', () => {
    test('summaryTable data should not be null', async () => {
        summaryTableData = { "relationMatrix": [{ "personSelectedIndex": 1, "selectMemberName": "a1 a3 Jr", "selectRelationshipType": "Brother/Sister", "personSelectedAnotherIndex": 2, "selectAnotherMemberName": "m1 m Sr", "relationshipError": "" }, { "personSelectedIndex": 2, "selectMemberName": "m1 m Sr", "selectRelationshipType": "Brother/Sister", "personSelectedAnotherIndex": 1, "selectAnotherMemberName": "a1 a3 Jr", "relationshipError": "" }] };
        expect(summaryTableData['relationMatrix']).not.toBeNull();
    }, 60000);

    test('Form element SummaryTable Component should have all the required props',
        () => {
            for(const elem in summaryTableData){
                if (summaryTableData) {
                        render(
                            <SummaryTable
                                relationMatrix={summaryTableData['relationMatrix']}
                                getRelationValue={() => { }}
                                getProgramValue={() => { }}
                                getPrograms={() => { }}
                            />
                        );
                    }
                };
        });
    test('Form element SummaryTable Component with some data', () => {
        for(const elem in summaryTableData){
            if (summaryTableData) {
                    render(
                        <SummaryTable
                            relationMatrix={{
                                "relationMatrix": [
                                    {
                                        "personSelectedIndex": 1,
                                        "selectMemberName": "a1 a3 Jr",
                                        "selectRelationshipType": "Brother/Sister",
                                        "personSelectedAnotherIndex": 2,
                                        "selectAnotherMemberName": "m1 m Sr",
                                        "relationshipError": ""
                                    }
                                ]
                            }}
                            getRelationValue={() => { }}
                            getProgramValue={() => { }}
                            getPrograms={() => { }}
                        />
                    );
                }
            };
    });



});
