
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Questions from '../components/questions/questions';
import QuestionGenerator from '../components/questionGenerator/questionGenerator';
import {
	eligibilityQuestionsService
} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
import EligibilityQuestions
	from '../containers/eligibilityQuestions/eligibilityQuestions';
import CONFIG from '../config/index';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import configureStore from '../store/configureStore';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let eligibilityQuestionsPageData = {};
import Adapter from 'enzyme-adapter-react-16';
import Enzyme from 'enzyme';
import { mount } from 'enzyme';
import { reduxForm } from 'redux-form';
import axios from "axios";
jest.mock("axios");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});


const store = configureStore().store;

const questionsErrorJson = {
	anyoneDisabledInHousehold: null,
	anyoneEnrolledInCollege: null,
	anyonePregnantInHousehold: null,
	anyoneUSCitizenInHousehold: null,
	doMembersPurchaseAndPrepareMeals: null,
	monthlyIncomeFromOtherSources: null,
	monthlyIncomeOfHousehold: null,
	monthlySpentOnHeatingAndCooling: null,
	monthlySpentOnRentOrMortage: null,
	numberOfBabiesExcepted: null,
	numberOfPeopleAgeAbove64: null,
	numberOfPeopleAgeBelow18: null,
	numberOfPeopleAgeBetween19and59: null,
	numberOfPeopleAgeBetween60and64: null,
	sizeOfHousehold: null
};

const questionsAnsJson = {
	anyoneDisabledInHousehold: '',
	anyoneEnrolledInCollege: '',
	anyonePregnantInHousehold: '',
	anyoneUSCitizenInHousehold: '',
	doMembersPurchaseAndPrepareMeals: '',
	monthlyIncomeFromOtherSources: '',
	monthlyIncomeOfHousehold: '',
	monthlySpentOnHeatingAndCooling: '',
	monthlySpentOnRentOrMortage: '',
	numberOfBabiesExcepted: '',
	numberOfPeopleAgeAbove64: '',
	numberOfPeopleAgeBelow18: '',
	numberOfPeopleAgeBetween19and59: '',
	numberOfPeopleAgeBetween60and64: '',
	sizeOfHousehold: ''
};

