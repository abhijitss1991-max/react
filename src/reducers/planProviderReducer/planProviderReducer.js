import * as types from '../../actions/actionTypes';
import { initialState } from '../initialState';

export default function planProviderReducer(
	state, action
) {
	if (typeof state === 'undefined') {
		state = initialState.planProviderReducer;
	}
	switch (action.type) {
		case types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_BEGIN:
			 return {
				...state,
				loading: true,
				error: null
			};
			/* istanbul ignore next */
			break;
			
		case types.FETCH_PLAN_PROVIDER_DASHBOARD_JSON_SUCCESS:
			return {
				...state,
				loading: false,
				error: null,
				planProviderDashboardJsonData: action.payload
			};
			/* istanbul ignore next */
			break;
			
		case types.FETCH_HEALTHCARE_BENEFITS_DASHBOARD:
			 return {
				...state,
				loading: false,
				error: null,
				helthcareBenefitsData: action.payload
			};
			/* istanbul ignore next */ break;
		case types.STORE_ALL_SELECTED_BENEFITS_MEMBER:
			 return {
				...state,
				loading: false,
				error: null,
				benefitsForPlanAndProviderSelection: action.payload
			}
			/* istanbul ignore next */ break; 
		case types.RESET_ALL_SELECTED_BENEFITS_MEMBER:
		
		return {
			...state,
			benefitsForPlanAndProviderSelection: []
		}
		case types.STORE_CURRENT_TAB_IDS:
			 return {
				...state,
				loading: false,
				error: null,
				storeCurrentTabIds: action.payload
			}
			/* istanbul ignore next */ break; 
		case types.RESET_ALL_CURRENT_TAB_IDS:
		 return {
			...state,
			storeCurrentTabIds: []
		}
			/* istanbul ignore next */break;

			case types.SET_PLAN_PROVIDER_DASHBOARD_BANNER_TEXT_DATA:
			// Set banner text when switching menu and sub menu.
			return {
				...state,
				planProviderDashboardJsonData: {
					...state.planProviderDashboardJsonData,
						content: {
							...state.planProviderDashboardJsonData.content,
							banner: {
								...state.planProviderDashboardJsonData.content.banner,
								content: {
									...state.planProviderDashboardJsonData.content.banner.content,
									headline: {
										...state.planProviderDashboardJsonData.content.banner.content.paragraph,
										text: action.payload.headline
									},
									paragraph: {
										...state.planProviderDashboardJsonData.content.banner.content.paragraph,
										text: action.payload.text
									}
								}
							}
						}
					}
				};
			
		default:
			 return  state;
	}

}