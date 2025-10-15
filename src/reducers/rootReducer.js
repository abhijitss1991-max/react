/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * It combines all the reducers used by
 * the application
 */

import { combineReducers } from 'redux';
import homeReducer from './home/homeReducer';
import helpReducer from  './help/helpReducer';
import eligibilityQuestionsReducer
	from './eligibilityQuestions/eligibilityQuestionsReducer';
import eligibilityResultPageReducer
	from './eligibilityResultReducer/eligibilityResultPageReducer';
import eligibilityResultReducer
	from './eligibilityResultReducer/eligibilityResultReducer';
import eligibilityProgressStatusReducer
	from './eligibilityProgress/eligibilityProgressReducer';
import loaderReducer from './loader/loaderReducer';
import loginReducer from './login/loginReducer';
import signUpReducer from './signUp/signUpReducer';
import linkMyBenefitsReducer from './linkMyBenefits/linkMyBenefitsReducer';
import linkBenefitsSuccessReducer from './linkBenefitsSuccess/linkBenefitsSuccessReducer';
import welcomeIntroductionReducer
	from './welcomeIntroduction/welcomeIntroductionReducer';
import meMyHouseholdReducer
	from './meMyHousehold/meMyHouseholdReducer';
import addressSuggestionsReducer
	from './meMyHousehold/addressSuggestionsReducer';
import appSummaryReducer
	from './appSummary/appSummaryReducer';
import userDashboardReducer from './userDashboard/userDashboardReducer';
import reportChangesReducer from './reportChanges/reportChangesReducer';
import submitApplicationReducer from './submitApplication/submitApplicationReducer';
import whatNextReducer from './whatNext/whatNextReducer';
import voterRegistrationReducer from './voterRegistration/voterRegistrationReducer';
import forgotPasswordReducer
	from './forgotPassword/forgotPasswordReducer';
import updatePasswordReducer
	from './updatePassword/updatePasswordReducer';
import forgotUserIdReducer
	from './forgotUserId/forgotUserIdReducer';

import documentUploadReducer from './documentUpload/documentUploadReducer';
import updateSecurityQuestionsReducer from './updateSecurityQuestions/updateSecurityQuestionsReducer';
//adding import for auth idle timeout
import authIdleTimeoutReducer from './authIdleTimeout/authIdleTimeoutReducer';
import personalInfoUpdateReducer from './personalInfoUpdate/personalInfoUpdateReducer';
import myAccountReducer from './dashboardMyAccount/dashboardMyAccountReducer';

import viewAnnouncementReducer
	from './viewAnnouncement/viewAnnouncementReducer';

import personListReducer from './personList/personListReducer';
import renewalIntroductionReducer
	from './renewalProgram/renewalProgramReducer';
import benefitsReducer from './benefitsDashboard/benefitsDashboardReducer'
import planProviderReducer from './planProviderReducer/planProviderReducer';
import planSelectionReducer from './plansSelectionReducer/plansSelectionReducer'
import selectProviderReducer from './selectProvider/selectProviderReducer';
import planProviderReviewReducer from './planProviderReview/planProviderReviewReducer';
import inboxNotificationListReducer from './dashboardNotificationList/dashboardNotificationListReducer';
import surveyListReducer from './survey/surveyReducer'
import premiumPaymentReducer from './premiumPaymentDetailsReducer/premiumPaymentDetailsReducer'
import notificationsInboxReducer from './notificationsInbox/notificationsInboxReducer';
import selectPlanAndProviderSearchReducer from './planAndProviderSearch/planAndProviderSearchReducer';
import sendDocToStateReducer from './sendDocToState/sendDocToStateReducer';

export default combineReducers({
	homeReducer,
	helpReducer,
	eligibilityQuestionsReducer,
	eligibilityResultPageReducer,
	eligibilityResultReducer,
	eligibilityProgressStatusReducer,
	loaderReducer,
	loginReducer,
	signUpReducer,
	linkMyBenefitsReducer,
	linkBenefitsSuccessReducer,
	welcomeIntroductionReducer,
	appSummaryReducer,
	userDashboardReducer,
	reportChangesReducer,
	submitApplicationReducer,
	forgotPasswordReducer,
	updatePasswordReducer,
	forgotUserIdReducer,
	meMyHouseholdReducer,
	addressSuggestionsReducer,
	whatNextReducer,
	voterRegistrationReducer,
	documentUploadReducer,
	personListReducer,
	//securityQuestionUpdateReducer,
	updateSecurityQuestionsReducer,
	//adding auth idle timeout modal reducer
	authIdleTimeoutReducer,
	personalInfoUpdateReducer,
	myAccountReducer,
	viewAnnouncementReducer,
	renewalIntroductionReducer,
	benefitsReducer,
	planProviderReducer,
	planProviderReviewReducer,
	selectProviderReducer,
	planSelectionReducer,
	inboxNotificationListReducer,
	surveyListReducer,
	premiumPaymentReducer,
	notificationsInboxReducer,
	selectPlanAndProviderSearchReducer,
	sendDocToStateReducer
});