const props = {
    "array": {},
    "anyTouched": false,
    "asyncValidating": false,
    "dirty": false,
    "form": "questions_form",
    "initialized": false,
    "invalid": false,
    "pristine": true,
    "submitting": false,
    "submitAsSideEffect": false,
    "submitFailed": false,
    "submitSucceeded": false,
    "valid": true,
    "config": {
        "icon": {
            "alt": "banner image",
            "title": "",
            "url": "/src/resources/images/white_tick.png"
        },
        "theme": "theme-background-light",
        "id": "146",
        "align": "center",
        "height": "tall"
    },
    "content": {
        "pages": [
            {
                "set": {
                    "headline": {
                        "text": "Page 1 out of 6"
                    }
                },
                "questions": [
                    {
                        "question": "1. How many people are in your household, including yourself? ",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 0,
                                "cols": 0
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "",
                            "dataType": "text",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "",
                            "minValue": "",
                            "hint": "",
                            "name": "sizeOfHousehold",
                            "options": [
                                {
                                    "title": "Select",
                                    "value": ""
                                },
                                {
                                    "title": "1",
                                    "value": "1"
                                },
                                {
                                    "title": "2",
                                    "value": "2"
                                },
                                {
                                    "title": "3",
                                    "value": "3"
                                },
                                {
                                    "title": "4",
                                    "value": "4"
                                },
                                {
                                    "title": "5",
                                    "value": "5"
                                },
                                {
                                    "title": "6",
                                    "value": "6"
                                },
                                {
                                    "title": "7",
                                    "value": "7"
                                },
                                {
                                    "title": "8",
                                    "value": "8"
                                },
                                {
                                    "title": "9",
                                    "value": "9"
                                },
                                {
                                    "title": "10",
                                    "value": "10"
                                },
                                {
                                    "title": "11",
                                    "value": "11"
                                },
                                {
                                    "title": "12",
                                    "value": "12"
                                },
                                {
                                    "title": "13",
                                    "value": "13"
                                },
                                {
                                    "title": "14",
                                    "value": "14"
                                },
                                {
                                    "title": "15",
                                    "value": "15"
                                },
                                {
                                    "title": "16",
                                    "value": "16"
                                },
                                {
                                    "title": "17",
                                    "value": "17"
                                },
                                {
                                    "title": "18",
                                    "value": "18"
                                },
                                {
                                    "title": "19",
                                    "value": "19"
                                },
                                {
                                    "title": "20",
                                    "value": "20"
                                }
                            ],
                            "validations": [
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please select a value",
                                    "type": "empty"
                                },
                                {
                                    "validationRule": "",
                                    "errorMessage": "The number of household members must be the same as the number reported above.",
                                    "type": "countMismatch"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "select",
                            "maxLength": ""
                        },
                        "id": "874",
                        "refId": "",
                        "descriptiveText": [
                            {
                                "description": "Your household is made up of the people in your immediate family, anyone living in your home and everyone you claim as a tax dependent.",
                                "word": "household"
                            }
                        ]
                    },
                    {
                        "question": "2. What are the ages of all household members?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 4,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "",
                            "dataType": "",
                            "minLength": "",
                            "subQuestions": [
                                {
                                    "question": "a) Number of people 18 years of age and under:",
                                    "answer": {
                                        "isRequired": 0,
                                        "maxValue": "",
                                        "defaultValue": "",
                                        "prefix": "",
                                        "dataType": "text",
                                        "minLength": "",
                                        "suffix": "",
                                        "minValue": "",
                                        "hint": "",
                                        "name": "numberOfPeopleAgeBelow18",
                                        "options": [],
                                        "validations": [
                                            {
                                                "validationRule": "^[0-9]+$",
                                                "errorMessage": "Please enter only numbers.",
                                                "type": "integer"
                                            }
                                        ],
                                        "fieldType": "input",
                                        "maxLength": ""
                                    },
                                    "dependency": [],
                                    "id": "815",
                                    "refId": "",
                                    "descriptiveText": []
                                },
                                {
                                    "question": "b) Number of people between the ages of 19 and 59:",
                                    "answer": {
                                        "isRequired": 0,
                                        "maxValue": "",
                                        "defaultValue": "",
                                        "prefix": "",
                                        "dataType": "text",
                                        "minLength": "",
                                        "suffix": "",
                                        "minValue": "",
                                        "hint": "",
                                        "name": "numberOfPeopleAgeBetween19and59",
                                        "options": [],
                                        "validations": [
                                            {
                                                "validationRule": "^[0-9]+$",
                                                "errorMessage": "Please enter only numbers.",
                                                "type": "integer"
                                            }
                                        ],
                                        "fieldType": "input",
                                        "maxLength": ""
                                    },
                                    "dependency": [],
                                    "id": "816",
                                    "refId": "",
                                    "descriptiveText": []
                                },
                                {
                                    "question": "c) Number of people age 60 through 64:",
                                    "answer": {
                                        "isRequired": 0,
                                        "maxValue": "",
                                        "defaultValue": "",
                                        "prefix": "",
                                        "dataType": "text",
                                        "minLength": "",
                                        "suffix": "",
                                        "minValue": "",
                                        "hint": "",
                                        "name": "numberOfPeopleAgeBetween60and64",
                                        "options": [],
                                        "validations": [
                                            {
                                                "validationRule": "^[0-9]+$",
                                                "errorMessage": "Please enter only numbers.",
                                                "type": "integer"
                                            }
                                        ],
                                        "fieldType": "input",
                                        "maxLength": ""
                                    },
                                    "dependency": [],
                                    "id": "817",
                                    "refId": "",
                                    "descriptiveText": []
                                },
                                {
                                    "question": "d) Number of people age 65 or older:",
                                    "answer": {
                                        "isRequired": 0,
                                        "maxValue": "",
                                        "defaultValue": "",
                                        "prefix": "",
                                        "dataType": "text",
                                        "minLength": "",
                                        "suffix": "",
                                        "minValue": "",
                                        "hint": "",
                                        "name": "numberOfPeopleAgeAbove64",
                                        "options": [],
                                        "validations": [
                                            {
                                                "validationRule": "^[0-9]+$",
                                                "errorMessage": "Please enter only numbers.",
                                                "type": "integer"
                                            }
                                        ],
                                        "fieldType": "input",
                                        "maxLength": ""
                                    },
                                    "dependency": [],
                                    "id": "818",
                                    "refId": "",
                                    "descriptiveText": []
                                }
                            ],
                            "suffix": "",
                            "minValue": "",
                            "hint": "",
                            "name": "",
                            "options": [],
                            "validations": [
                                {
                                    "validationRule": "",
                                    "errorMessage": "",
                                    "type": ""
                                }
                            ],
                            "questionType": "multipleOptions",
                            "fieldType": "",
                            "maxLength": ""
                        },
                        "id": "818",
                        "refId": "2",
                        "descriptiveText": []
                    }
                ],
                "banner": {
                    "paragraph": {
                        "text": "Screening provides a quick and easy way to check possible eligibility for Health Coverage, Help Paying for Food, and Emergency Cash Assistance. First, we need to gather some information about your household size."
                    }
                },
                "id": "page1"
            },
            {
                "set": {
                    "headline": {
                        "text": "Page 2 out of 6"
                    }
                },
                "questions": [
                    {
                        "question": "3. Is anyone in your household pregnant?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "",
                            "dataType": "",
                            "minLength": "",
                            "subQuestions": [
                                {
                                    "question": "How many babies are expected? ",
                                    "answer": {
                                        "isRequired": 0,
                                        "maxValue": "",
                                        "defaultValue": "",
                                        "prefix": "",
                                        "dataType": "text",
                                        "minLength": "",
                                        "suffix": "",
                                        "minValue": "1",
                                        "hint": "",
                                        "name": "numberOfBabiesExcepted",
                                        "options": [],
                                        "validations": [
                                            {
                                                "validationRule": "",
                                                "errorMessage": "Please enter only numbers.",
                                                "type": "empty"
                                            },
                                            {
                                                "validationRule": "^[0-9]+$",
                                                "errorMessage": "Please enter only numbers.",
                                                "type": "integer"
                                            }
                                        ],
                                        "fieldType": "input",
                                        "maxLength": ""
                                    },
                                    "dependency": [
                                        {
                                            "trigger_values": "yes",
                                            "state": "visible"
                                        }
                                    ],
                                    "id": "823",
                                    "refId": "",
                                    "descriptiveText": []
                                }
                            ],
                            "suffix": "",
                            "minValue": "",
                            "hint": "",
                            "name": "anyonePregnantInHousehold",
                            "options": [
                                {
                                    "title": "Yes",
                                    "value": "yes"
                                },
                                {
                                    "title": "No",
                                    "value": "no"
                                }
                            ],
                            "validations": [
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please select Yes or No.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "radio",
                            "maxLength": ""
                        },
                        "id": "823",
                        "refId": "2",
                        "descriptiveText": []
                    }
                ],
                "banner": {
                    "paragraph": {
                        "text": "One additional question about your household size."
                    }
                },
                "id": "page2"
            },
            {
                "set": {
                    "headline": {
                        "text": "Page 3 out of 6"
                    }
                },
                "questions": [
                    {
                        "question": "4. Do all household members purchase and prepare meals together?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "",
                            "dataType": "",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "",
                            "minValue": "",
                            "hint": "",
                            "name": "doMembersPurchaseAndPrepareMeals",
                            "options": [
                                {
                                    "title": "Yes",
                                    "value": "yes"
                                },
                                {
                                    "title": "No",
                                    "value": "no"
                                }
                            ],
                            "validations": [
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please select Yes or No.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "radio",
                            "maxLength": ""
                        },
                        "id": "847",
                        "refId": "2",
                        "descriptiveText": []
                    }
                ],
                "banner": {
                    "paragraph": {
                        "text": "Meal preperation information is needed to see if you can get help paying for food."
                    }
                },
                "id": "page3"
            },
            {
                "set": {
                    "headline": {
                        "text": "Page 4 out of 6"
                    }
                },
                "questions": [
                    {
                        "question": "5. Is anyone in your household disabled?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "",
                            "dataType": "",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "",
                            "minValue": "",
                            "hint": "",
                            "name": "anyoneDisabledInHousehold",
                            "options": [
                                {
                                    "title": "Yes",
                                    "value": "yes"
                                },
                                {
                                    "title": "No",
                                    "value": "no"
                                }
                            ],
                            "validations": [
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please select Yes or No.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "radio",
                            "maxLength": ""
                        },
                        "id": "830",
                        "refId": "2",
                        "descriptiveText": [
                            {
                                "description": "The inability to engage in any substantial gainful activity because of a physical or mental impairment as determined by a physician.",
                                "word": "disabled"
                            }
                        ]
                    },
                    {
                        "question": "6. Is everyone in your household a US Citizen and/or a Naturalized Citizen?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "",
                            "dataType": "",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "",
                            "minValue": "",
                            "hint": "",
                            "name": "anyoneUSCitizenInHousehold",
                            "options": [
                                {
                                    "title": "Yes",
                                    "value": "yes"
                                },
                                {
                                    "title": "No",
                                    "value": "no"
                                }
                            ],
                            "validations": [
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please select Yes or No.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "radio",
                            "maxLength": ""
                        },
                        "id": "832",
                        "refId": "2",
                        "descriptiveText": [
                            {
                                "description": "Includes individuals born in the U.S., Puerto Rico, Guam, Northern Mariana Islands, Virgin Islands, American Samoa or Swan's Island and foreign born children (under age 18) residing in the U.S. with their birth or adoptive parents (at least one of whom is a U.S. citizen by birth or naturalization).",
                                "word": "US Citizen"
                            },
                            {
                                "description": "A person who was born in a foreign country or is a foreign national but has lawfully become a citizen of the U.S.",
                                "word": "Naturalized Citizen"
                            }
                        ]
                    },
                    {
                        "question": "7. Is anyone in your household enrolled in college?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "",
                            "dataType": "",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "",
                            "minValue": "",
                            "hint": "",
                            "name": "anyoneEnrolledInCollege",
                            "options": [
                                {
                                    "title": "Yes",
                                    "value": "yes"
                                },
                                {
                                    "title": "No",
                                    "value": "no"
                                }
                            ],
                            "validations": [
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please select Yes or No.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "radio",
                            "maxLength": ""
                        },
                        "id": "848",
                        "refId": "2",
                        "descriptiveText": []
                    }
                ],
                "banner": {
                    "paragraph": {
                        "text": "Answer these three questions and you are almost finished."
                    }
                },
                "id": "page4"
            },
            {
                "set": {
                    "headline": {
                        "text": "Page 5 out of 6"
                    }
                },
                "questions": [
                    {
                        "question": "8. How much money (before taxes and other deductions) does your household make monthly from jobs including self-employment?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "$",
                            "dataType": "text",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "/month",
                            "minValue": "",
                            "hint": "You must enter a number, even if it's 0.00.",
                            "name": "monthlyIncomeOfHousehold",
                            "options": [],
                            "validations": [
                                {
                                    "validationRule": "^[0-9.]+$",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "decimal"
                                },
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "input",
                            "maxLength": "10"
                        },
                        "id": "849",
                        "refId": "2",
                        "descriptiveText": [
                            {
                                "description": "Income is derived from carrying on a \"trade or business\" as a sole proprietor, an independent contractor or some forms of partnerships.",
                                "word": "self-employment"
                            },
                            {
                                "description": "Any income earned through employment of any adults in the home that is declaired on your taxes.",
                                "word": "money"
                            }
                        ]
                    },
                    {
                        "question": "9. How much money does your household make monthly from other sources of income? (for example; Social Security, Supplemental Security Income, Unemployment Income, Cash, Gifts, Contributions, Rental and Other Income)?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "$",
                            "dataType": "text",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "/month",
                            "minValue": "",
                            "hint": "You must enter a number, even if it's 0.00.",
                            "name": "monthlyIncomeFromOtherSources",
                            "options": [],
                            "validations": [
                                {
                                    "validationRule": "^[0-9.]+$",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "decimal"
                                },
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "input",
                            "maxLength": "10"
                        },
                        "id": "850",
                        "refId": "2",
                        "descriptiveText": []
                    }
                ],
                "banner": {
                    "paragraph": {
                        "text": "Tell us about income you report on your federal taxes"
                    }
                },
                "id": "page5"
            },
            {
                "set": {
                    "headline": {
                        "text": "Page 6 out of 6"
                    }
                },
                "questions": [
                    {
                        "question": "10. How much money does your household pay monthly for rent or mortgage?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "$",
                            "dataType": "text",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "/month",
                            "minValue": "",
                            "hint": "You must enter a number, even if it's 0.00.",
                            "name": "monthlySpentOnRentOrMortage",
                            "options": [],
                            "validations": [
                                {
                                    "validationRule": "^[0-9.]+$",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "decimal"
                                },
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "input",
                            "maxLength": "10"
                        },
                        "id": "851",
                        "refId": "2",
                        "descriptiveText": []
                    },
                    {
                        "question": "11. How much money does your household pay monthly for heating and cooling?",
                        "answer": {
                            "isRequired": 1,
                            "subQuestionsStructure": {
                                "rows": 1,
                                "cols": 1
                            },
                            "maxValue": "",
                            "defaultValue": "",
                            "prefix": "$",
                            "dataType": "text",
                            "minLength": "",
                            "subQuestions": [],
                            "suffix": "/month",
                            "minValue": "",
                            "hint": "You must enter a number, even if it's 0.00.",
                            "name": "monthlySpentOnHeatingAndCooling",
                            "options": [],
                            "validations": [
                                {
                                    "validationRule": "^[0-9.]+$",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "decimal"
                                },
                                {
                                    "validationRule": "",
                                    "errorMessage": "Please enter a dollar amount.",
                                    "type": "empty"
                                }
                            ],
                            "questionType": "formField",
                            "fieldType": "input",
                            "maxLength": "10"
                        },
                        "id": "852",
                        "refId": "2",
                        "descriptiveText": []
                    }
                ],
                "banner": {
                    "paragraph": {
                        "text": "Tell us about expenses you have."
                    }
                },
                "id": "page6"
            }
        ],
        "secondaryButton": {
            "name": "back_button",
            "id": "858",
            "href": "#",
            "text": "BACK",
            "target": ""
        },
        "primaryButton": {
            "name": "next_button",
            "id": "857",
            "href": "#",
            "text": "NEXT",
            "target": ""
        },
        "headline": {
            "text": "Page"
        }
    },
    "modal": [
        {
            "submitModal": {
                "paragraph": "Select View Results to see the results of your screening.  Household members may be eligible for programs marked with a checkbox. Even if a program is not marked, someone in your household may still be eligible for those benefits.<br><br>You may apply for any combination of programs by selecting the program checkbox and clicking apply now.  Submitting an application is the only way to know which benefits household members may be eligible for.",
                "closeLink": {
                    "altText": null,
                    "image_url": "/src/resources/images/modal_close.png",
                    "id": "6115",
                    "title": "",
                    "url": "#closelink"
                },
                "primaryButton": {
                    "id": "1703",
                    "href": "#",
                    "text": "VIEW RESULTS",
                    "target": "_self"
                },
                "id": "1701",
                "title": "Screening Results"
            }
        },
        {
            "warningModal": {
                "paragraph": "If you do, any information you entered will be lost. Click \"<strong>OK</strong>\" to continue or click \"<strong>CANCEL</strong>\" to stay on the current page.",
                "secondaryButton": {
                    "id": "6111",
                    "href": "#",
                    "text": "CANCEL",
                    "target": "_self"
                },
                "closeLink": {
                    "altText": "close",
                    "image_url": "/src/resources/images/modal_close.png",
                    "id": "6112",
                    "title": "",
                    "url": "#closelink"
                },
                "primaryButton": {
                    "id": "1709",
                    "href": "#",
                    "text": "OK",
                    "target": "_self"
                },
                "id": "1707",
                "title": "Are you sure you want to leave this page?"
            }
        }
    ],
    "pure": true,
    "_reduxForm": null,
    "questionsErrorJson": {
        "sizeOfHousehold": null,
        "numberOfPeopleAgeBelow18": null,
        "numberOfPeopleAgeBetween19and59": null,
        "numberOfPeopleAgeBetween60and64": null,
        "numberOfPeopleAgeAbove64": null,
        "anyonePregnantInHousehold": null,
        "numberOfBabiesExcepted": null,
        "doMembersPurchaseAndPrepareMeals": null,
        "anyoneDisabledInHousehold": null,
        "anyoneUSCitizenInHousehold": null,
        "anyoneEnrolledInCollege": null,
        "monthlyIncomeOfHousehold": null,
        "monthlyIncomeFromOtherSources": null,
        "monthlySpentOnRentOrMortage": null,
        "monthlySpentOnHeatingAndCooling": null
    },
    "questionsAnsJson": {
        "sizeOfHousehold": "",
        "numberOfPeopleAgeBelow18": "",
        "numberOfPeopleAgeBetween19and59": "",
        "numberOfPeopleAgeBetween60and64": "",
        "numberOfPeopleAgeAbove64": "",
        "anyonePregnantInHousehold": "",
        "numberOfBabiesExcepted": "",
        "doMembersPurchaseAndPrepareMeals": "",
        "anyoneDisabledInHousehold": "",
        "anyoneUSCitizenInHousehold": "",
        "anyoneEnrolledInCollege": "",
        "monthlyIncomeOfHousehold": "",
        "monthlyIncomeFromOtherSources": "",
        "monthlySpentOnRentOrMortage": "",
        "monthlySpentOnHeatingAndCooling": ""
    },
    "curPagePosition": 1,
    "curPageSize": 6,
    "progress": 0,
    "viewport": "dedicated",
    "className": "questions"
};

