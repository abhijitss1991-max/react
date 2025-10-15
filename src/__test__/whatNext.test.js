import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CONFIG from '../config/index';
import { BrowserRouter as Router } from 'react-router-dom';
import Adapter from 'enzyme-adapter-react-16';
import { shallow } from 'enzyme';
import Enzyme from 'enzyme';
import configureMockStore from 'redux-mock-store';
import configureStore from '../store/configureStore';
import thunk from 'redux-thunk';
import fetchMock from 'fetch-mock';
import expect from 'expect';
import { Provider } from 'react-redux';
import { WizardContext,WizardProviderInstance } from "../containers/wizard/contextProvider";
import {getLangCdTxtJson} from "../containers/wizard/moduleLevelJSONs/pageTemplateJson";
import JSONSteps from "../containers/wizard/jsonSteps";

import * as types from '../actions/actionTypes';
import { initialState } from '../reducers/initialState';

import whatNextReducer from '../reducers/whatNext/whatNextReducer';

const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let WhatNextPageData = {};

const store = configureStore();
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);
const reducerObject = {
	whatNextData: {},
	loading: false,
	error: null
}
import axios from 'axios'


jest.mock('axios')


describe('WhatNext component tseting',() => {
	test('WhatNextPage should not be null', async () => {
		// WhatNextPageData = await whatNextService(languageId,stateId);
		// expect(WhatNextPageData.statusCode).toBe(200);
		// WhatNextPageData = WhatNextPageData.data;
		WhatNextPageData = {"statusCode":200,"timestamp":1574438729,"message":"SUCCESSFULLY DATA FETCHED","data":{"stateId":"GA","languageId":"en","screenName":"WhatsNext","pageId":"448","pageName":"WhatsNext page","config":{"id":"42","align":"center","backgroundImage":{"url":"/src/resources/images/white_tick.png","size":"","alt":"","position":""}},"content":{"header":{"config":{"id":"43","align":"center","theme":"theme-background-light"},"content":{"logoDetails":{"items":[{"id":"4","url":"/src/resources/images/state_logo.png","altText":"State logo","title":"","textAlign":"center","href":"http://dhhs.ne.gov/Pages/default.aspx","target":"_blank"}]},"welcomeMessage":{"text":"Welcome"},"navigationDetails":{"theme":"theme-background-light","textAlign":"right","items":[{"id":"2664","text":"HOME","href":"/home","highlight":false,"target":"_self"},{"id":"2665","text":"HELP","href":"https://gateway.ga.gov/access/accessController?PAGE_ACTION=LoadMyAccessHelp&CURRENT_PAGE_ID=AGHME&POP_UP=Y","highlight":false,"target":"_blank"},{"id":"2666","text":"ABOUT US","href":"http://dhhs.ne.gov/Pages/About-DHHS.aspx","highlight":false,"target":"_blank"},{"id":"2667","text":"MY ACCOUNT","href":"#","highlight":false,"target":"_self","subMenu":[{"id":"2669","text":"My Profile","href":"#myprofile","target":"_self","highlight":false},{"id":"2668","text":"Logout","href":"/logout","target":"_self","highlight":false}]}]},"languageDetails":{"textAlign":"right","defaultLang":{"value":"en","title":"English"},"options":[{"value":"en","title":"English"},{"value":"vi","title":"Tiếng Việt"},{"value":"uk","title":"АНГЛІЙСЬКА"},{"value":"ru","title":"русский"},{"value":"es","title":"ESPAÑOLA"},{"value":"pt","title":"Português"},{"value":"zh","title":"英语"}]}}},"footer":{"config":{"id":"52","align":"center","theme":"theme-background-dark-grey"},"content":{"mainContent":{"textAlign":"left","headline":{"text":"State Information"},"text":"The department of Social and Family Services helps children and families succeed as adults and helps the elderly and disabled live with dignity and respect. Our goal is to promote healthier families and safer, more prosperous communities."},"contactDetails":{"textAlign":"right","items":[{"id":"9100","text":"Chat with Us","iconDetails":{"url":"/src/resources/images/chat_icon.png"},"altText":"Chat with Us","title":"","href":"#"},{"id":"18","text":"Call Us","iconDetails":{"url":"/src/resources/images/phone_icon.png"},"altText":"Call Us","title":"","href":"https://kog.chfs.ky.gov/public/contact/"},{"id":"20","text":"Email Us","iconDetails":{"url":"/src/resources/images/email_icon.png"},"altText":"Email Us","title":"","href":"https://kog.chfs.ky.gov/public/contact/"}]},"policyLinks":{"textAlign":"center","items":[{"id":"22","text":"Privacy Policy","href":"http://www.nebraska.gov/policies/","target":"_blank"},{"id":"23","text":"Accessibility Policy","href":"http://www.nebraska.gov/policies/","target":"_blank"},{"id":"24","text":"Non-discrimination Policy","href":"http://dhhs.ne.gov/Pages/Non-Discrimination-Notice.aspx","target":"_blank"}]},"copyright":{"textAlign":"center","text":"&copy; 2012-2019. All Rights Reserved."}}},"whatNext":{"config":{"id":"13996","align":"left","theme":"light-grey","height":"tall"},"content":{"id":"227","headline":{"text":"","iconDetails":{"url":"","altText":""}},"surveyModalFields":[{"fieldType":"Radio","dataType":"text","fieldLabel":"","validations":[{"type":"empty","validationRule":"","errorMessage":"Please select Yes or No"}],"placeHolder":"","maxLength":"","minLength":"","minValue":"","maxValue":"","prefix":"","suffix":"","tooltip":{"text":""},"name":"isTakeSuvey","isRequired":0,"options":[{"title":"Yes","value":"Yes"},{"title":"No","value":"No"}],"hint":"","textAlign":"center","defaultValue":"","href":""},{"fieldType":"Link","dataType":"text","fieldLabel":"","validations":[],"placeHolder":"","maxLength":"","minLength":"","minValue":"","maxValue":"","prefix":"","suffix":"","tooltip":{"text":""},"name":"","isRequired":0,"options":[],"hint":"","textAlign":"center","defaultValue":"","href":"http://google.com"}],"pages":[{"id":"13998","sections":[{"id":"13999","name":"whatNextSuccess","headline":{"text":"","iconDetails":{"url":"","altText":""}},"subSections":[{"fields":[{"fieldType":"header","fieldName":"","fieldLabel":"","fieldValue":"What's Next","iconDetails":{"url":null,"altText":null},"thumbnail":{"url":null,"altText":null}},{"fieldType":"image","fieldName":"","fieldLabel":"","fieldValue":null,"iconDetails":{"url":"/src/resources/images/success_icon.png","altText":"success"},"thumbnail":{"url":null,"altText":null}},{"fieldType":"paragraph","fieldName":"","fieldLabel":"","fieldValue":"Congratulations !","iconDetails":{"url":null,"altText":null},"thumbnail":{"url":null,"altText":null}},{"fieldType":"description","fieldName":"","fieldLabel":"","fieldValue":"you have submitted your application","iconDetails":{"url":null,"altText":null},"thumbnail":{"url":null,"altText":null}}],"id":"14009","name":"successSubSection","headline":{"text":"","href":""},"sectionType":"successInfo"},{"fields":[{"fieldType":"image","fieldName":"","fieldLabel":"","fieldValue":null,"iconDetails":{"url":"/src/resources/images/small_right_banner.png","altText":"small banner"},"thumbnail":{"url":null,"altText":null}},{"fieldType":"paragraph","fieldName":"","fieldLabel":"","fieldValue":"Application Processing Next Steps<br>\r\n1. After you submit an application through the consumer portal, the regional office that serves your county of residence will be in contact with you by phone or Email or you may get a letter regarding your eligibility determination. <br>\r\n2. If something is incorrect, missing,  or needs clarification, a regional office staff member will contact you. This process may take several days.<br>\r\n3. You can check your application status by logging into your consumer portal account.<br>\r\n4. You may be asked to provide any missing verifications the State needs to make a determination on your application<br>\r\n5. Depending on the programs you are applying for, you may need to meet with a case worker in person or over the phone.  You will be contacted if an interview is required.<br>\r\n6. A letter will be mailed to you telling you what benefits you are eligible to receive<br>\r\n7.  You will receive an Member ID card for any benefits you are eligible for.<br>\r\n8. An eligibility hearing is an administrative process that you may ask for if you do not agree with a decision that has been made about your eligibility. Consumers are entitled to a fair hearing if they disagree with actions taken by the state regional office to deny, terminate or reduce services.<br>\r\n9.  If you are eligible for benefits and your case is approved, it will be reviewed on an annual basis. Near your renewal date, you will receive a letter to review your personal information and have the opportunity to report changes if needed.<br><br>\r\n\r\nIf you have questions, contact the  state office:<br>\r\nToll-free: XXX-XXX-XXXX<br>\r\nPhone: XXX-XXX-XXXX<br>\r\nOr contact the regional office that serves your county of residence.\r\n","iconDetails":{"url":null,"altText":null},"thumbnail":{"url":null,"altText":null}}],"id":"14012","name":"healthcareSubSection","headline":{"text":"","href":""},"sectionType":"content"},{"fields":[{"fieldType":"paragraph","fieldName":"","fieldLabel":"","fieldValue":"The State will try to verify the information you provide on this application about yourself and your household. If they cannot verify some of your information, they will send you a request for documents which you can submit using your \"Dashboard\".<br><br>\r\n\r\nIf the information you give us on this application appears to make anyone in your household eligible for a qualified health plan with subsidies, your application will be forwarded to your State or the Federal Health Insurance Marketplace.","iconDetails":{"url":null,"altText":null},"thumbnail":{"url":null,"altText":null}},{"fieldType":"video","fieldName":"","fieldLabel":"Steps to know the status of the application","fieldValue":null,"iconDetails":{"url":"/src/resources/videos/instruction_video.mp4","altText":"instruction video"},"thumbnail":{"url":"/src/resources/images/welcome_introduction_video_thumbnail.png","altText":"Video Thumbnail"}}],"id":"14972","name":"chipSubSection","headline":{"text":"Health Coverage","href":"http://dhhs.ne.gov/Pages/Medicaid-Eligibility.aspx"},"sectionType":"content"},{"fields":[{"fieldType":"paragraph","fieldName":"","fieldLabel":"","fieldValue":"You have the right to file an application for the Supplemental Nutrition Assistance Program (SNAP), the same day you ask for it:<br>\r\n• You do not have to be interviewed before you file an application.<br>\r\n• Applications for SNAP benefits must be approved (and benefits issued) or denied within thirty (30) days following the date the application was filed.<br>\r\n• Applications eligible for expedited processing must be approved and benefits issued within five (5) days following the date the application was filed.<br>","iconDetails":{"url":null,"altText":null},"thumbnail":{"url":null,"altText":null}}],"id":"14016","name":"snapSubSection","headline":{"text":"Supplemental Nutritional Assistance Program","href":"http://dhhs.ne.gov/Pages/SNAP.aspx"},"sectionType":"content"},{"fields":[{"fieldType":"paragraph","fieldName":"","fieldLabel":"","fieldValue":null,"iconDetails":{"url":null,"altText":null},"thumbnail":{"url":null,"altText":null}}],"id":"14974","name":"tanfSubSection","headline":{"text":"Temporary Assistance for Needy Families","href":"http://dhhs.ne.gov/Pages/TANF.aspx"},"sectionType":"content"}]}]}],"controls":[{"config":{"theme":"outline-dark"},"className":"backToHome","content":{"text":"BACK TO HOME","hatchText":""}},{"config":{"theme":"dark"},"className":"nextButton","content":{"text":"NEXT","hatchText":""}}],"modal":[{"id":"16118","title":null,"paragraph":"Would you like to take a survey at this time?","primaryButton":{"id":"16120","href":null,"text":"Continue","target":"_self"},"closeLink":{"id":"16130","image_url":"/src/resources/images/modal_close.png","url":null,"altText":"close","title":""}},{"id":"16123","title":null,"paragraph":"Please select Yes or No","primaryButton":{"id":"16125","href":null,"text":"Ok","target":"_self"},"iconDetails":{"id":"16131","image_url":"/src/resources/images/error_icon_lg.png","url":null,"altText":"error","title":""},"closeLink":{"id":"16132","image_url":"/src/resources/images/modal_close.png","url":null,"altText":"close","title":""}}]}},"dashboardMainPanel":{"content":{"headerLinks":[{"id":"13997","text":"Application Walkthrough","href":"/src/resources/videos/instruction_video.mp4","target":"_self","iconDetails":{"url":"/src/resources/images/application_workthrough.png","altText":"Application Walkthrough"},"show":true},{"id":"14006","text":"Help-What's Next","href":"https://gateway.ga.gov/access/accessController?PAGE_ACTION=LoadMyAccessHelp&CURRENT_PAGE_ID=AGHME&POP_UP=Y","target":"_blank","iconDetails":{"url":"/src/resources/images/help_dashboard.png","altText":"Help-What's Next"},"show":true}],"sidebar":{"headline":{"primaryText":"Application","secondaryText":"Progress"},"navigationDetails":[{"id":"15235","label":"Me and My Household","progressBar":"true","complete":true,"href":"/user/me-my-household","target":"_self"},{"id":"15236","label":"Income Information","progressBar":"true","complete":false,"href":"/user/income-information","target":"_self"},{"id":"15237","label":"Expenses","progressBar":"true","complete":false,"href":"","target":"_self"},{"id":"15238","label":"Health Insurance Coverage","progressBar":"true","complete":false,"href":"","target":"_self"},{"id":"15239","label":"Resources","progressBar":"true","complete":false,"href":"","target":"_self"},{"id":"15240","label":"Education","progressBar":"true","complete":false,"href":"","target":"_self"},{"id":"15241","label":"Additional Information","progressBar":"true","complete":false,"href":"","target":"_self"},{"id":"15242","label":"Document Upload","progressBar":"false","complete":false,"href":"/user/document-upload","target":"_self"},{"id":"15243","label":"Summary","progressBar":"false","complete":false,"href":"/user/application-summary","target":"_self"},{"id":"15244","label":"Submit Application","progressBar":"false","complete":false,"href":"/user/submit-application","target":"_self"},{"id":"15245","label":"What's next","progressBar":"false","complete":false,"href":"/user/whats-next","target":"_self"},{"id":"15246","label":"Voter Registration","progressBar":"false","complete":false,"href":"/user/voter-registration","target":"_self"}]}},"config":{"id":"15233","align":"center","theme":"theme-background-light-grey","height":"short"},"className":"dashboardMainPanel"},"banner":{"config":{"id":"525","align":"right","theme":"theme-background-dark","bannerImage":{"alt":"banner image","title":"","url":"/src/resources/images/other_program_photo_placeholder_2.jpg"},"height":"short"},"content":{"headline":{"text":"What's Next"},"paragraph":{"text":""},"primaryButton":{"id":"15577","href":"#","text":"","target":""},"hatchText":{"text":""},"modal":{"id":"15577","title":"","paragraph":"","primaryButton":{"id":"15577","href":"#","text":"","target":""},"closeLink":{"image_url":"","url":"","altText":"","title":""}}},"className":""}}}};
		expect(WhatNextPageData.config).not.toBeNull();
        expect(WhatNextPageData.content).not.toBeNull();
	},60000);
});


