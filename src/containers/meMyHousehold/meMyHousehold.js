/* Copyright (C) Conduent Inc. - All Rights Reserved
* Unauthorized copying of this file, via any medium is strictly prohibited
* Proprietary and confidential
* Written by Inadev Corporation, September 2019.
*/

/**
 * This container holds the components for me and my household begin application
 * form.
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import { bindActionCreators } from 'redux';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import DashboardMainPanel
	from '../../components/dashboardMainPanel/dashboardMainPanel';

import CONFIG from '../../config/index';

import {
	fetchMeMyHouseholdData, saveApplicationAsDraft, setBannerContent, submitExpediteSnapApplication
} from '../../actions/meMyHousehold/meMyHouseholdActions';

import {
	fetchAddressSuggestionsData
} from '../../actions/meMyHousehold/addressSuggestionsActions';
import {
	setUserApplicationTrackingId
} from '../../actions/userDashboard/userDashboardActions';
import {
	retrieveSavedApplicationData
} from '../../actions/appSummary/appSummaryActions';

import { save, submit, getTimeStamp } from '../../actions/meMyHousehold/meMyHouseholdService'
import { addressSuggestionsService } from '../../actions/meMyHousehold/addressSuggestionsService'

import { appSummaryAPIService } from '../../actions/appSummary/appSummaryService';
import { Map } from 'immutable';

import './scss/index.scss';

import Storage from '../../utils/storage';
//import WfeApp from '../../components/wfe'
// const json = require('../../resources/json/example.workflow.json');

const services = {
	save,
	addressSuggestionsService,
	submit,
	getTimeStamp
}

import { setPersonListData } from '../../actions/personList/personListAction';

class MeMyHousehold extends Component {

	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();
		this.state = {
			initRoute: (this.props.location.state !== undefined && this.props.location.state.initRoute) || 904,
			apiData: {
				data: {},
				houseHoldMembers: 0
			},
			json: {},
			eligibilityResult: {},
			loader: false,
			showVideo: false,
			isFormCompleted: false,
			formCompleted: false,
			clearWorkFlow: undefined,
			routeOnLangChange: false
		};
		this.timer = null;
	}

	componentDidMount() {
		try {
			if (Storage.getItem('defaultLangCode')) {
				this.props.fetchMeMyHouseholdData(Storage.getItem('defaultLangCode')).then(() => {
					this.startReceivingData();
				});
			} else {
				this.props.fetchMeMyHouseholdData().then(() => {
					this.startReceivingData();
				});
			}
			this.scrollToTop();

		} catch (e) {
			// console.log('e: ', e);
		}
	}
	startReceivingData = () => {

		const trackingId = this.props.applicationTrackingId || Storage.getItem('trackingId')
		const json = this.props.meMyHouseholdData
		var eligibilityResultDataCopy = Map(this.props.eligibilityResultData)
		var eligibilityResult = eligibilityResultDataCopy.toJS()

		if (trackingId && trackingId !== undefined) {

			const authToken = Storage.getItem('token')
			const consumerAccountId = Storage.getItem('consumerAccountId')


			appSummaryAPIService(authToken, consumerAccountId, trackingId).then((res) => {

				if (res.statusCode === 200) {
					const apiData = {
						data: res.data,
						houseHoldMembers: res.data.headOfHouseholdOtherInfo.sizeOfHouseholdIncludingYou
					}
					const applicationState = JSON.parse(res.data.applicationState);

					const initRoute = this.state.routeOnLangChange || (this.props.location.state !== undefined ? this.props.location.state.initRoute : (applicationState.pageId !== undefined ? applicationState.pageId : 904))

					const formCompleted = this.state.formCompleted ? false : applicationState.pageId === '913'

					eligibilityResult.eligible = true;
					eligibilityResult.programs[0].checked = res.data.healthcoverageProgram === 'YES' ? true : false
					eligibilityResult.programs[1].checked = res.data.tanfProgram === 'YES' ? true : false
					eligibilityResult.programs[2].checked = res.data.snapProgram === 'YES' ? true : false


					this.setState({ apiData, initRoute, json, eligibilityResult, loader: true, clearWorkFlow: undefined, isFormCompleted: formCompleted })
				} else {
					
					this.props.history.push('/user/dashboard')
				}

			}).catch((err) => {

				
				this.props.history.push('/user/dashboard')

			})

		} else {
			if (this.props.eligibilityResultData !== undefined && (this.props.eligibilityResultData.programs[0].checked === true || this.props.eligibilityResultData.programs[1].checked === true || this.props.eligibilityResultData.programs[2].checked === true)) {
				this.setState({ json, eligibilityResult, loader: true, clearWorkFlow: undefined })
			} else {
				this.props.history.push('/user/dashboard')
			}

		}
	}
	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	};
	onShowVideo = (e) => {
		e.preventDefault();
		this.setState({
			showVideo: true
		});
	}
	onHideVideo = () => {
		this.setState({
			showVideo: false
		});
	}
	handleClose = () => {
		this.setState({ notResolableModal: false }, () => {
			this.props.history.push('/user/dashboard');
		});
	}

	changeProgressBarColor = (value) => {
		this.setState({
			formCompleted: value,
			isFormCompleted: !value
		})
	}

	changeRouteOnLang = (pageId) => {
		this.setState({ routeOnLangChange: pageId })
	}

	render() {
		let {
			meMyHouseholdData,
			meMyHouseholdSavedData,
			eligibilityResultData,
			loading,
			setUserApplicationTrackingId,
			error,
			history
		} = this.props;

		let {
			initRoute,
			eligibilityResult,
			apiData,
			loader,
			clearWorkFlow
		} = this.state

		return (
			<ReactAux>
				{loading && !loader ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{meMyHouseholdData && meMyHouseholdData.content &&
									meMyHouseholdData.content.header ?
									<Header
										{...meMyHouseholdData
											.content.header}
										onLanguageChange=
										{this.fetchMeMyHouseholdLangData} />
									: ''
								}

								{meMyHouseholdData && meMyHouseholdData.content &&
									meMyHouseholdData.content.banner ?
									<Banner
										{...meMyHouseholdData.content.banner} />
									: ''}

								{meMyHouseholdData && meMyHouseholdData.content &&
									meMyHouseholdData.content.dashboardMainPanel ?
									<DashboardMainPanel
										{...meMyHouseholdData.content.dashboardMainPanel}
										showVideo={this.state.showVideo}
										onShowVideo={this.onShowVideo}
										onHideVideo={this.onHideVideo}
										isFormCompleted={this.state.isFormCompleted}>
										{!loader ?
											<Loader />
											:
											this.state.clearWorkFlow === true ?
												<WfeApp clearWorkFlow={true} />
												:
												<WfeApp
													initRoute={initRoute}
													data={meMyHouseholdData}
													services={services}
													setTrackingId={this.setTrackingId}
													trackingId={this.props.applicationTrackingId}
													history={history}
													apiData={apiData}
													autoSave={CONFIG.api.autoSaveAttemptInterval}
													eligibilityResultData={eligibilityResult}
													changeProgressBarColor={this.changeProgressBarColor}
													changeRouteOnLang={this.changeRouteOnLang}
												/>

										}
									</DashboardMainPanel> : ''
								}

								{meMyHouseholdData && meMyHouseholdData.content &&
									meMyHouseholdData.content.footer ?
									<Footer
										{...meMyHouseholdData
											.content.footer} /> : ''
								}
							</React.Fragment>
						}
					</React.Fragment>
				}
			</ReactAux>
		);
	}

	setTrackingId = (trackingId) => {
		Storage.setItem('trackingId', trackingId);
		this.props.setUserApplicationTrackingId(trackingId);
	}

	fetchMeMyHouseholdLangData = languageOption => {

		this.props.fetchMeMyHouseholdData(languageOption.value).then(() => {
			this.setState({ clearWorkFlow: true }, () => {
				this.setState({ loader: false, clearWorkFlow: undefined, routeOnLangChange: this.state.routeOnLangChange }, () => {

					this.startReceivingData();
				})
			})

		});
	};
}

const mapStateToProps = state => ({
	meMyHouseholdData: state.meMyHouseholdReducer
		.meMyHouseholdData.meMyHouseholdData,
	addressSuggestionsData: state.addressSuggestionsReducer.addressSuggestionsData,
	eligibilityResultData: state.eligibilityResultReducer
		.eligibilityResultData.eligibilityResultData,
	meMyHouseholdSavedData: state.meMyHouseholdReducer.meMyHouseholdSavedData.meMyHouseholdSavedData,
	expediteSnapApplicationData: state.meMyHouseholdReducer.expediteSnapApplicationData.expediteSnapApplicationData,
	loading: state.meMyHouseholdReducer.loading,
	error: state.meMyHouseholdReducer.error,
	summaryActionData: state.appSummaryReducer.summaryActionData,
	applicationTrackingId: state.userDashboardReducer.applicationTrackingId
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchMeMyHouseholdData,
		setUserApplicationTrackingId,
		// setBannerContent,
		// saveApplicationAsDraft,
		// submitExpediteSnapApplication,
		// fetchAddressSuggestionsData,
		// retrieveSavedApplicationData,
		// setPersonListData
	},
	dispatch
);


export default connect(mapStateToProps, mapDispatchToProps)(MeMyHousehold);