const propsQuestionGen = {
    "question": "1. How many people are in your household, including yourself? ",
    "answer": {
        "isRequired": 1,
        "subQuestionsStructure": {
            "rows": 0,
            "cols": 0
        },
        "maxValue": "",
        "defaultValue": "",
        "prefix": "",
        "dataType": "text",
        "minLength": "",
        "subQuestions": [],
        "suffix": "",
        "minValue": "",
        "hint": "",
        "name": "sizeOfHousehold",
        "options": [
            {
                "title": "Select",
                "value": ""
            },
            {
                "title": "1",
                "value": "1"
            },
            {
                "title": "2",
                "value": "2"
            },
            {
                "title": "3",
                "value": "3"
            },
            {
                "title": "4",
                "value": "4"
            },
            {
                "title": "5",
                "value": "5"
            },
            {
                "title": "6",
                "value": "6"
            },
            {
                "title": "7",
                "value": "7"
            },
            {
                "title": "8",
                "value": "8"
            },
            {
                "title": "9",
                "value": "9"
            },
            {
                "title": "10",
                "value": "10"
            },
            {
                "title": "11",
                "value": "11"
            },
            {
                "title": "12",
                "value": "12"
            },
            {
                "title": "13",
                "value": "13"
            },
            {
                "title": "14",
                "value": "14"
            },
            {
                "title": "15",
                "value": "15"
            },
            {
                "title": "16",
                "value": "16"
            },
            {
                "title": "17",
                "value": "17"
            },
            {
                "title": "18",
                "value": "18"
            },
            {
                "title": "19",
                "value": "19"
            },
            {
                "title": "20",
                "value": "20"
            }
        ],
        "validations": [
            {
                "validationRule": "",
                "errorMessage": "Please select a value",
                "type": "empty"
            },
            {
                "validationRule": "",
                "errorMessage": "The number of household members must be the same as the number reported above.",
                "type": "countMismatch"
            }
        ],
        "questionType": "formField",
        "fieldType": "select",
        "maxLength": ""
    },
    "id": "874",
    "refId": "",
    "descriptiveText": [
        {
            "description": "Your household is made up of the people in your immediate family, anyone living in your home and everyone you claim as a tax dependent.",
            "word": "household"
        }
    ],
    "questionsErrorJson": {
        "sizeOfHousehold": null,
        "numberOfPeopleAgeBelow18": null,
        "numberOfPeopleAgeBetween19and59": null,
        "numberOfPeopleAgeBetween60and64": null,
        "numberOfPeopleAgeAbove64": null,
        "anyonePregnantInHousehold": null,
        "numberOfBabiesExcepted": null,
        "doMembersPurchaseAndPrepareMeals": null,
        "anyoneDisabledInHousehold": null,
        "anyoneUSCitizenInHousehold": null,
        "anyoneEnrolledInCollege": null,
        "monthlyIncomeOfHousehold": null,
        "monthlyIncomeFromOtherSources": null,
        "monthlySpentOnRentOrMortage": null,
        "monthlySpentOnHeatingAndCooling": null
    },
    "questionsAnsJson": {
        "sizeOfHousehold": "",
        "numberOfPeopleAgeBelow18": "",
        "numberOfPeopleAgeBetween19and59": "",
        "numberOfPeopleAgeBetween60and64": "",
        "numberOfPeopleAgeAbove64": "",
        "anyonePregnantInHousehold": "",
        "numberOfBabiesExcepted": "",
        "doMembersPurchaseAndPrepareMeals": "",
        "anyoneDisabledInHousehold": "",
        "anyoneUSCitizenInHousehold": "",
        "anyoneEnrolledInCollege": "",
        "monthlyIncomeOfHousehold": "",
        "monthlyIncomeFromOtherSources": "",
        "monthlySpentOnRentOrMortage": "",
        "monthlySpentOnHeatingAndCooling": ""
    },
    "questions": {
        "data": {
            "stateId": "GA",
            "languageId": "en",
            "screenName": "EligibilityQuestions",
            "pageId": "49",
            "pageName": "Eligibility Questions page",
            "config": {
                "backgroundImage": {
                    "size": "",
                    "alt": "",
                    "position": "",
                    "url": "/src/resources/images/white_tick.png"
                },
                "id": "42",
                "align": "center"
            },
            "content": {
                "summary": {
                    "content": {
                        "banner": {
                            "paragraph": {
                                "text": "Check your responses and make any corrections needed."
                            }
                        },
                        "primaryButton": {
                            "name": "NA",
                            "id": "1208",
                            "href": "#",
                            "text": "REVIEW SCREENING RESULTS",
                            "target": "_self"
                        },
                        "headline": {
                            "textAlign": "left",
                            "text": "Review your answers and make any corrections before submitting."
                        }
                    }
                },
                "footer": {
                    "config": {
                        "theme": "theme-background-dark-grey",
                        "id": "52",
                        "align": "center"
                    },
                    "content": {
                        "copyright": {
                            "textAlign": "center",
                            "text": "&copy; 2012-2019. All Rights Reserved."
                        },
                        "policyLinks": {
                            "textAlign": "center",
                            "items": [
                                {
                                    "id": "22",
                                    "text": "Privacy Policy",
                                    "href": "http://www.nebraska.gov/policies/",
                                    "target": "_blank"
                                },
                                {
                                    "id": "23",
                                    "text": "Accessibility Policy",
                                    "href": "http://www.nebraska.gov/policies/",
                                    "target": "_blank"
                                },
                                {
                                    "id": "24",
                                    "text": "Non-discrimination Policy",
                                    "href": "http://dhhs.ne.gov/Pages/Non-Discrimination-Notice.aspx",
                                    "target": "_blank"
                                }
                            ]
                        },
                        "mainContent": {
                            "textAlign": "left",
                            "text": "The department of Social and Family Services helps children and families succeed as adults and helps the elderly and disabled live with dignity and respect. Our goal is to promote healthier families and safer, more prosperous communities.",
                            "headline": {
                                "text": "State Information"
                            }
                        },
                        "contactDetails": {
                            "textAlign": "right",
                            "items": [
                                {
                                    "altText": "Chat with Us",
                                    "iconDetails": {
                                        "url": "/src/resources/images/chat_icon.png"
                                    },
                                    "id": "9100",
                                    "text": "Chat with Us",
                                    "href": "https://kog.chfs.ky.gov/public/contact/",
                                    "title": ""
                                },
                                {
                                    "altText": "Call Us",
                                    "iconDetails": {
                                        "url": "/src/resources/images/phone_icon.png"
                                    },
                                    "id": "18",
                                    "text": "Call Us",
                                    "href": "https://kog.chfs.ky.gov/public/contact/",
                                    "title": ""
                                },
                                {
                                    "altText": "Email Us",
                                    "iconDetails": {
                                        "url": "/src/resources/images/email_icon.png"
                                    },
                                    "id": "20",
                                    "text": "Email Us",
                                    "href": "https://kog.chfs.ky.gov/public/contact/",
                                    "title": ""
                                }
                            ]
                        }
                    }
                },
                "eligibilityQuestions": {
                    "config": {
                        "icon": {
                            "alt": "banner image",
                            "title": "",
                            "url": "/src/resources/images/white_tick.png"
                        },
                        "theme": "theme-background-light",
                        "id": "146",
                        "align": "center",
                        "height": "tall"
                    },
                    "content": {
                        "pages": [
                            {
                                "set": {
                                    "headline": {
                                        "text": "Page 1 out of 6"
                                    }
                                },
                                "questions": [
                                    {
                                        "question": "1. How many people are in your household, including yourself? ",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 0,
                                                "cols": 0
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "",
                                            "dataType": "text",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "",
                                            "minValue": "",
                                            "hint": "",
                                            "name": "sizeOfHousehold",
                                            "options": [
                                                {
                                                    "title": "Select",
                                                    "value": ""
                                                },
                                                {
                                                    "title": "1",
                                                    "value": "1"
                                                },
                                                {
                                                    "title": "2",
                                                    "value": "2"
                                                },
                                                {
                                                    "title": "3",
                                                    "value": "3"
                                                },
                                                {
                                                    "title": "4",
                                                    "value": "4"
                                                },
                                                {
                                                    "title": "5",
                                                    "value": "5"
                                                },
                                                {
                                                    "title": "6",
                                                    "value": "6"
                                                },
                                                {
                                                    "title": "7",
                                                    "value": "7"
                                                },
                                                {
                                                    "title": "8",
                                                    "value": "8"
                                                },
                                                {
                                                    "title": "9",
                                                    "value": "9"
                                                },
                                                {
                                                    "title": "10",
                                                    "value": "10"
                                                },
                                                {
                                                    "title": "11",
                                                    "value": "11"
                                                },
                                                {
                                                    "title": "12",
                                                    "value": "12"
                                                },
                                                {
                                                    "title": "13",
                                                    "value": "13"
                                                },
                                                {
                                                    "title": "14",
                                                    "value": "14"
                                                },
                                                {
                                                    "title": "15",
                                                    "value": "15"
                                                },
                                                {
                                                    "title": "16",
                                                    "value": "16"
                                                },
                                                {
                                                    "title": "17",
                                                    "value": "17"
                                                },
                                                {
                                                    "title": "18",
                                                    "value": "18"
                                                },
                                                {
                                                    "title": "19",
                                                    "value": "19"
                                                },
                                                {
                                                    "title": "20",
                                                    "value": "20"
                                                }
                                            ],
                                            "validations": [
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please select a value",
                                                    "type": "empty"
                                                },
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "The number of household members must be the same as the number reported above.",
                                                    "type": "countMismatch"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "select",
                                            "maxLength": ""
                                        },
                                        "id": "874",
                                        "refId": "",
                                        "descriptiveText": [
                                            {
                                                "description": "Your household is made up of the people in your immediate family, anyone living in your home and everyone you claim as a tax dependent.",
                                                "word": "household"
                                            }
                                        ]
                                    },
                                    {
                                        "question": "2. What are the ages of all household members?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 4,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "",
                                            "dataType": "",
                                            "minLength": "",
                                            "subQuestions": [
                                                {
                                                    "question": "a) Number of people 18 years of age and under:",
                                                    "answer": {
                                                        "isRequired": 0,
                                                        "maxValue": "",
                                                        "defaultValue": "",
                                                        "prefix": "",
                                                        "dataType": "text",
                                                        "minLength": "",
                                                        "suffix": "",
                                                        "minValue": "",
                                                        "hint": "",
                                                        "name": "numberOfPeopleAgeBelow18",
                                                        "options": [],
                                                        "validations": [
                                                            {
                                                                "validationRule": "^[0-9]+$",
                                                                "errorMessage": "Please enter only numbers.",
                                                                "type": "integer"
                                                            }
                                                        ],
                                                        "fieldType": "input",
                                                        "maxLength": ""
                                                    },
                                                    "dependency": [],
                                                    "id": "815",
                                                    "refId": "",
                                                    "descriptiveText": []
                                                },
                                                {
                                                    "question": "b) Number of people between the ages of 19 and 59:",
                                                    "answer": {
                                                        "isRequired": 0,
                                                        "maxValue": "",
                                                        "defaultValue": "",
                                                        "prefix": "",
                                                        "dataType": "text",
                                                        "minLength": "",
                                                        "suffix": "",
                                                        "minValue": "",
                                                        "hint": "",
                                                        "name": "numberOfPeopleAgeBetween19and59",
                                                        "options": [],
                                                        "validations": [
                                                            {
                                                                "validationRule": "^[0-9]+$",
                                                                "errorMessage": "Please enter only numbers.",
                                                                "type": "integer"
                                                            }
                                                        ],
                                                        "fieldType": "input",
                                                        "maxLength": ""
                                                    },
                                                    "dependency": [],
                                                    "id": "816",
                                                    "refId": "",
                                                    "descriptiveText": []
                                                },
                                                {
                                                    "question": "c) Number of people age 60 through 64:",
                                                    "answer": {
                                                        "isRequired": 0,
                                                        "maxValue": "",
                                                        "defaultValue": "",
                                                        "prefix": "",
                                                        "dataType": "text",
                                                        "minLength": "",
                                                        "suffix": "",
                                                        "minValue": "",
                                                        "hint": "",
                                                        "name": "numberOfPeopleAgeBetween60and64",
                                                        "options": [],
                                                        "validations": [
                                                            {
                                                                "validationRule": "^[0-9]+$",
                                                                "errorMessage": "Please enter only numbers.",
                                                                "type": "integer"
                                                            }
                                                        ],
                                                        "fieldType": "input",
                                                        "maxLength": ""
                                                    },
                                                    "dependency": [],
                                                    "id": "817",
                                                    "refId": "",
                                                    "descriptiveText": []
                                                },
                                                {
                                                    "question": "d) Number of people age 65 or older:",
                                                    "answer": {
                                                        "isRequired": 0,
                                                        "maxValue": "",
                                                        "defaultValue": "",
                                                        "prefix": "",
                                                        "dataType": "text",
                                                        "minLength": "",
                                                        "suffix": "",
                                                        "minValue": "",
                                                        "hint": "",
                                                        "name": "numberOfPeopleAgeAbove64",
                                                        "options": [],
                                                        "validations": [
                                                            {
                                                                "validationRule": "^[0-9]+$",
                                                                "errorMessage": "Please enter only numbers.",
                                                                "type": "integer"
                                                            }
                                                        ],
                                                        "fieldType": "input",
                                                        "maxLength": ""
                                                    },
                                                    "dependency": [],
                                                    "id": "818",
                                                    "refId": "",
                                                    "descriptiveText": []
                                                }
                                            ],
                                            "suffix": "",
                                            "minValue": "",
                                            "hint": "",
                                            "name": "",
                                            "options": [],
                                            "validations": [
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "",
                                                    "type": ""
                                                }
                                            ],
                                            "questionType": "multipleOptions",
                                            "fieldType": "",
                                            "maxLength": ""
                                        },
                                        "id": "818",
                                        "refId": "2",
                                        "descriptiveText": []
                                    }
                                ],
                                "banner": {
                                    "paragraph": {
                                        "text": "Screening provides a quick and easy way to check possible eligibility for Health Coverage, Help Paying for Food, and Emergency Cash Assistance. First, we need to gather some information about your household size."
                                    }
                                },
                                "id": "page1"
                            },
                            {
                                "set": {
                                    "headline": {
                                        "text": "Page 2 out of 6"
                                    }
                                },
                                "questions": [
                                    {
                                        "question": "3. Is anyone in your household pregnant?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "",
                                            "dataType": "",
                                            "minLength": "",
                                            "subQuestions": [
                                                {
                                                    "question": "How many babies are expected? ",
                                                    "answer": {
                                                        "isRequired": 0,
                                                        "maxValue": "",
                                                        "defaultValue": "",
                                                        "prefix": "",
                                                        "dataType": "text",
                                                        "minLength": "",
                                                        "suffix": "",
                                                        "minValue": "1",
                                                        "hint": "",
                                                        "name": "numberOfBabiesExcepted",
                                                        "options": [],
                                                        "validations": [
                                                            {
                                                                "validationRule": "",
                                                                "errorMessage": "Please enter only numbers.",
                                                                "type": "empty"
                                                            },
                                                            {
                                                                "validationRule": "^[0-9]+$",
                                                                "errorMessage": "Please enter only numbers.",
                                                                "type": "integer"
                                                            }
                                                        ],
                                                        "fieldType": "input",
                                                        "maxLength": ""
                                                    },
                                                    "dependency": [
                                                        {
                                                            "trigger_values": "yes",
                                                            "state": "visible"
                                                        }
                                                    ],
                                                    "id": "823",
                                                    "refId": "",
                                                    "descriptiveText": []
                                                }
                                            ],
                                            "suffix": "",
                                            "minValue": "",
                                            "hint": "",
                                            "name": "anyonePregnantInHousehold",
                                            "options": [
                                                {
                                                    "title": "Yes",
                                                    "value": "yes"
                                                },
                                                {
                                                    "title": "No",
                                                    "value": "no"
                                                }
                                            ],
                                            "validations": [
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please select Yes or No.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "radio",
                                            "maxLength": ""
                                        },
                                        "id": "823",
                                        "refId": "2",
                                        "descriptiveText": []
                                    }
                                ],
                                "banner": {
                                    "paragraph": {
                                        "text": "One additional question about your household size."
                                    }
                                },
                                "id": "page2"
                            },
                            {
                                "set": {
                                    "headline": {
                                        "text": "Page 3 out of 6"
                                    }
                                },
                                "questions": [
                                    {
                                        "question": "4. Do all household members purchase and prepare meals together?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "",
                                            "dataType": "",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "",
                                            "minValue": "",
                                            "hint": "",
                                            "name": "doMembersPurchaseAndPrepareMeals",
                                            "options": [
                                                {
                                                    "title": "Yes",
                                                    "value": "yes"
                                                },
                                                {
                                                    "title": "No",
                                                    "value": "no"
                                                }
                                            ],
                                            "validations": [
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please select Yes or No.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "radio",
                                            "maxLength": ""
                                        },
                                        "id": "847",
                                        "refId": "2",
                                        "descriptiveText": []
                                    }
                                ],
                                "banner": {
                                    "paragraph": {
                                        "text": "Meal preperation information is needed to see if you can get help paying for food."
                                    }
                                },
                                "id": "page3"
                            },
                            {
                                "set": {
                                    "headline": {
                                        "text": "Page 4 out of 6"
                                    }
                                },
                                "questions": [
                                    {
                                        "question": "5. Is anyone in your household disabled?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "",
                                            "dataType": "",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "",
                                            "minValue": "",
                                            "hint": "",
                                            "name": "anyoneDisabledInHousehold",
                                            "options": [
                                                {
                                                    "title": "Yes",
                                                    "value": "yes"
                                                },
                                                {
                                                    "title": "No",
                                                    "value": "no"
                                                }
                                            ],
                                            "validations": [
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please select Yes or No.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "radio",
                                            "maxLength": ""
                                        },
                                        "id": "830",
                                        "refId": "2",
                                        "descriptiveText": [
                                            {
                                                "description": "The inability to engage in any substantial gainful activity because of a physical or mental impairment as determined by a physician.",
                                                "word": "disabled"
                                            }
                                        ]
                                    },
                                    {
                                        "question": "6. Is everyone in your household a US Citizen and/or a Naturalized Citizen?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "",
                                            "dataType": "",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "",
                                            "minValue": "",
                                            "hint": "",
                                            "name": "anyoneUSCitizenInHousehold",
                                            "options": [
                                                {
                                                    "title": "Yes",
                                                    "value": "yes"
                                                },
                                                {
                                                    "title": "No",
                                                    "value": "no"
                                                }
                                            ],
                                            "validations": [
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please select Yes or No.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "radio",
                                            "maxLength": ""
                                        },
                                        "id": "832",
                                        "refId": "2",
                                        "descriptiveText": [
                                            {
                                                "description": "Includes individuals born in the U.S., Puerto Rico, Guam, Northern Mariana Islands, Virgin Islands, American Samoa or Swan's Island and foreign born children (under age 18) residing in the U.S. with their birth or adoptive parents (at least one of whom is a U.S. citizen by birth or naturalization).",
                                                "word": "US Citizen"
                                            },
                                            {
                                                "description": "A person who was born in a foreign country or is a foreign national but has lawfully become a citizen of the U.S.",
                                                "word": "Naturalized Citizen"
                                            }
                                        ]
                                    },
                                    {
                                        "question": "7. Is anyone in your household enrolled in college?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "",
                                            "dataType": "",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "",
                                            "minValue": "",
                                            "hint": "",
                                            "name": "anyoneEnrolledInCollege",
                                            "options": [
                                                {
                                                    "title": "Yes",
                                                    "value": "yes"
                                                },
                                                {
                                                    "title": "No",
                                                    "value": "no"
                                                }
                                            ],
                                            "validations": [
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please select Yes or No.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "radio",
                                            "maxLength": ""
                                        },
                                        "id": "848",
                                        "refId": "2",
                                        "descriptiveText": []
                                    }
                                ],
                                "banner": {
                                    "paragraph": {
                                        "text": "Answer these three questions and you are almost finished."
                                    }
                                },
                                "id": "page4"
                            },
                            {
                                "set": {
                                    "headline": {
                                        "text": "Page 5 out of 6"
                                    }
                                },
                                "questions": [
                                    {
                                        "question": "8. How much money (before taxes and other deductions) does your household make monthly from jobs including self-employment?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "$",
                                            "dataType": "text",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "/month",
                                            "minValue": "",
                                            "hint": "You must enter a number, even if it's 0.00.",
                                            "name": "monthlyIncomeOfHousehold",
                                            "options": [],
                                            "validations": [
                                                {
                                                    "validationRule": "^[0-9.]+$",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "decimal"
                                                },
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "input",
                                            "maxLength": "10"
                                        },
                                        "id": "849",
                                        "refId": "2",
                                        "descriptiveText": [
                                            {
                                                "description": "Income is derived from carrying on a \"trade or business\" as a sole proprietor, an independent contractor or some forms of partnerships.",
                                                "word": "self-employment"
                                            },
                                            {
                                                "description": "Any income earned through employment of any adults in the home that is declaired on your taxes.",
                                                "word": "money"
                                            }
                                        ]
                                    },
                                    {
                                        "question": "9. How much money does your household make monthly from other sources of income? (for example; Social Security, Supplemental Security Income, Unemployment Income, Cash, Gifts, Contributions, Rental and Other Income)?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "$",
                                            "dataType": "text",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "/month",
                                            "minValue": "",
                                            "hint": "You must enter a number, even if it's 0.00.",
                                            "name": "monthlyIncomeFromOtherSources",
                                            "options": [],
                                            "validations": [
                                                {
                                                    "validationRule": "^[0-9.]+$",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "decimal"
                                                },
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "input",
                                            "maxLength": "10"
                                        },
                                        "id": "850",
                                        "refId": "2",
                                        "descriptiveText": []
                                    }
                                ],
                                "banner": {
                                    "paragraph": {
                                        "text": "Tell us about income you report on your federal taxes"
                                    }
                                },
                                "id": "page5"
                            },
                            {
                                "set": {
                                    "headline": {
                                        "text": "Page 6 out of 6"
                                    }
                                },
                                "questions": [
                                    {
                                        "question": "10. How much money does your household pay monthly for rent or mortgage?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "$",
                                            "dataType": "text",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "/month",
                                            "minValue": "",
                                            "hint": "You must enter a number, even if it's 0.00.",
                                            "name": "monthlySpentOnRentOrMortage",
                                            "options": [],
                                            "validations": [
                                                {
                                                    "validationRule": "^[0-9.]+$",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "decimal"
                                                },
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "input",
                                            "maxLength": "10"
                                        },
                                        "id": "851",
                                        "refId": "2",
                                        "descriptiveText": []
                                    },
                                    {
                                        "question": "11. How much money does your household pay monthly for heating and cooling?",
                                        "answer": {
                                            "isRequired": 1,
                                            "subQuestionsStructure": {
                                                "rows": 1,
                                                "cols": 1
                                            },
                                            "maxValue": "",
                                            "defaultValue": "",
                                            "prefix": "$",
                                            "dataType": "text",
                                            "minLength": "",
                                            "subQuestions": [],
                                            "suffix": "/month",
                                            "minValue": "",
                                            "hint": "You must enter a number, even if it's 0.00.",
                                            "name": "monthlySpentOnHeatingAndCooling",
                                            "options": [],
                                            "validations": [
                                                {
                                                    "validationRule": "^[0-9.]+$",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "decimal"
                                                },
                                                {
                                                    "validationRule": "",
                                                    "errorMessage": "Please enter a dollar amount.",
                                                    "type": "empty"
                                                }
                                            ],
                                            "questionType": "formField",
                                            "fieldType": "input",
                                            "maxLength": "10"
                                        },
                                        "id": "852",
                                        "refId": "2",
                                        "descriptiveText": []
                                    }
                                ],
                                "banner": {
                                    "paragraph": {
                                        "text": "Tell us about expenses you have."
                                    }
                                },
                                "id": "page6"
                            }
                        ],
                        "secondaryButton": {
                            "name": "back_button",
                            "id": "858",
                            "href": "#",
                            "text": "BACK",
                            "target": ""
                        },
                        "primaryButton": {
                            "name": "next_button",
                            "id": "857",
                            "href": "#",
                            "text": "NEXT",
                            "target": ""
                        },
                        "headline": {
                            "text": "Page"
                        }
                    }
                },
                "loader": {
                    "text": "Your screening results are on the way."
                },
                "header": {
                    "config": {
                        "theme": "theme-background-light",
                        "id": "43",
                        "align": "center"
                    },
                    "content": {
                        "languageDetails": {
                            "textAlign": "right",
                            "options": [
                                {
                                    "title": "English",
                                    "value": "en"
                                },
                                {
                                    "title": "Tiếng Việt",
                                    "value": "vi"
                                },
                                {
                                    "title": "АНГЛІЙСЬКА",
                                    "value": "uk"
                                },
                                {
                                    "title": "русский",
                                    "value": "ru"
                                },
                                {
                                    "title": "ESPAÑOLA",
                                    "value": "es"
                                },
                                {
                                    "title": "Português",
                                    "value": "pt"
                                },
                                {
                                    "title": "英语",
                                    "value": "zh"
                                }
                            ],
                            "defaultLang": {
                                "title": "English",
                                "value": "en"
                            }
                        },
                        "logoDetails": {
                            "items": [
                                {
                                    "altText": "State logo",
                                    "textAlign": "center",
                                    "id": "4",
                                    "href": "http://dhhs.ne.gov/Pages/default.aspx",
                                    "title": "",
                                    "url": "/src/resources/images/state_logo.png",
                                    "target": "_blank"
                                }
                            ]
                        },
                        "welcomeMessage": {
                            "text": "Welcome"
                        },
                        "navigationDetails": {
                            "textAlign": "right",
                            "theme": "theme-background-light",
                            "items": [
                                {
                                    "highlight": true,
                                    "id": "880",
                                    "text": "HOME",
                                    "href": "/home",
                                    "target": "_self"
                                },
                                {
                                    "highlight": false,
                                    "id": "881",
                                    "text": "LOGIN",
                                    "href": "/login",
                                    "target": "_self"
                                },
                                {
                                    "highlight": false,
                                    "id": "882",
                                    "text": "CREATE AN ACCOUNT",
                                    "href": "/create-account",
                                    "target": "_self"
                                },
                                {
                                    "highlight": false,
                                    "id": "883",
                                    "text": "HELP",
                                    "href": "/help",
                                    "target": "_blank"
                                },
                                {
                                    "highlight": false,
                                    "id": "884",
                                    "text": "ABOUT US",
                                    "href": "http://dhhs.ne.gov/Pages/About-DHHS.aspx",
                                    "target": "_blank"
                                },
                                {
                                    "highlight": false,
                                    "subMenu": [
                                        {
                                            "highlight": false,
                                            "id": "16988",
                                            "text": "My Profile",
                                            "href": "/user/my-account",
                                            "target": "_self"
                                        },
                                        {
                                            "highlight": false,
                                            "id": "16989",
                                            "text": "Logout",
                                            "href": "/logout",
                                            "target": "_self"
                                        }
                                    ],
                                    "id": "16987",
                                    "text": "MY ACCOUNT",
                                    "href": "#",
                                    "target": "_self"
                                }
                            ]
                        }
                    }
                },
                "banner": {
                    "className": "",
                    "config": {
                        "bannerImage": {
                            "alt": "banner image",
                            "title": "",
                            "url": "/src/resources/images/other_program_photo_placeholder_2.jpg"
                        },
                        "theme": "theme-background-dark",
                        "id": "152",
                        "align": "right",
                        "height": "short"
                    },
                    "content": {
                        "paragraph": {
                            "text": "Screening provides a quick and easy way to check possible eligibility for Health Coverage, Help Paying for Food, and Emergency Cash Assistance. First, we need to gather some information about your household size."
                        },
                        "primaryButton": {
                            "id": "876",
                            "href": "#",
                            "text": "",
                            "target": "_self"
                        },
                        "headline": {
                            "text": "Review your answers and make any corrections before submitting."
                        },
                        "modal": {
                            "paragraph": "",
                            "closeLink": {
                                "altText": "",
                                "image_url": "",
                                "title": "",
                                "url": ""
                            },
                            "primaryButton": {
                                "id": "876",
                                "href": "#",
                                "text": "",
                                "target": ""
                            },
                            "id": "876",
                            "title": ""
                        },
                        "hatchText": {
                            "text": ""
                        }
                    }
                },
                "modal": [
                    {
                        "submitModal": {
                            "paragraph": "Select View Results to see the results of your screening.  Household members may be eligible for programs marked with a checkbox. Even if a program is not marked, someone in your household may still be eligible for those benefits.<br><br>You may apply for any combination of programs by selecting the program checkbox and clicking apply now.  Submitting an application is the only way to know which benefits household members may be eligible for.",
                            "closeLink": {
                                "altText": null,
                                "image_url": "/src/resources/images/modal_close.png",
                                "id": "6115",
                                "title": "",
                                "url": "#closelink"
                            },
                            "primaryButton": {
                                "id": "1703",
                                "href": "#",
                                "text": "VIEW RESULTS",
                                "target": "_self"
                            },
                            "id": "1701",
                            "title": "Screening Results"
                        }
                    },
                    {
                        "warningModal": {
                            "paragraph": "If you do, any information you entered will be lost. Click \"<strong>OK</strong>\" to continue or click \"<strong>CANCEL</strong>\" to stay on the current page.",
                            "secondaryButton": {
                                "id": "6111",
                                "href": "#",
                                "text": "CANCEL",
                                "target": "_self"
                            },
                            "closeLink": {
                                "altText": "close",
                                "image_url": "/src/resources/images/modal_close.png",
                                "id": "6112",
                                "title": "",
                                "url": "#closelink"
                            },
                            "primaryButton": {
                                "id": "1709",
                                "href": "#",
                                "text": "OK",
                                "target": "_self"
                            },
                            "id": "1707",
                            "title": "Are you sure you want to leave this page?"
                        }
                    }
                ]
            }
        }
    }
};