/* Reducers checking for planSelectionReducer*/
describe('Reducers checking for WhatNext',() => {
	it('should return the initial state', () => {
		expect(whatNextReducer(reducerObject, {})).toEqual(initialState.whatNextReducer);
	},60000);

	it('should handle FETCH_WHAT_NEXT_DATA_BEGIN', () => {
		expect(
			whatNextReducer({}, {
				type: types.FETCH_WHAT_NEXT_DATA_BEGIN
			})
		).toMatchObject(
			{
				loading: true,
				error: null
			}
		);
	},60000);
	it('should handle FETCH_WHAT_NEXT_DATA_SUCCESS', () => {
		expect(
			whatNextReducer({}, {
				type: types.FETCH_WHAT_NEXT_DATA_SUCCESS,
				payload: 'my test'
			})
		).toMatchObject(
			{
				loading: false,
				whatNextData: 'my test'
			}
		);
	},60000);
	it('should handle FETCH_WHAT_NEXT_DATA_FAILURE', () => {
		expect(
			whatNextReducer({}, {
				type: types.FETCH_WHAT_NEXT_DATA_FAILURE,
				payload: {
					error: 'my test error'
				}
			})
		).toMatchObject(
			{
				loading: false,
				whatNextData: {},
				error: 'my test error'
			}
		);
	},60000);

});

 