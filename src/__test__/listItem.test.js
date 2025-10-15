import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { welcomeIntroductionService } from '../actions/welcomeIntroduction/welcomeIntroductionService';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme'; 
import ListItem from '../components/listItem/listItem';
import expect from 'expect';
import axios from "axios";
jest.mock("axios");
//const data = require('./__mocks__/listItemMockdata.json');
//const welcomeAndIntroductionData = require("./__mocks__/createAccountMockData.json");


const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let welcomeAndIntroductionData = {};
let data = require("./__mocks__/listItemMockData.json");


Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});

//ListItem component render testing
describe('ListItem component testing', () => {
    test('welcomeAndIntroductionData should not be null', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
        welcomeAndIntroductionData = await welcomeIntroductionService(languageId, stateId);
        expect(welcomeAndIntroductionData.statusCode).toBe(200);
    }, 60000);

    test('welcomeAndIntroductionData should have config and content section', () => {
        expect(welcomeAndIntroductionData.data.config).not.toBeNull();
        expect(welcomeAndIntroductionData.data.config).toBeDefined();
        expect(welcomeAndIntroductionData.data.content).not.toBeNull();
        expect(welcomeAndIntroductionData.data.content).toBeDefined();
    }, 60000);

    test('welcomeAndIntroductionData should have welcomeIntroduction section', () => {

        expect(welcomeAndIntroductionData.data.content.welcomeIntroduction).not.toBeNull();
        expect(welcomeAndIntroductionData.data.content.welcomeIntroduction).toBeDefined();
    }, 60000);


    test('ListItem component testing', () => {

        const component = shallow(
            <Router>
                <ListItem
                    {...welcomeAndIntroductionData.data.content.welcomeIntroduction
                        .content.instructions[0]}
                />
            </Router>
        );
        expect(component.debug()).toMatchSnapshot();
    }, 60000)

    test('ListItem Component should render correctly', () => {
        welcomeAndIntroductionData.data.content.welcomeIntroduction
            .content.instructions.map((item, i) => {
                render(
                    <Router>
                        <ListItem
                            key={
                                `list-item-${i}-${item.id}`
                            }
                            {...item}
                        />
                    </Router>
                );
            });

    }, 60000);

    test('should create ListItem Component  instance ', () => {

        const listItem = new ListItem(
            {
                ...welcomeAndIntroductionData.data.content.welcomeIntroduction
                    .content.instructions[0]
            });

        expect(listItem.toggleAccordian).toBeInstanceOf(Function);
        //toggleAccordian is called
        const toggleAccordianMock = jest.fn(() => listItem.toggleAccordian(0));
        toggleAccordianMock();
        expect(toggleAccordianMock).toHaveBeenCalled();


    }, 60000);


});
