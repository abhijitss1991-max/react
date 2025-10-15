/*
 * This component is used to render
 * protected routes.
 * Sub-routes for authenticated users are
 * set set here.
 */

import React, { Component } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
//adding react idle timer
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import IdleTimer from 'react-idle-timer';

import CONFIG from './config/index';
import CustomModal from './components/modal/customModal';
import PageNotFound from './containers/pageNotFound/pageNotFound';
import WelomeIntroduction
	from './containers/welcomeIntroduction/welcomeIntroduction';

import MeMyHousehold from './containers/meMyHousehold/meMyHousehold';
import Wizard from './containers/wizard';
import AppealWizard from './containers/wizard_appeal/appeal_index';
import AppSummary from './containers/appSummary/appSummary';
import UserDashboard from './containers/userDashboard/userDashboard';
import UpdatePassword from './containers/updatePassword/updatePassword';
import UpdateSecurityQuestions from './containers/updateSecurityQuestions/updateSecurityQuestions';
import SubmitApplication from './containers/submitApplication/submitApplication';
import WhatNext from './containers/whatNext/whatNext';
import VoterRegistration from './containers/voterRegistration/voterRegistration';
import DocumentUpload from './containers/documentUpload/documentUpload';
import LinkMyBenefits
	from './containers/linkMyBenefits/linkMyBenefits';
import LinkBenefitsSuccess
	from './containers/linkBenefitsSuccess/linkBenefitsSuccess';
import Storage from './utils/storage';
import {
	fetchAuthIdleTimeoutData
} from './actions/authIdleTimeout/authIdleTimeoutActions';
//adding personalInfoUpdate container
import PersonalInfoUpdate from './containers/personalInfoUpdate/personalInfoUpdate';
import DashboardMyAccount from './containers/dashboardMyAccount/dashboardMyAccount';
import viewAnnouncements from './containers/viewAnnouncements/viewAnnouncements';
import DashboardMyBenefitsHistory from './components/dashboardMyBenefitsComponent/dashboardMyBenefitsHistory';
import DashboardPremiumpaymentHistory from './components/dashboardMyBenefitsComponent/paymentHistory';
import DashboardMyBenefitsHealthCareContent from './components/dashboardMyBenefitsComponent/dashboardMyBenefitsHealthCareContent';
import DashboardMyBenefits from './components/dashboardMyBenefitsComponent/dashboardMyBenefits';
import ReportChanges from './containers/reportChanges/reportChanges';
import JSONSteps from './containers/wizard/jsonSteps';
import appealJSONSteps from './containers/wizard_appeal/appealJSONSteps';

import { pageTemplateInstance } from './containers/wizard/pageTemplate'
import { urlList } from "./containers/wizard/commonConstant";
import { appealUrlList } from "./containers/wizard_appeal/commonConstant";
import DashboardPaymentDetails from "./components/premiumPaymentDetails/dashboardPaymentDetails";
import PremiumPaymentConfirmation from "./components/premiumPaymentDetails/premiumPaymentConfirmation"
import SendDocumentContainer from "./containers/sendDocumentToState/sendDocumentToStateContainer";
import ErrorBoundary from './errorBoundary';
import https from 'https';
import axios from 'axios';
import { validateAuthSession } from "./commonAuthService";
import createSetTimeoutPolyFill from "./createSetTimeoutPolyFill";
import createSetIntervalPolyFill from "./createSetIntervalPolyFill";
import DashboardPlanProviderStepperContent from './containers/planandprovider/DashboardPlanProviderStepperContent';

class Auth extends Component {
	constructor(props) {
		super(props);
		Storage.setItem();
		this.state = {
			timeout: CONFIG.idleTimeout,
			showModal: false,
			userLoggedIn: false,
			isTimedOut: false
		};
		// binding idle timeout handlers
		this.idleTimer = null;
		this.timeoutID = null;
		this.onAction = this._onAction.bind(this);
		// this.onActive = this._onActive.bind(this);
		this.onIdle = this._onIdle.bind(this);
		this.handleClose = this.handleClose.bind(this);
		this.renderIdleTimeoutModal = this.renderIdleTimeoutModal.bind(this);
		const {setIntervalPolyFill, clearIntervalPolyFill} = createSetIntervalPolyFill();
		this.setIntervalPolyFill = setIntervalPolyFill;
		this.clearIntervalPolyFill = clearIntervalPolyFill;
	}


	timer = () => createSetTimeoutPolyFill(() => { // return the timeoutID
		this.props.history.push('/logout');
	}, CONFIG.idleDebounce);

	componentWillMount() {
		// cache the timeoutID
	}

	/*getCSRFToken = async () => {
		const response = await axios.get(`${CONFIG.api.baseUrl}getCSRFToken`);
		axios.defaults.headers.post['X-CSRF-Token'] = response.data.CSRFToken;
	};*/


