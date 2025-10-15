import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';
import getUserReducerKeys from '../userKeys';
import Storage from '../../utils/storage';
export default function sendDocToStateReducer(state, action) {
	if (typeof state === 'undefined') {
		state = initialState.sendDocToStateReducer;
  }
  switch (action.type) {
    case types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN:
			return {
				...state,
				loading: true,
				error: null
			};
    case types.FETCH_SEND_DOCUMENT_PAGE_DATA_SUCCESS:
		return {
      ...state,
      loading: false,
      error: null,
      sendDocPageJsonData: action.payload
    };
    case types.FETCH_DOC_PERSON_LIST_DATA_SUCCESS:
		return {
			...state,
			loading: false,
			personData: action.payload
		};
		case types.SEARCH_DOCUMENT_DATA_SUCCESS:
		return {
			...state,
			loading: false,
			doumentData: action.payload
		};
		case types.RESET_SEND_DOC_TO_STATE_DATA:
		return {
			...state,
			loading: false,
			doumentData: []
		};
		case types.SET_SEND_DOC_DATA_VALUE_BEGIN:
		return {
			...state,
			loading:true
		}
		case types.SET_SEND_DOC_DATA_VALUE:
		/* istanbul ignore next */
		return {
			...state,
			loading: false,
			doumentData: action.payload.value
		};
		case types.RESET_SEND_DOC_TO_STATE_DATA:
		/* istanbul ignore next */
		return {
			...state,
			loading: false,
			doumentData: []
		};
		case types.RESET_SEND_DOC_TO_STATE_UPLOAD_DATA:
		/* istanbul ignore next */
		return {
			...state,
			loading: false,
			uploadedDocData: []
		};
		case types.SET_SEND_SUBMIT_DATA_VALUE:
		/* istanbul ignore next */
		return {
			...state,
			uploadedDocData : action.payload.value
		};
		case types.SET_SENDDOC_DASHBOARD_BANNER_TEXT_DATA:
		// Set banner text when switching menu and sub menu.
		return {
			...state,
			sendDocPageJsonData: {
				...state.sendDocPageJsonData,
					content: {
						...state.sendDocPageJsonData.content,
						banner: {
							...state.sendDocPageJsonData.content.banner,
							content: {
								...state.sendDocPageJsonData.content.banner.content,
								headline: {
									...state.sendDocPageJsonData.content.banner.content.paragraph,
									text: action.payload.headline
								},
								paragraph: {
									...state.sendDocPageJsonData.content.banner.content.paragraph,
									text: action.payload.text
								}
							}
						}
					}
				}
			};
		
	/* istanbul ignore next */
			// [action.payload.field]: action.payload.value
    default:
			return state;    
  }
}