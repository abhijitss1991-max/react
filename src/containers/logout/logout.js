import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';

import { logout } from '../../utils/authenticate';
import Loader from '../../components/loader/loader';
import Storage from '../../utils/storage';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import JSONSteps from '../wizard/jsonSteps';
import appealJSONSteps from "../wizard_appeal/appealJSONSteps";

import {
	setUserApplicationTrackingId,
	resetApplicationListData,
	clearNotificationLogout
} from '../../actions/userDashboard/userDashboardActions';

//import WfeApp from '../../components/wfe/'

import { resetEligibilityPrograms } from '../../actions/eligibilityResult/eligibilityResultActions';
import { bindActionCreators } from 'redux';
import {initialState} from '../../reducers/initialState'
import { resetDocumentUploadData } from '../../actions/documentUpload/documentUploadActions';

class Logout extends Component {
	constructor(props) {
		super(props);
		this.state = {
			hasLoggedOut: false,
			error: null
		};
	}
	componentDidMount() {
		logout()
			.then(() => {
				//Clean if there is any Doc to upload data
				try { window.appInsights.trackEvent('User successfully logged out', { 'userid': Storage.getItem('userId') }); }
				catch { 
					// console.log('trackevent not working'); 
				}
				this.props.resetDocumentUploadData();
				JSONSteps.reset();
				appealJSONSteps.reset();
				Storage.removeItem('token');
				Storage.removeItem('firstName');
				Storage.removeItem('lastName');
				Storage.removeItem('userId');
				Storage.removeItem('consumerAccountId');
				Storage.removeItem('voterRegistrationDate');
				Storage.removeItem('voterRegistrationInd');
				Storage.removeItem('trackingId');
				Storage.removeItem('newWizard');
				Storage.removeItem('authTimer');
				Storage.removeItem('retrievalType');
				Storage.removeItem('stepIndex');
				Storage.removeItem('appealWizard');
				Storage.removeItem('appealStepIndex');
				Storage.removeItem('appealSteps');

				this.props.setUserApplicationTrackingId('');
				this.props.resetEligibilityPrograms();
				this.props.resetApplicationListData(); 
				//Below part to clear notification data on logout
				this.props.clearNotificationLogout();
				initialState.notificationInitialData = {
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
				this.setState({
					hasLoggedOut: true
				}, this.props.location.state && this.props.location.state.fromChangePasswordScreen ? () => {
					this.props.history.push('/login');
				} : () => {
					this.props.history.push('/home');
				}
				);
			})
			.catch(e => {
				this.setState({error : e});
			  })
	}

	render() {
		if(this.state.error)
		  throw this.state.error;
		return (
			<React.Fragment>
				{/* <WfeApp clearWorkFlow={true} /> */}
				{!this.state.hasLoggedOut ?
					<Loader /> : <Redirect to="/" />
				}
			</React.Fragment>
		);
	}
}

Logout.propTypes = {
	setUserApplicationTrackingId: PropTypes.func,
	resetEligibilityPrograms: PropTypes.func,
	resetApplicationListData: PropTypes.func,
	clearNotificationLogout: PropTypes.func,
	location: PropTypes.any,
	history: PropTypes.any
};

const mapDispatchToProps = dispatch =>
	bindActionCreators(
		{
			resetDocumentUploadData,
			setUserApplicationTrackingId,
			resetEligibilityPrograms,
			clearNotificationLogout,
			resetApplicationListData,
		},
		dispatch
	);

export default connect(null, mapDispatchToProps)(Logout);