	/* below code is added to get updated token every configurable(15min)*/
	refreshToken = () => {
		const agent = new https.Agent({
			rejectUnauthorized: false
		});
		const headers = {
			// token: CONFIG.fakeToken,
			contentType: 'application/json'
		};
		const endpoint = `${CONFIG.api.baseUrl}nodebackend/user/refreshToken`;
		return axios
			.post(endpoint,
				{
					userId: Storage.getItem("userId"),
					authToken: Storage.getItem("token")
				},
				{ httpsAgent: agent, headers }
			)
			.then(response => {
				if (response && response.data && response.data.statusCode == 200) {
					Storage.setItem("token", response.data.authToken)
					Storage.setItem("authTimer", new Date())
					Storage.setItem("isFirstTime", "false")
				}
				return response.data
			});
	}

	autoRefreshtoken = () => {
		this.refreshTimer = this.setIntervalPolyFill(async () => {
			this.refreshToken();
		}, CONFIG.refreshAuhTokenTimer);
	}

	clearAutoRefreshtoken = () => {
		this.clearIntervalPolyFill(this.refreshTimer);
	}

	componentDidMount() {
		
		this.autoRefreshtoken();
		//this.getCSRFToken();
		const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.fetchAuthIdleTimeoutData(defaultLangObj);
		} else {
			this.props.fetchAuthIdleTimeoutData();
		}
		//window.addEventListener('beforeunload', this.clearSessionData);

		window.onload = function () {
			if (typeof history.pushState === "function") {
				window.onpopstate = function () {
					let sIndex = Storage.getItem('stepIndex')
					let module = window.location.pathname.replace('/consumer/user/', '')
					pageTemplateInstance.goToModuleNew(module, sIndex)
				};
			}
		}

