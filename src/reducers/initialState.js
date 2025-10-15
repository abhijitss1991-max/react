/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * It defines the initial state
 * of the application.
 * All the initial states for every
 * reducer should be defined in this file.
 */

import { ELIGIBILITY_RESULT_STATUS } from '../resources/data/eligibilityResultDataSet';

export const initialState = {
	homeReducer: {
		homePageData: [],
		loading: false,
		error: null
	},
	helpReducer:{
		helpPageData: [],
		loading: false,
		error: null
    },
	eligibilityQuestionsReducer: {
		pageData: {},
		questionsAnsJson: {},
		questionsErrorJson: {},
		loading: false,
		error: null,
		progress: 0,
		curQuestionSize: 0,
		curPagePosition: 1,
		isInitAnswer: 0
	},
	eligibilityResultPageReducer: {
		eligibilityResultPageData: {},
		loading: false,
		error: null
	},
	eligibilityResultReducer: {
		eligibilityResultData: {
			eligibilityResultData: {
				eligible: false,
				programs: [
					{
						programId: 'P01',
						programName: ' Health Coverage',
						checked: false
					},
					{
						programId: 'P02',
						programName: 'TANF',
						checked: false
					},
					{
						programId: 'P03',
						programName: 'SNAP',
						checked: false
					},
					{
						programId: 'P04',
						programName: 'Energy Assistance',
						checked: false
					}
				]
			}
		},
		error: null
	},
	eligibilityProgressStatusReducer: {
		eligibilityProgressStatus: ELIGIBILITY_RESULT_STATUS.uninitiated
	},
	loaderReducer: {
		text: ''
	},
	loginReducer: {
		loginData: {},
		validData: {},
		invalidData: null,
		loading: false,
		error: null
	},
	signUpReducer: {
		signUpData: {},
		signUpDataJson: {},
		invalidData: null,
		loading: false,
		error: null
	},
	linkMyBenefitsReducer:{
		linkMyBenefitsData: {},
		linkMyBenefitsDataJson: {},
		invalidData: null,
		loading: false,
		error: null
	},
	linkBenefitsSuccessReducer:{
		linkBenefitsSuccessData: {},
		linkBenefitsSuccessJson: {},
		invalidData: null,
		loading: false,
		error: null
	},
	welcomeIntroductionReducer: {
		welcomeIntroductionData: {},
		loading: false,
		error: null
	},
	appSummaryReducer: {
		summaryData: {},
		summaryAPIData: {},
		summaryAPIErrData: {},
		summaryActionData: null,
		loading: false,
		error: null
	},
	userDashboardReducer: {
		userDashboardData: {},
		loading: false,
		error: null,
		applicationList: []
	},
	reportChangesReducer: {
		userReportChangesData:{},
		loading: false,
		error: null
	},
	notificationsInboxReducer: {
		notificationsInboxData:{},
		loading: false,
		error: null
	},
	meMyHouseholdReducer: {
		meMyHouseholdData: {},
		meMyHouseholdSavedData: {},
		expediteSnapApplicationData: {},
		loading: false,
		error: null,
		applicationList: []
	},
	addressSuggestionsReducer: {
		addressSuggestionsData: {},
		loading: false,
		error: null,
		applicationList: [],
		applicationTrackingId: null
	},
	submitApplicationReducer: {
		submitAppData: {},
		submitAppDataJson: {},
		saveAsDraftDataJson: {},
		invalidData: null,
		loading: false,
		error: null
	},
	forgotPasswordReducer: {
		forgotPasswordData: {},
		validatedUserIdData: {},
		validatedSecurityQuestionsData: {},
		resetUserPasswordData: {},
		loading: false,
		error: null
	},
	updatePasswordReducer: {
		updatePasswordData: {},
		updateUserPasswordData: {},
		loading: false,
		error: null
	},
	forgotUserIdReducer: {
		forgotUserIdData: {},
		validatedUserInfoData: {},
		validatedUserIdSecurityQuestionsData: {},
		loading: false,
		error: null
	},
	whatNextReducer: {
		whatNextData: {},
		loading: false,
		error: null
	},
	voterRegistrationReducer: {
		voterRegistrationData: {},
		loading: false,
		error: null
	},
	dashboardMyAccountReducer: {
		myAccountData: {},
		myAccountAPIData: {},
		myAccountAPIErrData: {},
		loading: false,
		error: null
	},
	documentUploadReducer: {
		uploadDocumentScanData: {},
		documentUploadPageData: {},
		personData: {},
		filesData: {},
		uploadedDocData: {},
		uploadSubmitData: {},
		loading: {},
		error: {},
		apiError: {},
		apiErrorMsg: {},
		showUploadModal: {},
		showSubmitModal: {},
		showSaveUploadError: {},
		fileNames: {}
	},
	personListReducer: {
		persons: {}
	},
	//adding auth idle timeout reducer to initial state
	authIdleTimeoutReducer: {
		authIdleTimeoutData: null
	},
	personalInfoUpdateReducer: {
		personalInfoUpdateData: {},
		savePersonalInfoUpdateData: {},
		invalidData: null,
		loading: false,
		error: null
	},
	updateSecurityQuestionsReducer: {
		updateSecurityQuestionsPageData: {},
		updateSecurityQuestionsData: {},
		personalInfoUpdateDataJson: {},
		invalidData: {},
		loading: false,
		error: null
	},
	viewAnnouncementReducer: {
		ViewAnnouncementsData: {},
		loading: false,
		error: null
	},
	renewalIntroductionReducer: {
		renewalIntroductionData: {},
		loading: false,
		error: null
	},
	benefitsReducer: {		
		loading: false,
		error: null,
		benefitsHealthcarePageData: [],
		benefitsHealthCareList: [],
		paymrntHistoryPageData:[],
		benefitsHistoryPageData:[],
		benefitsHistoryPageData:[],
		benefitsPaymentDetailsData:[]
	},
	planProviderReducer: {
		planProviderDashboardJsonData: {},
		benefitsForPlanAndProviderSelection: [],
		helthcareBenefitsData : {},
		loading: false,
		error: null
	},
	planSelectionReducer: {
		planSelectionData: {},
		storeBenefits: {},
		storePlan: {},
		storeComparePlan: {},
		planDetailsData: {},
		storeSliderStatus: {},
		loading: false,
		error: null
	},
	selectProviderReducer:{
		selectProviderServiceData: {},
		providerSearchData:{},
		loading: false,
		error: null
	},
	inboxNotificationListReducer: {
		notificationListPageData: {},
		loading: false,
		error: null,
		fetchNotificationGridData: [],
		notificationAttachment: null
	},
	notificationInitialData: {
		pageNumber : [],
		filterPageNum : [],
		formErrorss : {},
		formDataSet : [],
		isFormSubmited : false,
		localMsgId : null,
		localRcvDate : null,
		localFilterGrid : [],
		notificationListContent : [],
		notificationListConfig : []
	},
	premiumPaymentReducer: {
		benefitsPaymentDetailsData: {},
		submitPaymentData:{},
		loading: false,
		error: null,
	},
	planProviderReviewReducer: {
		planProviderReviewJsonData: {},
		submitPlanProviderData: {}
	},
	planAndProviderSearchReducer: {
		storeSelectedBenifitId: 0,
		selectPlanAndProviderData: {}
	},
	sendDocToStateReducer : {
		sendDocPageJsonData: {},
		personData: {},
		doumentData: [],
		uploadedDocData: [],
		loading: false,
		error: null,
	},
	surveyListReducer: {
		surveyPageData: {},
		loading: false,
		error: null,
	},
};
