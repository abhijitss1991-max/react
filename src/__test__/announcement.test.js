
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import { homeService } from '../actions/home/homeService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let homePageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import Announcement from '../components/announcement/announcement';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

const data = {"stateId":"GA","languageId":"en","screenName":"Home","pageId":"33","pageName":"Home page","config":{"id":"42","align":"center","backgroundImage":{"url":"\/src\/resources\/images\/white_tick.png","size":"","alt":"","position":""}},"content":{"header":{"config":{"id":"43","align":"center","theme":"theme-background-light"},"content":{"logoDetails":{"items":[{"id":"4","url":"\/src\/resources\/images\/state_logo.png","altText":"State logo","title":"","textAlign":"center","href":"http:\/\/dhhs.ne.gov\/Pages\/default.aspx","target":"_blank"}]},"welcomeMessage":{"text":""},"navigationDetails":{"theme":"theme-background-light","textAlign":"right","items":[{"id":"327","text":"LOGIN","href":"\/login","highlight":false,"target":"_self"},{"id":"328","text":"CREATE AN ACCOUNT","href":"\/create-account","highlight":false,"target":"_self"},{"id":"329","text":"HELP","href":"https:\/\/gateway.ga.gov\/access\/accessController?PAGE_ACTION=LoadMyAccessHelp&CURRENT_PAGE_ID=AGHME&POP_UP=Y","highlight":false,"target":"_blank"},{"id":"330","text":"ABOUT US","href":"http:\/\/dhhs.ne.gov\/Pages\/About-DHHS.aspx","highlight":false,"target":"_blank"}]},"languageDetails":{"textAlign":"right","defaultLang":{"value":"en","title":"English"},"options":[{"value":"en","title":"English"},{"value":"vi","title":"Ti\u1ebfng Vi\u1ec7t"},{"value":"uk","title":"\u0410\u041d\u0413\u041b\u0406\u0419\u0421\u042c\u041a\u0410"},{"value":"ru","title":"\u0440\u0443\u0441\u0441\u043a\u0438\u0439"},{"value":"es","title":"ESPA\u00d1OLA"},{"value":"pt","title":"Portugu\u00eas"},{"value":"zh","title":"\u82f1\u8bed"}]}}},"footer":{"config":{"id":"52","align":"center","theme":"theme-background-dark-grey"},"content":{"mainContent":{"textAlign":"left","headline":{"text":"State Information"},"text":"The department of Social and Family Services helps children and families succeed as adults and helps the elderly and disabled live with dignity and respect. Our goal is to promote healthier families and safer, more prosperous communities."},"contactDetails":{"textAlign":"right","items":[{"id":"9100","text":"Chat with Us","iconDetails":{"url":"\/src\/resources\/images\/chat_icon.png"},"altText":"Chat with Us","title":"","href":"https:\/\/kog.chfs.ky.gov\/public\/contact\/"},{"id":"18","text":"Call Us","iconDetails":{"url":"\/src\/resources\/images\/phone_icon.png"},"altText":"Call Us","title":"","href":"https:\/\/kog.chfs.ky.gov\/public\/contact\/"},{"id":"20","text":"Email Us","iconDetails":{"url":"\/src\/resources\/images\/email_icon.png"},"altText":"Email Us","title":"","href":"https:\/\/kog.chfs.ky.gov\/public\/contact\/"}]},"policyLinks":{"textAlign":"center","items":[{"id":"22","text":"Privacy Policy","href":"http:\/\/www.nebraska.gov\/policies\/","target":"_blank"},{"id":"23","text":"Accessibility Policy","href":"http:\/\/www.nebraska.gov\/policies\/","target":"_blank"},{"id":"24","text":"Non-discrimination Policy","href":"http:\/\/dhhs.ne.gov\/Pages\/Non-Discrimination-Notice.aspx","target":"_blank"}]},"copyright":{"textAlign":"center","text":"&copy; 2012-2019. All Rights Reserved."}}},"programPanel":{"config":{"id":"53","align":"center","theme":"theme-background-light-grey"},"content":{"headline":{"textAlign":"center","text":"Apply for one or more programs"},"programs":{"textAlign":"center","items":[{"id":"28","iconDetails":{"url":"\/src\/resources\/images\/icon-Health-Coverage.png","altText":"Health Coverage","title":""},"theme":"theme-background-light","text":"HEALTH COVERAGE","programContent":"Federal and State programs that help pay for health care costs","tooltipLink":{"text":"Learn More","target":"_blank","href":"http:\/\/dhhs.ne.gov\/Pages\/Medicaid-Eligibility.aspx","title":""},"tooltipContent":"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."},{"id":"29","iconDetails":{"url":"\/src\/resources\/images\/icon-Help-Paying-for-Food.png","altText":"Help Paying for Food","title":""},"theme":"theme-background-light","text":"HELP PAYING FOR FOOD","programContent":"Supplemental Nutrition Assistance Program","tooltipLink":{"text":"Learn More","target":"_blank","href":"http:\/\/dhhs.ne.gov\/Pages\/SNAP.aspx","title":""},"tooltipContent":"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."},{"id":"30","iconDetails":{"url":"\/src\/resources\/images\/icon-Emergency-Cash-Assistance.png","altText":"Emergency Cash Assistance","title":""},"theme":"theme-background-light","text":"EMERGENCY CASH ASSISTANCE","programContent":"Temporary Assistance for Needy Families","tooltipLink":{"text":"Learn More","target":"_blank","href":"http:\/\/dhhs.ne.gov\/Pages\/TANF.aspx","title":""},"tooltipContent":"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."}]},"applyButton":{"textAlign":"center","buttonText":"APPLY NOW"}}},"banner":{"config":{"id":"58","align":"right","theme":"theme-background-light","bannerImage":{"alt":"banner image","title":"","url":"\/src\/resources\/images\/home_banner_image.png"},"height":"tall"},"content":{"headline":{"text":"Let's see if we can help"},"paragraph":{"text":"Programs are available to help eligible households with <a href=\"http:\/\/dhhs.ne.gov\/Pages\/Medicaid-Eligibility.aspx\" class=\"inPageAnchor\" target=\"_blank\">Health  Care Costs<\/a>, <a href=\"http:\/\/dhhs.ne.gov\/Pages\/SNAP.aspx\" class=\"inPageAnchor\" target=\"_blank\">Help Paying for Food<\/a>, and <a href=\"http:\/\/dhhs.ne.gov\/Pages\/TANF.aspx\" class=\"inPageAnchor\" target=\"_blank\">Emergency cash assistance<\/a>"},"primaryButton":{"id":"47","href":"#","text":"AM I ELIGIBLE?","target":"_self"},"hatchText":{"text":""},"modal":{"id":"47","title":"Let's Get Started","paragraph":"This is a preliminary eligibility screening for assistance.  You are encouraged to apply for programs especially if you think someone in your household might be eligible to receive benefits.  Submitting an application is the only way to know if household members are eligible to receive benefits.","primaryButton":{"id":"47","href":"#","text":"I UNDERSTAND","target":"_self"},"closeLink":{"image_url":"\/src\/resources\/images\/modal_close.png","url":"#closelink","altText":"close","title":""}}},"className":""},"createAccount":{"config":{"id":"57","align":"center","theme":"theme-background-dark"},"content":{"createLink":{"textAlign":"right","text":"CREATE AN ACCOUNT"},"benefits":{"textAlign":"left","headline":{"text":"With an account you can't"},"items":[{"id":"59","text":"Apply for benefits","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"Apply for benefits"},"title":""},{"id":"62","text":"Check application status","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"Check application status"},"title":""},{"id":"65","text":"Renew your benefits","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"Renew your benefits"},"title":""},{"id":"60","text":"Report changes to your case","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"Report changes to your case"},"title":""},{"id":"63","text":"View notices","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"View notices"},"title":""},{"id":"66","text":"Upload documents","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"Upload documents"},"title":""},{"id":"61","text":"Link to benefits you already have","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"Link to benefits you already have"},"title":""},{"id":"64","text":"Check premium information","iconDetails":{"url":"\/src\/resources\/images\/white_tick.png","altText":"Check premium information"},"title":""}]}}},"announcement":{"config":{"id":"54","align":"center","theme":"theme-background-dark","height":"short"},"content":{"announcements":[{"text":"EBT scam alert! If you\u2019ve received a text or phone call asking for your personal information, contact your county right away.","iconDetails":{"url":"","altText":"EBT scam alert! If you\u2019ve received a text or phone call asking for your personal information, contact your county right away.","title":"","className":"icon"}},{"text":"You can apply for food assistance with just your name, address, and an e-signature.","iconDetails":{"url":"","altText":"You can apply for food assistance with just your name, address, and an e-signature.","title":"","className":"icon"}}]}},"programCarousel":{"config":{"id":"56","align":"center","theme":"theme-background-grey","height":"short"},"content":{"headline":{"text":"Learn about other programs"},"programs":[{"text":"<a href=\"https:\/\/www.healthcare.gov\/\" target=\"_blank\" >Federal Health Insurance Marketplace <\/a>","iconDetails":{"url":"\/src\/resources\/images\/other_program_photo_placeholder_1.jpg","alt":"Federal Health Insurance Marketplace ","title":"","className":"programCarousel-image"},"theme":"theme-background-light"},{"text":"<a href=\" http:\/\/dhhs.ne.gov\/Pages\/child-support.aspx\" target=\"_blank\" >Child Care Assistance<\/a>","iconDetails":{"url":"\/src\/resources\/images\/other_program_photo_placeholder_2.jpg","alt":"Child Care Assistance","title":"","className":"programCarousel-image"},"theme":"theme-background-light"},{"text":"<a href=\" http:\/\/dhhs.ne.gov\/Pages\/Medicaid-Home-and-Community-Based-Services.aspx\" target=\"_blank\" >Adult Day Care Assistance<\/a>","iconDetails":{"url":"\/src\/resources\/images\/other_program_photo_placeholder_3.jpg","alt":"Adult Day Care Assistance","title":"","className":"programCarousel-image"},"theme":"theme-background-light"},{"text":"<a href=\" http:\/\/dhhs.ne.gov\/Pages\/EHS-EMS-Education.aspx\" target=\"_blank\" >Educational Assistance<\/a>","iconDetails":{"url":"\/src\/resources\/images\/other_program_photo_placeholder_4.jpg","alt":"Educational Assistance","title":"","className":"programCarousel-image"},"theme":"theme-background-light"},{"text":"<a href=\" http:\/\/dhhs.ne.gov\/Pages\/Employment-Support.aspx\" target=\"_blank\" >Employment Services<\/a>","iconDetails":{"url":"\/src\/resources\/images\/other_program_photo_placeholder_5.jpg","alt":"Employment Services","title":"","className":"programCarousel-image"},"theme":"theme-background-light"},{"text":"<a href=\" http:\/\/dhhs.ne.gov\/Pages\/About-Legal-Services.aspx\" target=\"_blank\" >Legal Help<\/a>","iconDetails":{"url":"\/src\/resources\/images\/other_program_photo_placeholder_6.jpg","alt":"Legal Help","title":"","className":"programCarousel-image"},"theme":"theme-background-light"}]}}}}

