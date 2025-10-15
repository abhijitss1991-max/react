import CONFIG from "../../config/index";
import { readSurveyJSONService } from "./surveyService";
import * as types from "../actionTypes";
import Storage from "../../utils/storage";

const languageId = Storage.getItem("defaultLangCode") || CONFIG.defaultLang;
const stateId = Storage.getItem("defaultState") || CONFIG.defaultState;

export const readSurveyJSONData = (dispatch, langId) => {
	dispatch({ type: types.FETCH_SURVEY_DATA_BEGIN, payload: null });

	readSurveyJSONService(langId ? langId : languageId, "GA")
		.then(res => {
			res.statusCode === 200 &&
				dispatch({ type: types.FETCH_SURVEY_DATA_SUCCESS, payload: res.data });
			//return res.data;
		})
		.catch(e => {
			/* istanbul ignore next */
			dispatch({ type: types.FETCH_SURVEY_DATA_FAILURE, payload: null });
		});
};
