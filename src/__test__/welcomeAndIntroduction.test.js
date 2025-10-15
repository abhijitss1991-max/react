
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import CONFIG from '../config/index';
import { signUpService } from '../actions/signUp/signUpService';
import WelcomeAndIntroduction from '../components/welcomeAndIntroduction/welcomeAndIntroduction';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import configureStore from '../store/configureStore';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
    adapter: new Adapter(),
    disableLifecycleMethods: true
});
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let welcomePagetData = {};
const store = configureStore().store;
const props = {
    "input": {
        "name": "EmploymentIntroductionPage.Income start page.welcomeAndIntroductionPage",
        "value": ""
    },
    "meta": {
        "active": false,
        "asyncValidating": false,
        "autofilled": false,
        "dirty": false,
        "form": "wizard",
        "invalid": false,
        "pristine": true,
        "submitting": false,
        "submitFailed": false,
        "touched": false,
        "valid": true,
        "visited": false
    },
    "members": [
        {
            "label": "s d ",
            "value": 1,
            "personNameIndex": 1,
            "age": 4,
            "gender": "Male",
            "isHead": true,
            "dob": "2017-02-02T12:39:00.000Z",
            "appDate": "2021-10-06T12:39:00.000Z"
        },
        {
            "label": "sdsd sd I",
            "value": 2,
            "personNameIndex": 2,
            "age": 3,
            "gender": "Female",
            "isHead": false,
            "dob": "2018-05-08T12:45:00.000Z"
        }
    ],
    "id": "13.1.1",
    "type": "",
    "style": "",
    "options": "",
    "label": "",
    "placeholder": "",
    "currentStepIndex": 5,
    "fields": [
        {
            "component": "welcomeAndIntroduction",
            "introductionPage": false,
            "name": "welcomeAndIntroductionPage",
            "style": {
                "colWidth": "12",
                "class": ""
            },
            "id": "13.1.1",
            "category": "income"
        }
    ],
    "section": {
        "name": "Income start page",
        "id": "13.1",
        "styleName": "incomePage",
        "fields": [
            {
                "component": "welcomeAndIntroduction",
                "introductionPage": true,
                "name": "welcomeAndIntroductionPage",
                "style": {
                    "colWidth": "12",
                    "class": ""
                },
                "id": "13.1.1",
                "category": "income"
            }
        ]
    },
    "fIndex": 0,
    "config": {
        "id": "welcomeAndIntroduction",
        "align": "center",
        "theme": "theme-background-light-grey"
    },
    "content": {
        "headline": {
            "text": "<strong>Welcome</strong> and <strong>Introductions</strong>"
        },
        "banner": {
            "config": {
                "id": "welcomeAndIntroductionBanner",
                "bannerImage": {
                    "url": "/src/resources/images/small_banner.jpg",
                    "alt": "Banner Image",
                    "title": "Banner Image"
                },
                "theme": "theme-background-dark-grey",
                "height": "short",
                "align": "left"
            },
            "content": {
                "headline": {
                    "text": "Before you begin application here are <strong>a few things you need to know.</strong>"
                },
                "paragraph": {
                    "text": ""
                }
            }
        },
        "instructions": [
            {
                "id": "1",
                "headline": {
                    "text": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
                    "links": {}
                },
                "video": {},
                "programs": [],
                "progress": []
            },
            {
                "id": "2",
                "headline": {
                    "text": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book, click here.",
                    "links": {
                        "id": "1",
                        "text": "click here",
                        "href": "https://google.com",
                        "target": "_blank"
                    },
                    "iconDetails": {
                        "url": "/src/resources/images/document.png",
                        "altText": "List of Documents",
                        "title": "List of Documents"
                    }
                },
                "video": {},
                "programs": [],
                "progress": []
            },
            {
                "id": "3",
                "headline": {
                    "text": "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
                    "links": {}
                },
                "video": {
                    "title": "",
                    "paragraph": "",
                    "closeLink": {
                        "image_url": "/src/resources/images/modal_close.png",
                        "altText": "Close Modal",
                        "title": ""
                    },
                    "url": "/src/resources/videos/instruction_video.mp4",
                    "autoPlay": false,
                    "muted": true,
                    "thumbnail": {
                        "url": "/src/resources/images/welcome_introduction_video_thumbnail.png",
                        "altText": "Video Thumbnail"
                    }
                },
                "programs": [],
                "progress": []
            },
            {
                "id": "4",
                "headline": {
                    "text": "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
                    "links": []
                },
                "video": {},
                "programs": [
                    {
                        "id": "1",
                        "programId": "P01",
                        "text": "Health Coverage",
                        "programContent": "Federal and State programs that help pay for health care costs",
                        "tooltipLink": {
                            "text": "Learn More",
                            "href": "http://dhhs.ne.gov/Pages/Medicaid-Eligibility.aspx",
                            "target": "_blank",
                            "title": "Health Coverage"
                        }
                    },
                    {
                        "id": "2",
                        "programId": "P02",
                        "text": "Emergency Cash Assistance",
                        "programContent": "Temporary Assistance for Needy Families",
                        "tooltipLink": {
                            "text": "Learn More",
                            "href": "http://dhhs.ne.gov/Pages/TANF.aspx",
                            "target": "_blank",
                            "title": "Emergency Cash Assistance"
                        }
                    },
                    {
                        "id": "3",
                        "programId": "P03",
                        "text": "Help Paying For Food",
                        "programContent": "Supplemental Nutrition Assistance Program",
                        "tooltipLink": {
                            "text": "Learn More",
                            "href": "http://dhhs.ne.gov/Pages/SNAP.aspx",
                            "target": "_blank",
                            "title": "Help Paying For Food"
                        }
                    }
                ]
            },
            {
                "id": "5",
                "headline": {
                    "text": "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
                    "links": {}
                },
                "video": {},
                "programs": [],
                "progress": [
                    {
                        "id": "1",
                        "title": "In Progress",
                        "description": "It will turn green when you complete that section.",
                        "complete": false
                    },
                    {
                        "id": "2",
                        "title": "Section Completed",
                        "description": "If you have to go back and edit information in any section the bar will turn amber again until you have completed your changes, then it will again turn green.",
                        "complete": true
                    }
                ]
            }
        ],
        "primaryButton": {
            "id": "1",
            "href": "#",
            "text": "BEGIN APPLICATION",
            "target": "_blank"
        }
    }
}
const data = require("./__mocks__/createAccountMockData.json");
describe('WelcomeAndIntroduction Page Component Testing: ', () => {
    test('signUpService data should not be null', async () => {
        axios.post = jest.fn().mockResolvedValue(data);
        welcomePagetData = await signUpService(languageId, stateId);
        expect(welcomePagetData.statusCode).toBe(200);
        //signUpData = signUpData.data;
        welcomePagetData = welcomePagetData.data;
        welcomePagetData = Object.entries(welcomePagetData);
        expect(welcomePagetData.config).not.toBeNull();
        expect(welcomePagetData.content).not.toBeNull();
    }, 60000);

    test('WelcomeAndIntroduction Page Component should have all the required props',
        () => {
            //Object.entries(welcomePagetData).forEach(([key,value])) = > {
            welcomePagetData.forEach(
                (elem) => {
                    if (elem.type) {
                        render(
                            <WelcomeAndIntroduction
                            input={elem}
                            type={elem}
                            fields={elem}
                            />
                        );
                    }
                });
        });
    test('WelcomeAndIntroduction Page Component with some data', () => {
        
                    const welcome = mount(
                        <Router><Provider store={store}>
                            <WelcomeAndIntroduction {...props}
                            onButtonClick={()=>{}} />
                        </Provider>
                        </Router>
					);
					expect(welcome.debug()).toMatchSnapshot();
                
    });
    
    
});
