/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import CustomModal from '../components/modal/customModal';
import {
	eligibilityQuestionsService
} from '../actions/eligibilityQuestions/eligibilityQuestionsService';
import CONFIG from '../config/index';
const languageId = CONFIG.defaultLang;
const stateId = CONFIG.defaultState;
let eligibilityQuestionsPageData = {};
import Adapter from 'enzyme-adapter-react-16';
import { mount } from 'enzyme';
import Enzyme from 'enzyme';
import axios from "axios";
jest.mock("axios");

const data = require("./__mocks__/eligibilityQuestionsMockDataAxios.json");
Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});

describe('EligibilityQuestionsService Container Testing: ', () => {
	test('EligibilityQuestionsService data should not be null', async () => {
		axios.post = jest.fn().mockResolvedValue(data);
		eligibilityQuestionsPageData =
			await eligibilityQuestionsService(languageId, stateId);
		expect(eligibilityQuestionsPageData.statusCode).toBe(200);
		eligibilityQuestionsPageData = eligibilityQuestionsPageData.data;
		expect(eligibilityQuestionsPageData.errno).toBeUndefined();
		expect(eligibilityQuestionsPageData.config).not.toBeNull();
		expect(eligibilityQuestionsPageData.content).not.toBeNull();
	}, 60000);

	test('EligibilityQuestionsService should have customModal section', () => {
		expect(eligibilityQuestionsPageData.content.modal).not.toBeNull();
		expect(eligibilityQuestionsPageData.content.modal).toBeDefined();

		eligibilityQuestionsPageData.content.modal.map(function (modalItems) {
			if (modalItems.submitModal) {
				const submitModal = modalItems.submitModal;
				expect(submitModal.id).not.toBeNull();
				expect(submitModal.id).toBeDefined();
				expect(submitModal.title).not.toBeNull();
				expect(submitModal.title).toBeDefined();
				expect(submitModal.paragraph).not.toBeNull();
				expect(submitModal.paragraph).toBeDefined();

				expect(submitModal.primaryButton.href).not.toBeNull();
				expect(submitModal.primaryButton.text).not.toBeNull();
				expect(submitModal.primaryButton.text).toBeDefined();
				expect(submitModal.primaryButton.target).not.toBeNull();
				const closeLink =
					submitModal.closeLink || submitModal.closelink;
				expect(closeLink.image_url).not.toBeNull();
				expect(closeLink.image_url).toBeDefined();
				expect(closeLink.url).not.toBeNull();
				expect(closeLink.title).not.toBeNull();

				render(<CustomModal
					id={submitModal.id}
					title={submitModal.title}
					paragraph={submitModal.paragraph}
					primaryButton={submitModal.primaryButton}
					closeLink={submitModal.closeLink}
					onHide={() => { }}
					onModalButtonClick={() => { }}
					show={true} />);
			}
			else if (modalItems.warningModal) {
				const warningModal = modalItems.warningModal;

				expect(warningModal.id).not.toBeNull();
				expect(warningModal.id).toBeDefined();
				expect(warningModal.title).not.toBeNull();
				expect(warningModal.title).toBeDefined();
				expect(warningModal.paragraph).not.toBeNull();
				expect(warningModal.paragraph).toBeDefined();

				expect(warningModal.primaryButton.href).not.toBeNull();
				expect(warningModal.primaryButton.text).not.toBeNull();
				expect(warningModal.primaryButton.text).toBeDefined();
				expect(warningModal.primaryButton.target).not.toBeNull();

				expect(warningModal.secondaryButton.href).not.toBeNull();
				expect(warningModal.secondaryButton.text).not.toBeNull();
				expect(warningModal.secondaryButton.text).toBeDefined();
				expect(warningModal.secondaryButton.target).not.toBeNull();

				const closeLink =
					warningModal.closeLink || warningModal.closelink;
				expect(closeLink.image_url).not.toBeNull();
				expect(closeLink.image_url).toBeDefined();
				expect(closeLink.url).not.toBeNull();
				expect(closeLink.altText).not.toBeNull();
				expect(closeLink.title).not.toBeNull();
				render(<CustomModal
					id={warningModal.id}
					title={warningModal.title}
					paragraph={warningModal.paragraph}
					primaryButton={warningModal.primaryButton}
					secondaryButton={warningModal.secondaryButton}
					closeLink={warningModal.closeLink} onHide={() => { }}
					onModalButtonClick={() => { }}
					show={true} />);
			}
		});
	}, 60000);

	it('Rendering without crashing', () => {
		const customModal = mount(<CustomModal
			{...eligibilityQuestionsPageData.content.modal}
			onHide={() => { }}
			onModalButtonClick={() => { }}
			show={true} />);
		expect(customModal.debug()).toMatchSnapshot();
		//console.log("customModal----", customModal);
	}, 60000);

	it('Rendering without crashing', () => {
		const customModalObject = new CustomModal({
			...eligibilityQuestionsPageData.content.modal,
			onHide:() => { },
			onModalButtonClick:() => { },
			onChange:e =>{},
			show:true });
		//expect(customModal.debug()).toMatchSnapshot();
		console.log("customModalObject----", customModalObject);

		expect(customModalObject.handleOnChange).toBeInstanceOf(Function);

		const handleOnChangeMock = jest.fn(() => customModalObject.handleOnChange({}));

		handleOnChangeMock();
		expect(handleOnChangeMock).toHaveBeenCalled();
	}, 60000);
});
