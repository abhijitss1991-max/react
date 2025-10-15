/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * Application entry point.
 * All top level the routes are declared here.
 */

import React from "react";
import { render } from "react-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { Route, BrowserRouter as Router, Switch, Redirect } from "react-router-dom";
import configureStore from "./store/configureStore";
import Wizard from "./containers/wizard";
// Global CSS imports should come before components
import "bootstrap/dist/css/bootstrap.min.css";
import "./resources/global.less";

import { validateEligibilityResultPayload } from "./utils/payloadValidators/eligibilityResultValidator";
import { validateEligibilitySummaryPayload } from "./utils/payloadValidators/summaryValidator";
import { isAuthenticated } from "./utils/authenticate";

import Home from "./containers/home/home";
import Help from "./components/help/help";
import PageNotFound from "./containers/pageNotFound/pageNotFound";
import EligibilityQuestions from "./containers/eligibilityQuestions/eligibilityQuestions";
import EligibilityResult from "./containers/eligibilityResult/eligibilityResult";
import Summary from "./containers/summary/summary";
import UploadDocuments from "./containers/uploadDocuments/uploadDocuments";
import Logout from "./containers/logout/logout";

// This component renders authenticated routes.
import Auth from "./auth";
import Login from "./containers/login/login";
import SignUp from "./containers/signUp/signUp";
import ForgotPassword from "./containers/forgotPassword/forgotPassword";
import UpdatePassword from "./containers/updatePassword/updatePassword";
import ForgotUserId from "./containers/forgotUserId/forgotUserId";
import RenewalProgram from "./containers/renewalProgram/renewalProgram";
import ErrorBoundary from "./errorBoundary";
import axios from 'axios';
import CONFIG from './config/index';
import Storage from './utils/storage';

// Get access to the redux store
const { store, persistor } = configureStore();

const getCSRFToken = async () => {
	const response = await axios.get(`${CONFIG.api.baseUrl}getCSRFToken`);
	axios.defaults.headers.post['X-CSRF-Token'] = response.data.CSRFToken;
	Storage.setItem('csrftoken', response.data.CSRFToken);
};

if(CONFIG.enableCSRF)
	getCSRFToken();

	if(!CONFIG.enableCSRF)
		Storage.setItem('csrftoken', "DUMMY-CSRF");

Storage.setItem("isFirstTime", "true");

// Render the application shell
// along with the top leve routes
// Binds and injects the application in index.html
render(
	<Provider store={store}>
		<PersistGate loading={null} persistor={persistor}>
			<Router basename="/consumer">
				<Switch>
					<Route exact path="/" render={() => <Redirect to="/home" />} />
					<Route
						exact
						path="/user/me-my-household"
						render={props => {
							if (isAuthenticated()) {
								return <Auth {...props} />;
							} else return <Redirect to="/home" />;
						}}
					/>
					<Route
						exact
						path="/home"
						render={props => {
							if (isAuthenticated()) {
								return <Redirect to="/user" />;
							} else {
								return (
									<ErrorBoundary {...props}>
										<Home {...props} />
									</ErrorBoundary>
								);
							}
						}}
					/>
					<Route exact path="/help" render={props => <Help {...props} />} />
					<Route exact path="/eligibility-questions" component={EligibilityQuestions} />
					<Route
						exact
						path="/summary"
						render={props => {
							// Checks whether a user has filled up the eligibility
							// questions and not skipped the previous step
							if (
								validateEligibilitySummaryPayload(
									store.getState().eligibilityQuestionsReducer
										.questionsAnsJson,
									store.getState()
										.eligibilityProgressStatusReducer
										.eligibilityProgressStatus
								)
							) {
								return <Summary {...props} />;
							} else {
								return <Redirect to="/eligibility-questions" />;
							}
						}}
					/>
					<Route
						exact
						path="/eligibility-result"
						render={props => {
							// Checks whether a user has filled up the eligibility
							// questions and not skipped the previous step
							if (
								validateEligibilityResultPayload(
									store.getState().eligibilityQuestionsReducer
										.questionsAnsJson,
									store.getState()
										.eligibilityProgressStatusReducer
										.eligibilityProgressStatus
								)
							) {
								return <EligibilityResult {...props} />;
							} else {
								return <Redirect to="/eligibility-questions" />;
							}
						}}
					/>
					<Route exact path="/upload-documents" component={UploadDocuments} />

					<Route exact path="/upload-documents" component={UploadDocuments} />
					<Route
						exact
						path="/login"
						render={props => {
							if (isAuthenticated()) {
								return <Redirect to="/user" />;
							} else {
								return (
									<ErrorBoundary {...props}>
										<Login {...props} />
									</ErrorBoundary>
								);
							}
						}}
					/>

					<Route
						exact
						path="/create-account"
						render={props => {
							if (isAuthenticated()) {
								return <Redirect to="/user" />;
							} else {
								return (
									<ErrorBoundary {...props}>
										<SignUp {...props} />
									</ErrorBoundary>
								);
							}
						}}
					/>
					<Route
						exact
						path="/forgot-password"
						render={props => {
							if (isAuthenticated()) {
								return <Redirect to="/user" />;
							} else {
								return (
									<ErrorBoundary {...props}>
										<ForgotPassword {...props} />
									</ErrorBoundary>
								);
							}
						}}
					/>
					<Route exact path="/user/update-password" component={UpdatePassword} />
					<Route
						exact
						path="/forgot-userid"
						render={props => {
							if (isAuthenticated()) {
								return <Redirect to="/user" />;
							} else {
								return <ForgotUserId {...props} />;
							}
						}}
					/>
					<Route
						path="/user"
						render={props => {
							if (isAuthenticated()) {
								return <Auth {...props} />;
							} else {
								return <Redirect to="/" />;
							}
						}}
					/>
					<Route exact path="/renewal-program" component={RenewalProgram} />
					<Route exact path="/logout" component={Logout} />
					<Route exact path="/help/aboutthissite" render={props => <Help {...props} />} />
					<Route component={PageNotFound} />
				</Switch>
			</Router>
		</PersistGate>
	</Provider>,
	document.querySelector("#app")
);

// import React from 'react';
// import ReactDOM from 'react-dom';
// import './app.scss';
// import App from './App';
// import * as serviceWorker from './serviceWorker';

// ReactDOM.render(<App />, document.getElementById('app'));

// // If you want your app to work offline and load faster, you can change
// // unregister() to register() below. Note this comes with some pitfalls.
// // Learn more about service workers: https://bit.ly/CRA-PWA
// serviceWorker.unregister();
