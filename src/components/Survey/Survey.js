import React, { Component, useEffect, useState } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { useSelector, useDispatch } from "react-redux";
import { Modal } from "react-bootstrap";
import htmlToReact from "html-to-react";
import Loader from "../../components/loader/loader";
import { readSurveyJSONData, postSurveyAction } from "../../actions/survey/surveyAction";
import { postSurvey } from "../../actions/survey/surveyService";
import ErrorMessage from "../../components/errorMessage/errorMessage";
import Storage from "../../utils/storage";
import SurveyPrompt from "./surveyPrompt";
import SurveyRadioRating from "./surveyRadioRating";
import SurveyStarRating from "./surveyStarRating";
import "./Survey.less";
import CustomModal from "../modal/customModal";

const Survey = props => {

	const dispatch = useDispatch();
	const [showSurveyModal, setShowSurveyModal] = useState(props && props.showSurveyModal);
	const [showPromptModal, setShowPromptModal] = useState(props.showPromptModal || false);
	const [showSurveyRadioRating, setShowSurveyRadioRating] = useState(props.showRadioRating || false);
	const [showSurveyStarRating, setShowSurveyStarRating] = useState(props.showStarRating || false);
	const [isSurveySubmitted, setIsSurveySubmitted] = useState(props.showStarRating || false);
	const [isSurveyPosted, setIsSurveyPosted] = useState(false);

	const surveyReducerData = useSelector(state => state.surveyListReducer);

	const scrollToTop = () => {
		document.getElementsByClassName("menu-container")[0].scrollIntoView();
	};

	const { error, loading, surveyPageData } = surveyReducerData;

	const starRatingSurveyModalData =
		surveyPageData && surveyPageData.content && surveyPageData.content.surveyStarRatingModal;
	const radioRatingSurveyModalData =
		surveyPageData && surveyPageData.content && surveyPageData.content.surveyRadioRatingModal;
	const thankyouModalData =
		surveyPageData && surveyPageData.content && surveyPageData.content.thankyoumodal;
	const promptModalData =
		surveyPageData && surveyPageData.content && surveyPageData.content.promptModal;

	useEffect(() => {
		const getStoreData = async () => {
			await readSurveyJSONData(
				dispatch,
				Storage.getItem("defaultLangCode") !== undefined && Storage.getItem("defaultLangCode")
			);
		};
		getStoreData();
	}, []);
	
	/* istanbul ignore next */
	const setSurveyPromptHandle = response => {
		setShowSurveyModal(false);
		setShowPromptModal(false)
		if (response === 'yes') {
			setShowSurveyRadioRating(true);
			setShowSurveyModal(true);
		} else {
			setShowSurveyModal(false);
			setShowSurveyStarRating(false);
			setShowSurveyRadioRating(false);
			setIsSurveySubmitted(false);
			props.onSurveyClose(false);
		}
	};
	
	/* istanbul ignore next */
	const setSurveyRadioRatingHandle = async response => {
		const { screenName, radioValue } = response;
		const res = await postSurvey(screenName, radioValue);
		if (res && res.statusCode === 200) {
			setShowSurveyStarRating(false);
			setShowSurveyRadioRating(false);
			setShowSurveyModal(false);
			setIsSurveySubmitted(true);
			//props.onSurveyClose(true);
		} else {
			setShowSurveyModal(false);
			setShowSurveyStarRating(false);
			setShowSurveyRadioRating(false);
			setIsSurveySubmitted(false);
			props.onSurveyClose(false);
		}
	};
	/* istanbul ignore next */
	const setSurveyStarRatingHandle = async (response) => {

		const { screenName, survey } = response;
		const surveyQuestion = [];
		surveyQuestion.push(survey);
		const res = await postSurvey(screenName, surveyQuestion);

		if (res && res.statusCode === 200) {
			setShowSurveyStarRating(false);
			setShowSurveyRadioRating(false);
			setShowSurveyModal(false);
			setIsSurveySubmitted(true);
			setIsSurveyPosted(true);
			//props.onSurveyClose(true);
		} else {
			setShowSurveyModal(false);
			setShowSurveyStarRating(false);
			setShowSurveyRadioRating(false);
			setIsSurveySubmitted(false);
			props.onSurveyClose(false);
		}
	};
	/* istanbul ignore next */
	const handleClose = () => {
		setShowSurveyModal(false);
		setShowSurveyStarRating(false);
		setShowSurveyRadioRating(false);
		setIsSurveySubmitted(false);
		props.onSurveyClose(false);
	};
	/* istanbul ignore next */
	const handleCloseThankyouModal = () => {
		setShowSurveyModal(false);
		setShowSurveyStarRating(false);
		setShowSurveyRadioRating(false);
		setIsSurveySubmitted(false);
		props.onSurveyClose(true, isSurveyPosted);
	}



	return (
		<>
			{showSurveyModal ? (
				<Modal
					show={showSurveyModal}
					className={showPromptModal ? "prompt-modal" : "survey-modal radio-survey-modal"}
					onHide={handleClose}
					backdrop="static"
					keyboard={true}
					centered
				>
					{!showPromptModal ? <Modal.Header closeButton>
						<div className="text-heading">Survey</div>
					</Modal.Header> : <Modal.Header closeButton>
						</Modal.Header>}
					<Modal.Body>
						{showPromptModal && surveyPageData &&
							surveyPageData.content &&
							surveyPageData.content.surveyRadioRatingModal ? (
								<SurveyPrompt
									screenName={props.screenName}
									modalData={promptModalData}
									setSurveyPrompt={setSurveyPromptHandle}
								/>
							) : (
								""
							)}
						{showSurveyRadioRating &&
							surveyPageData &&
							surveyPageData.content &&
							surveyPageData.content.surveyRadioRatingModal ? (
								<SurveyRadioRating
									screenName={props.screenName}
									modalData={radioRatingSurveyModalData}
									setSurveyRadioRating={setSurveyRadioRatingHandle}
								/>
							) : (
								""
							)}
						{showSurveyStarRating &&
							surveyPageData &&
							surveyPageData.content &&
							surveyPageData.content.surveyStarRatingModal ? (
								<SurveyStarRating
									screenName={props.screenName}
									modalData={starRatingSurveyModalData}
									setSurveyStarRating={setSurveyStarRatingHandle}
								/>
							) : (
								""
							)}
					</Modal.Body>
				</Modal>
			) : null}

			{!showSurveyModal && isSurveySubmitted ? (
				<CustomModal
					{...thankyouModalData}
					size="lg"
					show={isSurveySubmitted}
					onHide={handleCloseThankyouModal}
					onModalButtonClick={handleCloseThankyouModal}
					contentClassName = "thankyou-modal"
				/>
			) : null}
		</>
	);
};

export default Survey;