describe('HomePage Header Section Testing: ', () => {
	test('HomePage data should not be null', async () => {
		//homePageData = await homeService(languageId, stateId);
		//console.log(homePageData)
		homePageData = data;
		expect(homePageData.errno).toBeUndefined();
		expect(homePageData.config).not.toBeNull();
		expect(homePageData.content).not.toBeNull();
	}, 60000);
});

describe('HomePage announcement section testing: ', () => {
	test('announcement section should not be null: ', () => {
		expect(homePageData.content.announcement).toBeDefined();
		expect(homePageData.content.announcement).not.toBeNull();
		render(<Announcement />);
		render(
			<Announcement
				config={{ align: 'center' }}
				content={{ announcements: [] }}
			/>
		);
	}, 60000);

	test('announcement section should have config and content part ', () => {
		expect(homePageData.content.announcement.config).not.toBeNull();
		expect(homePageData.content.announcement.config).toBeDefined();
		expect(homePageData.content.announcement.content).not.toBeNull();
		expect(homePageData.content.announcement.content).toBeDefined();

		render(<Announcement {...homePageData.content.announcement} />);
	}, 60000);
});

describe('announcement config and content section testing', () => {
	test('announcement config align theme height should not be null', () => {
		expect(homePageData.content.announcement.config.align).not.toBeNull();
		expect(homePageData.content.announcement.config.align).toBeDefined();
		expect(homePageData.content.announcement.config.theme).not.toBeNull();
		expect(homePageData.content.announcement.config.theme).toBeDefined();
		expect(homePageData.content.announcement.config.height).not.toBeNull();
		expect(homePageData.content.announcement.config.height).toBeDefined();
	}, 60000);
	test('announcement content text and classname should not be null', () => {

		homePageData.content.announcement.content.announcements.map(
			function (announcement) {
				expect(announcement.text).not.toBeNull();
				expect(announcement.text).toBeDefined();
				expect(announcement.iconDetails.className).not.toBeNull();
				expect(announcement.iconDetails.className).toBeDefined();
			});

	}, 60000);
	it('Rendering without crashing', () => {
		const announcement = mount(<Announcement
			config={homePageData.content.announcement.config}
			content={homePageData.content.announcement.content} />);
		expect(announcement.debug()).toMatchSnapshot();
	}, 60000);
});