		//refresh token call restricted for every userDashboard page render except for the first render.
		// the isFirstTime is set in index.js file and set to false when refreshToken is generated.
		if(Storage.getItem('isFirstTime') === "true")
		{
			this.refreshToken();
		}
	}


	componentWillUnmount() {
		this.clearAutoRefreshtoken();
		//window.removeEventListener('beforeunload', this.clearSessionData);
	}

	//clearSessionData(e) {
	//sessionStorage.clear();
	//}
	//defining idle timieout handlers

	_onAction(e) {
		//		this.idleTimer.reset();
		if (!this.state.showModal) {
			clearTimeout(this.timeoutID);
		}
	}

	// _onActive(e) {
	// 	this.setState({ isTimedOut: false });
	// }


	_onIdle(e) {
		this.setState({
			showModal: true
		});
		this.timeoutID = this.timer();
	}

	handleClose() {
		this.setState({ showModal: false });
		this.idleTimer.reset();
		clearTimeout(this.timeoutID);
	}

	renderIdleTimeoutModal() {
		const { authIdleTimeoutData, loading, error } = this.props;
		if (authIdleTimeoutData && authIdleTimeoutData.data && authIdleTimeoutData.data.content) {
			return (
				<>
					<IdleTimer
						ref={ref => { this.idleTimer = ref; }}
						element={document}
						// onActive={this.onActive}
						onIdle={this.onIdle}
						onAction={this.onAction}
						debounce={250}
						timeout={this.state.timeout} />

					<CustomModal
						{...authIdleTimeoutData.data.content.modal.content.timeoutModal}
						show={this.state.showModal}
						onHide={this.handleClose}
						onModalButtonClick={this.handleClose}
						alignButtonsVertically={true}
						primaryButtonWidth={true}
						iconInBody={true}
						extraLarge={true}
					/>
				</>);
		} else return '';
	}

	/* below code is added to check auth token is update or old */
	validatingAuthTimer = () => {
		let timer = validateAuthSession();
		if (timer > CONFIG.authTimer) {
			this.props.history.push('/logout');
		}
	}
	// end of idletimeout handlers
	render() {
		this.validatingAuthTimer();
		// getting module name from url to check
		let moduleName = window.location.pathname.replace('/consumer/user/', '');
		if (JSONSteps.allSteps && JSONSteps.allSteps.length === 0) {
			// checking module name from application flow only to make service call
			if (urlList.includes(moduleName)) {
				JSONSteps.getSteps().then(res => {
					// reloading url if it take some on refresh sceanrio
					let module = window.location.pathname.replace('/consumer', '');
					this.props.history.push(module);
				})
			}
		}
		if (appealJSONSteps.allSteps && appealJSONSteps.allSteps.length === 0) {
			// checking module name from application flow only to make service call
			
			if (appealUrlList.includes(moduleName)) {
				appealJSONSteps.getSteps().then(res => {
					// reloading url if it take some on refresh sceanrio
					let module = window.location.pathname.replace('/consumer', '');
					this.props.history.push(module);
				})
			}
		}
		if (moduleName === 'payment-details') {
			let enablePremium = Storage.getItem("enablePremium");
			if (!enablePremium) {
				this.props.history.push('/user');
			}
		}

		return (
			<>
				{this.renderIdleTimeoutModal()}
				<Switch>
					<Route exact
						path="/user"
						render={() =>
							<Redirect to="/user/dashboard" />
						} />
					{/* <Route exact
                        path="/user/dashboard"
                        render={(props) =>
                            <ErrorBoundary {...props} >
                                <UserDashboard {...props} />
                            </ErrorBoundary>}
                        /> */}
					<Route exact
						path="/user/dashboard"
						render={(props) =>
							<ErrorBoundary {...props} >
								<UserDashboard {...props} />
							</ErrorBoundary>
						} />
						
					<Route exact
						path="/user/me-my-household"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/income"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/expense-deduction"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/education-training"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/health-insurance"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/resources"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/additional-information"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/application-summary"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/submit-application"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/what-next"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/voter-registration"
						render={(props) =>
							<ErrorBoundary {...props} >
								<Wizard {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/my-account"
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardMyAccount {...props} />
							</ErrorBoundary>
						}
					/>

					<Route exact
						path="/user/update-password"
						render={(props) =>
							<ErrorBoundary {...props} >
								<UpdatePassword {...props} />
							</ErrorBoundary>
						}
					/>

					<Route exact
						path="/user/welcome-introduction"
						render={(props) =>
							<ErrorBoundary {...props} >
								<WelomeIntroduction {...props} />
							</ErrorBoundary>
						}
					/>

					<Route exact
						path="/user/link-my-benefits"
						render={(props) =>
							<ErrorBoundary {...props} >
								<LinkMyBenefits {...props} />
							</ErrorBoundary>
						}
					/>

					<Route exact
						path="/user/file-grievance-appeal"
						render={(props) =>
							<ErrorBoundary {...props} >
								<AppealWizard {...props} />
							</ErrorBoundary>
						}
					/>

					<Route exact
						path="/user/link-my-benefits-success"
						render={(props) =>
							<ErrorBoundary {...props} >
								<LinkBenefitsSuccess {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/income-information"
						render={(props) =>
							<ErrorBoundary {...props} >
								<MeMyHousehold {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/application-summary"
						render={(props) =>
							<ErrorBoundary {...props} >
								<AppSummary {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/submit-application"
						render={(props) =>
							<ErrorBoundary {...props} >
								<SubmitApplication {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/whats-next"
						render={(props) =>
							<ErrorBoundary {...props} >
								<WhatNext {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/voter-registration"
						render={(props) =>
							<ErrorBoundary {...props} >
								<VoterRegistration {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/document-upload"
						render={(props) =>
							<ErrorBoundary {...props} >
								<DocumentUpload {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/update-personal-information"
						render={(props) =>
							<ErrorBoundary {...props} >
								<PersonalInfoUpdate {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/update-security-questions"
						render={(props) =>
							<ErrorBoundary {...props} >
								<UpdateSecurityQuestions {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/view-announcement"
						render={(props) =>
							<ErrorBoundary {...props} >
								<viewAnnouncements {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/benefitshistory"
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardMyBenefitsHistory {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/paymenthistory"
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardPremiumpaymentHistory {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/benefits"
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardMyBenefitsHealthCareContent {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/payment-details"
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardPaymentDetails {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/payment-confirmation"
						render={(props) =>
							<ErrorBoundary {...props} >
								<PremiumPaymentConfirmation {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/reportchanges"
						render={(props) =>
							<ErrorBoundary {...props} >
								<ReportChanges {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/my-benefits"
						key='my-benefits'
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardMyBenefits {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/dashboard-inbox"
						key='dashboard-inbox'
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardMyBenefits {...props} />
							</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/document-send"
						render={(props) =>
							<ErrorBoundary {...props} >
								<SendDocumentContainer {...props} />
						</ErrorBoundary>
						}
					/>
					<Route exact
						path="/user/plan-selection"
						render={(props) =>
							<ErrorBoundary {...props} >
								<DashboardPlanProviderStepperContent {...props} />
							</ErrorBoundary>
						}
					/>
					<Route component={PageNotFound} />
				</Switch>
			</>
		);
	}
}

const mapStateToProps = state => ({
	authIdleTimeoutData: state.authIdleTimeoutReducer
		.authIdleTimeoutData,
	loading: state.authIdleTimeoutReducer.loading,
	error: state.authIdleTimeoutReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchAuthIdleTimeoutData
	},
	dispatch
);


export default connect(mapStateToProps, mapDispatchToProps)(Auth);