const data = require("./__mocks__/eligibilityQuestionsMockData.json");

describe('EligibilityQuestionsService Container Testing: ', () => {
	test('EligibilityQuestionsService data should not be null', async () => {
		//axios.post = jest.fn().mockResolvedValue(data);
		//eligibilityQuestionsPageData = await eligibilityQuestionsService(languageId,stateId);
		eligibilityQuestionsPageData = data;
		eligibilityQuestionsPageData = eligibilityQuestionsPageData.data;
		//expect(eligibilityQuestionsPageData.errno).toBeUndefined();
		//expect(eligibilityQuestionsPageData.statusCode).toBe(200);
		expect(eligibilityQuestionsPageData.config).not.toBeNull();
		expect(eligibilityQuestionsPageData.content).not.toBeNull();
	}, 60000);

	test('EligibilityQuestionsService should have questions section', () => {
		expect(
			eligibilityQuestionsPageData.content.eligibilityQuestions
		).toBeDefined();
		expect(
			eligibilityQuestionsPageData.content.eligibilityQuestions
		).not.toBeNull();

		render(
			<Provider store={store}>
				<Router>
					<EligibilityQuestions {...{}}>
						<Questions
							config={{ theme: 'theme-background-light' }}
							content={{
								headline: { text: '' }, pages: [],
								primaryButton: { text: '' },
								secondaryButton: { text: '' }
							}}
							modal={[]} onLastNextButtonClick={() => { }}
							onWarningModalButtonClick={() => { }}
						/>
					</EligibilityQuestions></Router>
			</Provider>
		);
	}, 60000);
	test('EligibilityQuestionsService should have config and content section',
		() => {
			expect(eligibilityQuestionsPageData.content
				.eligibilityQuestions.config).not.toBeNull();
			expect(eligibilityQuestionsPageData.content
				.eligibilityQuestions.config).toBeDefined();
			expect(eligibilityQuestionsPageData.content
				.eligibilityQuestions.content).not.toBeNull();
			expect(eligibilityQuestionsPageData.content
				.eligibilityQuestions.content).toBeDefined();
			render(<Provider store={store}><Router>
				<EligibilityQuestions
					{...eligibilityQuestionsPageData.content
						.eligibilityQuestions}>
					<Questions
						{...eligibilityQuestionsPageData.content
							.eligibilityQuestions} modal={[]}
						onLastNextButtonClick={() => { }}
						onWarningModalButtonClick={() => { }}
						questionsAnsJson={questionsAnsJson}
						questionsErrorJson={questionsErrorJson}
						setErrorData={() => { }} progress={0}
						curPageSize={0}
						curPagePosition={1} />
				</EligibilityQuestions></Router></Provider>);

		}, 60000);
	test('EligibiltyQuestionsService content part testing', () => {
		const eligibilityQuestions =
			eligibilityQuestionsPageData.content.eligibilityQuestions;
		expect(eligibilityQuestions.content.headline.text).not.toBeNull();
		expect(eligibilityQuestions.content.headline.text).toBeDefined();
		eligibilityQuestions.content.pages.map(function (page) {
			expect(page.id).not.toBeNull();
			expect(page.id).toBeDefined();
			expect(page.questions).not.toBeNull();
			expect(page.questions).toBeDefined();
			page.questions.map(function (question) {
				expect(question.id).toBeDefined();
				expect(question.id).not.toBeNull();
				expect(question.question).not.toBeNull();
				expect(question.question).toBeDefined();
				expect(question.answer.isRequired).not.toBeNull();
				expect(question.answer.isRequired).toBeDefined();
				question.answer.options.map(function (option) {
					expect(option.value).not.toBeNull();
					expect(option.value).toBeDefined();
					expect(option.title).toBeDefined();
					expect(option.title).not.toBeNull();
				});
				question.answer.subQuestions.map(function (subQuestion) {
					expect(subQuestion.answer.isRequired).not.toBeNull();
					expect(subQuestion.answer.isRequired).toBeDefined();
					subQuestion.answer.options.map(function (option) {
						expect(option.value).not.toBeNull();
						expect(option.value).toBeDefined();
						expect(option.title).not.toBeNull();
						expect(option.title).toBeDefined();
					});
				});
			});
		});
	}, 60000);

	/* it('Rendering without crashing', () => {
		const questionGen = mount(reduxForm(<Provider store={store}>
			<Router>
				
					<QuestionGenerator
						{...propsQuestionGen} />
			</Router>
		</Provider>));
		expect(questionGen.debug()).toMatchSnapshot();
	}, 60000); */
	
	it('Rendering without crashing', () => {
        const eligibilityQuestions =
            eligibilityQuestionsPageData.content.eligibilityQuestions;
            
            
		const question = mount(<Router><Provider store={store}>
			
            <Questions {...eligibilityQuestions}
									modal={eligibilityQuestionsPageData
										.content.modal}
									onLastNextButtonClick=
										{()=>{}}
									onWarningModalButtonClick=
										{()=>{}} />

					{/* <Questions
						{...props}
						modal={[]}
						onLastNextButtonClick={() => { }}
						onWarningModalButtonClick={() => { }}
						questionsAnsJson={questionsAnsJson}
						questionsErrorJson={questionsErrorJson}
						setErrorData={() => { }} progress={0}
						curPageSize={0}
						curPagePosition={1} /> */}
				 </Provider>
                        </Router>
					);
                    //expect(question.debug()).toMatchSnapshot();
                   console.log("question------", question); 


	}, 60000);

test('should create instance of questions component',() =>{
   
    const mockCallBack = jest.fn();
    const questionsInstance = new Questions(
        {...props,
            onSubmitModalButtonClick: () => { },
            onWarningModalButtonClick: () => { }
        }
    );
    //scrollToErrorField is called
		expect(questionsInstance.scrollToErrorField).toBeInstanceOf(Function);
		const scrollToErrorFieldMock = jest.fn(() => questionsInstance.scrollToErrorField());
		scrollToErrorFieldMock();
        expect(scrollToErrorFieldMock).toHaveBeenCalled();

		//handleClose is called
		expect(questionsInstance.handleClose).toBeInstanceOf(Function);
		const handleCloseMock = jest.fn(() => questionsInstance.handleClose());
		handleCloseMock();
		expect(handleCloseMock).toHaveBeenCalled();
		
		//handleShowSubmitModal is called
		expect(questionsInstance.handleShowSubmitModal).toBeInstanceOf(Function);
		const event = {
			preventDefault: () => {}
		};
		const handleShowSubmitModalMock = jest.fn(() => questionsInstance.handleShowSubmitModal(event));
		handleShowSubmitModalMock();
		expect(handleShowSubmitModalMock).toHaveBeenCalled();		

		//handleShowWarningModal is called
		expect(questionsInstance.handleShowWarningModal).toBeInstanceOf(Function);
		const nextLocation = {
			nextLocation: '/Home'
		};
		const handleShowWarningModalMock = jest.fn(() => questionsInstance.handleShowWarningModal(nextLocation));
		handleShowWarningModalMock();
		expect(handleShowWarningModalMock).toHaveBeenCalled();

		//onSubmitModalButtonClick is called
		expect(questionsInstance.onSubmitModalButtonClick).toBeInstanceOf(Function);
		const onSubmitModalButtonClickMock = jest.fn(() => questionsInstance.onSubmitModalButtonClick());
		onSubmitModalButtonClickMock();
		expect(onSubmitModalButtonClickMock).toHaveBeenCalled();

		//onWarningModalButtonClick
		expect(questionsInstance.onWarningModalButtonClick).toBeInstanceOf(Function);
		const onWarningModalButtonClickMock = jest.fn(() => questionsInstance.onWarningModalButtonClick());
		onWarningModalButtonClickMock();
		expect(onWarningModalButtonClickMock).toHaveBeenCalled();

		//handleBlockedNavigation is called
		expect(questionsInstance.handleBlockedNavigation).toBeInstanceOf(Function);
		const handleBlockedNavigationMock = jest.fn(() => questionsInstance.handleBlockedNavigation(nextLocation));
		handleBlockedNavigationMock();
		expect(handleBlockedNavigationMock).toHaveBeenCalled();

		//getFieldNames is called
		expect(questionsInstance.getFieldNames).toBeInstanceOf(Function);
		const getFieldNamesMock = jest.fn(() => questionsInstance.getFieldNames());
		getFieldNamesMock();
		expect(getFieldNamesMock).toHaveBeenCalled();
		
		//resetCurrentError is called
		expect(questionsInstance.resetCurrentError).toBeInstanceOf(Function);
		const args = {
			setErrorData: () => {}
		};
		const resetCurrentErrorMock = jest.fn(() => questionsInstance.resetCurrentError());
		resetCurrentErrorMock();
		expect(resetCurrentErrorMock).toHaveBeenCalled();
		


},60000);




});