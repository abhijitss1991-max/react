import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import htmlToReact from 'html-to-react';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import Dashboard from '../../components/dashboard/dashboard';
import DashboardHomeContent from '../../components/dashboardHomeContent/dashboardHomeContent';
import DashboardInboxDocumentsContent from '../../components/dashboardInboxDocumentsContent/dashboardInboxDocumentsContent';
import DashboardInboxNotificationContent from '../../components/dashboardInboxNotificationContent/dashboardInboxNotificationContent';
import DashboardMyBenefitsHealthCareContent from "../../components/dashboardMyBenefitsComponent/dashboardMyBenefitsHealthCareContent";
import DashboardMyBenefitsTanfContent from "../../components/dashboardMyBenefitsComponent/dashboardMyBenefitsTanfContent";
import DashboardMyBenefitsSnapContent from "../../components/dashboardMyBenefitsComponent/dashboardMyBenefitsSnapContent";
import PlanAndProvider from "../../components/planAndProvider/planAndProvider";

import { getAuthRepData, getNotificationData } from '../../actions/userDashboard/authRepService';
import { getPersonList } from '../../actions/userDashboard/personListService';
import {
	setEligibilityPrograms,
	setAllEligibilityProgramData
} from '../../actions/eligibilityResult/eligibilityResultActions';

import {
	fetchUserDashboardData,
	setDashboardBannerTextData,
	toggleDashboardHeaderLinkData,
	fetchUserDashboardApplicationList,
	setUserApplicationTrackingId,
	fetchPremiumDetails
} from '../../actions/userDashboard/userDashboardActions';

import {
	setPersonListData
} from '../../actions/personList/personListAction';

import Storage from '../../utils/storage';
import JSONSteps from "../wizard/jsonSteps";
import appealJSONSteps from "../wizard_appeal/appealJSONSteps";
import ReportChanges from '../../containers/reportChanges/reportChanges';
import { appSummaryAPIService } from '../../actions/appSummary/appSummaryService';
import CustomModal from '../../components/modal/customModal';
import DashboardPlanProviderStepperContent from '../planandprovider/DashboardPlanProviderStepperContent';
import { storeCurrentTabIds } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import { resetAllSelectedMemberData } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill';

class UserDashboard extends Component {
	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();

		this.state = {
			tabId: 'home',
			selectedMenu: 'home',
			selectedSubMenu: '',
			hasAuthorizedRepresentative: false,
			showProgramSelectedModal: false,
			showVideo: false,
			disabledApplication: false,
			showLinkMembershipModal: false,
			hideLinkMembershipModal: false,
			showEligibilityModal: false,
			eligibilityUrl: '',
			renewUrl: '',
			authRepData: [],
			authRepDataName: '',
			hasSubmittedApplication: false,
			showRenewModal: false,
			trackingAppId: '',
			retrievalAppData: {},
			hasReportLinkOpen: false,
			isPopupOpen: true,
			hasOpenReportChangePopup: false,
			isResourceLink: false,
			notificationList: [],
			importantMessageCount: null,
			langChanged: true,
			error: null,
			isLoading: true,
			subMenuToSelect: '',
			setTabForMyDoc: this.props.location && this.props.location.state && this.props.location.state.setTabFromUploadDoc || false,
			selectedTabFromDoc: this.props.location && this.props.location.state && this.props.location.state.selectTabId || ''
		};
		this.isRetrievePersonListDone = false;
		this.isRetrieveAuthRepDone = false;
		this.isRetrieveNotificationsDone = false;
		this.isFetchPremiumPendingDone = false;
	}

	checkServiceCompletion = () => {
		if (this.isRetrievePersonListDone && this.isRetrieveAuthRepDone &&
			this.isRetrieveNotificationsDone && this.isFetchPremiumPendingDone) {
			this.setState({ isLoading: false });
		}
	}

	appSummaryAPIService = () => {
		this.trackingId = Storage.getItem('trackingId')
		this.authToken = Storage.getItem('token')
		this.consumerAccountId = Storage.getItem('consumerAccountId')
		let retrievalType = "ReportAChange";
		let userId = Storage.getItem('userId')
		const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
		// added setInteraval to take the updated token  after refresh token call on auth file
		var interval = setIntervalPolyFill(() => {
			if (Storage.getItem('isFirstTime')==="false") {
		appSummaryAPIService(this.authToken, this.consumerAccountId, 0, userId, retrievalType)
			.then(resData => {
				if (resData.statusCode === 200 || resData.statusCode === 204) {
					this.setState({ retrievalAppData: resData });
					/* start - the below conditions are added to send the respective application types
					(like ReportAChange, Renew, Application) while saving the application */
					if (resData.statusCode === 200) {
						Storage.setItem("retrievalType", resData.applicationData.retrievedData.applicationType);
					}
					else
						Storage.removeItem("retrievalType");
					/* end */
				}
				/*enable/disable resource link based on the Response boolean variable*/
				if (resData.applicationData && resData.applicationData.retrievedData && resData.applicationData.retrievedData.resDisable === true) {
					this.setState({ isResourceLink: true });
				}

			})
			.catch(e => {
				this.setState({ error: e });
			})
			.finally(() => {});
                 clearIntervalPolyFill(interval);
			}
		},1000);
	}

	onToggleDataModal = () => {
		this.setState({ isPopupOpen: false, tabId: 'home', selectedMenu: 'home' });
	}

	static getDerivedStateFromProps(props, state) {
		if ((state.selectedSubMenu === '' || (state.selectedSubMenu !== '' &&
			state.selectedSubMenu !== state.tabId)) && props.userDashboardData &&
			props.userDashboardData.content &&
			props.userDashboardData.content.dashboard) {
			const menues = props.userDashboardData
				.content.dashboard.content.menu;
			const menu = menues.filter((item) => {
				return state.selectedMenu === item.tabId;
			});
			if (menu && menu.length === 1 &&
				menu[0].subMenu && menu[0].subMenu.length > 0) {
				let subMenu;

				for (const subMenuItem of menu[0].subMenu) {
					if (!subMenuItem.disabled) {
						if (state.setTabForMyDoc && state.selectedTabFromDoc) {
							subMenu = state.selectedTabFromDoc === subMenuItem.tabId ? subMenuItem : null;
						} else {
							subMenu = subMenuItem;
							break;
						}
					}

				}

				return {
					tabId: subMenu.tabId,
					selectedSubMenu: subMenu.tabId,
					selectedTabFromDoc: '',
					setTabForMyDoc: false
				};
			} else {
				if (state.selectedMenu === "reportChanges") {
					if (state.retrievalAppData.statusCode === 204 && state.retrievalAppData.body && state.retrievalAppData.body.data === null) {
						return { hasReportLinkOpen: false, hasOpenReportChangePopup: true };
					} else if (state.retrievalAppData.statusCode === 200 && state.retrievalAppData.applicationData && state.retrievalAppData.applicationData.applicationType === "Application" && state.retrievalAppData.applicationData && state.retrievalAppData.applicationData.programStatus === "Submitted") {
						return { hasReportLinkOpen: false, hasOpenReportChangePopup: false };
					} else if (state.retrievalAppData.statusCode === 200 && state.retrievalAppData.applicationData && state.retrievalAppData.applicationData.applicationType === "ReportAChange" && state.retrievalAppData.applicationData && state.retrievalAppData.applicationData.programStatus === "In Process") {
						return { hasReportLinkOpen: true, isPopupOpen: true, hasOpenReportChangePopup: false };
					} else if (state.retrievalAppData.statusCode === 200 && state.retrievalAppData.applicationData && state.retrievalAppData.applicationData.applicationType === "Renew" && state.retrievalAppData.applicationData && state.retrievalAppData.applicationData.programStatus === "In Process") {
						return { hasReportLinkOpen: true, isPopupOpen: true, hasOpenReportChangePopup: false };
					}
				} else {
					return null;
				}
			}
		}

		return null;
	}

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

	componentDidMount() {
		//removing for outside of workflow, for header menu items
		Storage.removeItem('newWizard');
		Storage.removeItem('appealWizard');
		this.props.fetchUserDashboardApplicationList()
			.then((response) => {
				if (response.length > 0) {
					if (response[0].trackingId !== undefined) {
						Storage.setItem('trackingId', response[0].trackingId)
					}
					const programs = [
						{
							programId: 'P01',
							programName: ' Health Coverage',
							checked: (response[0].healthcare && response[0].healthcare.toUpperCase() === 'YES')
						},
						{
							programId: 'P02',
							programName: 'TANF',
							checked: (response[0].tanf && response[0].tanf.toUpperCase() === 'YES')
						},
						{
							programId: 'P03',
							programName: 'SNAP',
							checked: (response[0].snap && response[0].snap.toUpperCase() === 'YES')
						},
						{
							programId: 'P04',
							programName: 'Energy Assistance',
							checked: (response[0].energyAssistanceProgram && response[0].energyAssistanceProgram.toUpperCase() === 'YES')
						}
					];
					JSONSteps.programList = programs;
					const eligible = (response[0].healthcare && response[0].healthcare.toUpperCase() === 'YES') || (response[0].tanf && response[0].tanf.toUpperCase() === 'YES')
						|| (response[0].snap && response[0].snap.toUpperCase() === 'YES') || (response[0].energyAssistanceProgram && response[0].energyAssistanceProgram.toUpperCase() === 'YES')

					const disabledApplication = (response[0].healthcare && response[0].healthcare.toUpperCase() === 'YES') && (response[0].tanf && response[0].tanf.toUpperCase() === 'YES')
						&& (response[0].snap && response[0].snap.toUpperCase() === 'YES') && (response[0].energyAssistanceProgram && response[0].energyAssistanceProgram.toUpperCase() === 'YES')

					this.setState({
						disabledApplication
					}, () => {
						this.props.setAllEligibilityProgramData(programs, eligible);
					});

					const headOfHousehold = [];
					if (response[0].personName) {
						headOfHousehold.push(response[0].personName);
					}
					this.props.setPersonListData(headOfHousehold);
				} else {
					this.props.setPersonListData([]);
				}
			})
			.catch(() => {
				//this.props.history.push('/logout');
			});
		// coming from upload document page
		if (typeof this.props.location.state !== 'undefined' &&
			typeof this.props.location.state.setTabFromUploadDoc !== 'undefined' && this.props.location.state.selectTabId !== 'undefined') {

			if (this.props.location.state.selectTabId === 'myDocuments') {
				this.setState({
					tabId: 'inbox'
				});
			}
		}
		// COming From upload and send
		if (typeof this.props.location.state !== 'undefined' &&
			typeof this.props.location.state.setSubTabFromUploadDoc !== 'undefined' && this.props.location.state.selectMainTabId !== 'undefined') {

			if (this.props.location.state.selectMainTabId === 'notifications') {
				this.setState({
					tabId: 'inbox'
				});
			} else if (this.props.location.state.selectMainTabId === 'myBenefits' || this.props.location.state.selectMainTabId === 'inbox') {

				this.setState({ tabId: this.props.location.state.selectMainTabId });
			} else {

				this.setState({
					tabId: this.props.location.state.selectMainTabId,
					selectedMenu: this.props.location.state.selectMainTabId
				});
			}
		}


		if (Storage.getItem('defaultLangCode')) {
			this.props
				.fetchUserDashboardData(
					Storage.getItem('defaultLangCode')
				)
				.then(() => {
					this.onSetMenuTabId(this.state.tabId);
					this.retrievePersonList();
					this.retrieveAuthRep();
					this.retrieveNotifications();
					this.fetchPremiumPending();
				})
		} else {
			this.props.fetchUserDashboardData()
				.then(() => {
					this.onSetMenuTabId(this.state.tabId);
					this.retrievePersonList();
					this.retrieveAuthRep();
					this.retrieveNotifications();
					this.fetchPremiumPending();
				})
		}

		// coming from Bnefit History Page document page
		(typeof this.props.location.state !== 'undefined') &&
			(typeof this.props.location.state.setTabFromBenefitHistory !== 'undefined') &&
			this.setState({ tabId: 'myBenefits' });

		this.appSummaryAPIService();
		this.scrollToTop();
		if (JSONSteps.allSteps && JSONSteps.allSteps.length === 0) {
			JSONSteps.getSteps();
		}
		if (appealJSONSteps.allSteps && appealJSONSteps.allSteps.length === 0) {
			appealJSONSteps.getSteps();
		}

	}

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	}

	retrievePersonList = () => {
		getPersonList()
			.then((result) => {
				if (result.statusCode === 200 && result.data && result.data.personsList.length) {
					let applicationStatusInProcess = false;
					if (this.props.applicationList && this.props.applicationList.length > 0) {
						for (var programItem of this.props.applicationList) {
							if (programItem.applicationStatus === 'In Process' && programItem.formType === 'Application') {
								applicationStatusInProcess = true;
								break;
							}
						}
					}
					if (result.submittedData && !applicationStatusInProcess) {
						this.setState({ hasSubmittedApplication: true });
						this.setState({ disabledApplication: true });
						const programs = [
							{
								programId: 'P01',
								programName: 'Health Coverage',
								checked: result.healthcareInd
							},
							{
								programId: 'P02',
								programName: 'TANF',
								checked: result.tanfInd
							},
							{
								programId: 'P03',
								programName: 'SNAP',
								checked: result.snapInd
							},
							{
								programId: 'P04',
								programName: 'Energy Assistance',
								checked: result.energyAssistanceInd
							}
						];
						this.props.setAllEligibilityProgramData(programs, false);
					} else {
						this.setState({ hasSubmittedApplication: false });
						this.setState({ disabledApplication: false });
					}
				} else {
					this.setState({ hasSubmittedApplication: false });
					this.setState({ disabledApplication: false });
				}

				this.isRetrievePersonListDone = true;
				this.checkServiceCompletion();
			}).catch(e => {
				this.setState({ error: e });
			})
	}

	formatPhoneNumber = (phoneNumberString) => {
		const cleaned = ('' + phoneNumberString).replace(/\D/g, '');
		const match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
		if (match) {
			const intlCode = (match[1] ? '+1 ' : '');
			return [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
		}
		return null;
	}

	retrieveAuthRep = () => {
		getAuthRepData()
			.then((result) => {
				if (result.statusCode === 200 && result.data) {
					const authRepData = [];

					const authRepDataName = result.data.authRepFirstName + ' ' + result.data.authRepMiddleName + ' ' + result.data.authRepLastName;

					authRepData.push(authRepDataName);
					authRepData.push(result.data.authRepType);

					let authRepDataAddress = result.data.authRepLine1Address;
					authRepDataAddress += (result.data.authRepLine2Address !== '') ? ',' + result.data.authRepLine2Address : '';
					authRepDataAddress += ',' + result.data.authRepCityName;
					authRepDataAddress += ',' + result.data.authRepStateCD;
					authRepDataAddress += (result.data.authRepCountyName !== '') ? ',' + result.data.authRepCountyName : '';
					authRepDataAddress += ',' + result.data.authRepZipCD;

					authRepData.push(authRepDataAddress);
					const authRepPhoneNumber = this.formatPhoneNumber(result.data.authRepPhoneNumber);
					authRepData.push(authRepPhoneNumber);
					authRepData.push(result.data.authRepEmailAddress);

					this.setState({ hasAuthorizedRepresentative: true, authRepDataName: authRepDataName, authRepData: authRepData });
				} else {
					this.setState({ hasAuthorizedRepresentative: false, authRepDataName: '', authRepData: [] });
				}

				this.isRetrieveAuthRepDone = true;
				this.checkServiceCompletion();
			}).catch(e => {
				this.setState({ error: e });
			})
	}

	retrieveNotifications = () => {
		getNotificationData()
			.then((result) => {
				if (result.statusCode === 200 && result.body && result.body.notificationSummary && result.body.notificationSummary.length > 0) {
					this.setState({ notificationList: result.body.notificationSummary });
					this.setState({ importantMessageCount: result.body.importantMsgCount });
				} else {
					this.setState({ notificationList: [] });
					this.setState({ importantMessageCount: null });
				}

				this.isRetrieveNotificationsDone = true;
				this.checkServiceCompletion();
			}).catch(e => {
				this.setState({ error: e });
			})
	}

	fetchPremiumPending = () => {
		try {
			this.props.fetchPremiumDetails()
				.then(response => {
					if (response && response.statusCode == 200 && response.currentDueAmt > 0) {
						let totalAmnt = response.currentDueAmt + response.pastDueAmount;
						this.setState({ enablePremium: true, premiumPendingAmnt: totalAmnt });
						Storage.setItem("enablePremium", true);
						Storage.setItem("premiumPendingAmnt", totalAmnt);
					} else {
						this.setState({ enablePremium: false });
						Storage.removeItem("enablePremium");
						Storage.removeItem("premiumPendingAmnt");
					}

					this.isFetchPremiumPendingDone = true;
					this.checkServiceCompletion();
				});
		}
		catch (error) {
			// console.log(error)
		}
	}

	fetchDashboardData = languageOption => {
		this.props.fetchUserDashboardData(languageOption.value).then(() => {
			this.setBannerTextOnLangChange(this.props);
		});
		this.setState({ langChanged: false });
	};

	setBannerTextOnLangChange = props => {
		const menues = props.userDashboardData.content.dashboard.content.menu;
		const menu = menues.filter(item => {
			return this.state.selectedMenu === item.tabId;
		});
		props.setDashboardBannerTextData({
			headline: menu[0].bannerText,
			text: ""
		});
	};

	onSetMenuTabId = (tabId) => {
		const menues = this.props.userDashboardData
			.content.dashboard.content.menu;
		const menu = menues.filter((item) => {
			return tabId === item.tabId;
		});

		if (menu && menu.length === 1) {
			if (menu[0].subMenu && menu[0].subMenu.length > 0) {
				let subMenu;
				for (const subMenuItem of menu[0].subMenu) {
					if (!subMenuItem.disabled) {
						subMenu = subMenuItem;
						break;
					}
				}
				if (subMenu) {
					this.props.setDashboardBannerTextData({
						headline: subMenu.bannerText,
						text: ''
					});
					this.props.toggleDashboardHeaderLinkData(
						subMenu.showHeaderLinks
					);
				} else {
					this.props.setDashboardBannerTextData({
						headline: menu[0].bannerText,
						text: ''
					});
					this.props.toggleDashboardHeaderLinkData(
						menu[0].showHeaderLinks
					);
				}
			} else {
				this.props.setDashboardBannerTextData({
					headline: menu[0].bannerText,
					text: ''
				});
				this.props.toggleDashboardHeaderLinkData(
					menu[0].showHeaderLinks
				);

				// If the user clicks on the Home tab then reload Notifications Tile
				if (menu[0].tabId === 'home') {
					this.retrieveNotifications();
				}
			}
		}

		this.setState({
			tabId: tabId,
			selectedMenu: tabId
		});
	}

	onSetSubMenuTabId = (tabId) => {

		const menues = this.props.userDashboardData
			.content.dashboard.content.menu;
		const menu = menues.filter((item) => {
			return this.state.selectedMenu === item.tabId;
		});

		if (menu && menu.length === 1) {
			if (menu[0].subMenu && menu[0].subMenu.length > 0) {
				let subMenu;
				for (const subMenuItem of menu[0].subMenu) {
					if (!subMenuItem.disabled && subMenuItem.tabId === tabId) {
						subMenu = subMenuItem;
						break;
					}
				}
				if (subMenu) {
					this.props.setDashboardBannerTextData({
						headline: subMenu.bannerText,
						text: ''
					});
					this.props.toggleDashboardHeaderLinkData(
						subMenu.showHeaderLinks
					);
				}
			}
		}

		this.setState({
			tabId: tabId,
			selectedSubMenu: tabId
		});
	}

	onContinueButtonClick = (trackingId) => {
		this.props.setUserApplicationTrackingId(trackingId.toString());
		this.props.history.push('/user/me-my-household');
	}

	navigateToWelcomeIntroduction = (href) => {
		if (this.props.applicationList.length && this.props.applicationList[0].trackingId) {
			this.onToggleModal(true);
		}
		else {
			let isProgramSelected = false;
			for (const program of this.props.eligibilityResultData.programs) {
				if (program.checked) {
					isProgramSelected = true;
					break;
				}
			}
			if (href !== '' && isProgramSelected) {
				this.toggleShowLinkMembershipModal(true);
			} else {
				this.onToggleModal(true);
			}

			this.settingTheJSONSteps(this.props.eligibilityResultData.programs)

		}
	};

	settingTheJSONSteps = (programs) => {
		JSONSteps.reset();
		appealJSONSteps.reset();
		let snapPrg = programs.filter(p => p.programId == "P03" && p.checked)
		JSONSteps.programList = programs;
		if (snapPrg && snapPrg.length > 0) {
			let steps = JSONSteps.original();
			let newStep = steps.filter(s => s.ProgramType === "snap")[0];
			if (newStep) {
				let index = parseInt(newStep.id, 10);
				for (let s = 0; s < JSONSteps.steps.length; s++) {
					if (parseInt(JSONSteps.steps[s].id, 10) > index) {
						newStep.ShouldBeRendered = true;
						JSONSteps.steps.splice(s, 0, newStep);
						break;
					}
				}
			}
		} else {
			let snapStep = JSONSteps.steps.findIndex(s => s.ProgramType === "snap");
			if (snapStep > 0) { JSONSteps.steps.splice(snapStep, 1) }

		}
	}

	handleCheckedChange = (checked, id) => {
		this.props.setEligibilityPrograms(checked, id);
	}

	onToggleModal = (showProgramSelectedModal) => {
		this.setState({ showProgramSelectedModal });
	};

	toggleShowLinkMembershipModal = (showLinkMembershipModal) => {
		this.setState({ showLinkMembershipModal });
		if (!showLinkMembershipModal) {
			this.props.history.push('/user/link-my-benefits');
		}
	}

	hideLinkMembershipModal = () => {
		this.setState({ showLinkMembershipModal: false });
	}

	onSecondaryButtonClick = (href) => {
		if (href !== '') {
			this.props.history.push(href);
		}
	}

	handleCloseEligibilityModal = () => {
		this.setState({ showEligibilityModal: false, eligibilityUrl: '' });
	}

	handleEligibilityModalButton = () => {
		this.setState({ showEligibilityModal: false }, () => {
			this.props.history.push(this.state.eligibilityUrl);
		});
	}

	openEligibilityModal = (href) => {
		this.setState({ showEligibilityModal: true, eligibilityUrl: href });
	}

	showRenewalProgram = (href, appId) => {
		this.setState({ showRenewModal: true, renewUrl: href, trackingAppId: appId });
	}

	handleCloseRenewModal = () => {
		this.setState({ showRenewModal: false, renewUrl: '', trackingAppId: '' });
	}

	handleRenewModalButton = (isRenewCombined, IsRenewInprocess, IsReportWithRenew) => {
		this.setState({ showRenewModal: false }, () => {
			this.props.history.push({
				pathname: (IsRenewInprocess && this.state.renewUrl) ? '/user/me-my-household' : this.state.renewUrl,
				appTrackingId: this.state.trackingAppId
			});
		});
	}

	handleViewMoreButtonClick = () => {
		this.props.history.push('/user/view-announcement');
	}

	redirectToInbox = () => {
		this.onSetMenuTabId('inbox');
		this.onSetSubMenuTabId('notifications');
	}
	setThePlanProviderScreenId = (tabId) => {
		if (tabId !== 'planSelection') {
			this.props.storeCurrentTabIds([0, 0, 0])
			this.props.resetAllSelectedMemberData();
		}
	}

	renderComponents() {
		this.setThePlanProviderScreenId(this.state.tabId);
		switch (this.state.tabId) {
			case 'home':
				return this.props.userDashboardData
					.content.dashboard.content.pages.home && <DashboardHomeContent {...this.props.userDashboardData
						.content.dashboard.content.pages.home}
						hasSubmittedApplication={this.state.hasSubmittedApplication}
						onViewMoreButtonClick={this.handleViewMoreButtonClick}
						hasAuthorizedRepresentative={this.state.hasAuthorizedRepresentative}
						authRepData={this.state.authRepData}
						authRepDataName={this.state.authRepDataName}
						applicationList={this.props.applicationList}
						htmlToReactParser={this.htmlToReactParser}
						programList={this.props.eligibilityResultData.programs}
						navigateToWelcomeIntroduction={this.navigateToWelcomeIntroduction}
						onCheckedChanged={this.handleCheckedChange}
						onContinueButtonClick={this.onContinueButtonClick}
						showProgramSelectedModal={this.state.showProgramSelectedModal}
						onToggleModal={this.onToggleModal}
						disabledApplication={this.state.disabledApplication}
						showLinkMembershipModal={this.state.showLinkMembershipModal}
						hideLinkMembershipModal={this.hideLinkMembershipModal}
						toggleShowLinkMembershipModal={this.toggleShowLinkMembershipModal}
						onSecondaryButtonClick={this.onSecondaryButtonClick}
						showEligibilityModal={this.state.showEligibilityModal}
						showRenewModal={this.state.showRenewModal}
						handleCloseEligibilityModal={this.handleCloseEligibilityModal}
						handleEligibilityModalButton={this.handleEligibilityModalButton}
						handleRenewModalButton={this.handleRenewModalButton}
						openEligibilityModal={this.openEligibilityModal}
						showRenewalProgram={this.showRenewalProgram}
						handleCloseRenewModal={this.handleCloseRenewModal}
						notificationList={this.state.notificationList}
						isPersonListData={this.state.isPersonListData}
						enablePremium={this.state.enablePremium}
						premiumPendingAmnt={this.state.premiumPendingAmnt}
						importantMessageCount={this.state.importantMessageCount}
						onRedirectToInbox={this.redirectToInbox} />;
			case 'myDocuments':
				// return this.props
				// 	.userDashboardData.content.dashboard
				// 	.content.pages.inboxDocuments && <DashboardInboxDocumentsContent {...this.props
				// 		.userDashboardData.content.dashboard
				// 		.content.pages.inboxDocuments}
				// 		htmlToReactParser={this.htmlToReactParser} />;
				return this.props.history.push({
					pathname: "/user/dashboard-inbox",
					state: {
						menuItem: 'myDocuments'
					}
				});
			case 'notifications':
				// return <DashboardInboxNotificationContent {...this.props
				// 	.userDashboardData.content.dashboard
				// 	.content.pages.inboxNotifications}
				// 	htmlToReactParser={this.htmlToReactParser}
				// 	backToInbox={this.state.langChanged}
				// />;
				return this.props.history.push({
					pathname: "/user/dashboard-inbox",
					state: {
						menuItem: 'inbox'
					}
				});
			case 'reportChanges':
				if (this.state.hasReportLinkOpen === true) {
					/* the below code is to stay back on same tab when report a change popup is enabled */
					this.setState({ tabId: 'home', selectedMenu: 'home' });
					return false
				} else if (this.state.hasReportLinkOpen === false) {
					return this.props.history.push({
						pathname: "/user/reportchanges",
						state: {
							hasSubmittedApplication: this.state.hasSubmittedApplication,
							applicationList: this.props.applicationList,
							retrievalAppData: this.state.retrievalAppData,
							hasOpenReportChangePopup: this.state.hasOpenReportChangePopup,
							isResourceLink: this.state.isResourceLink
						}
					});
					/* return <ReportChanges
						hasSubmittedApplication={this.state.hasSubmittedApplication}
						applicationList={this.props.applicationList}
						retrievalAppData={this.state.retrievalAppData}
						hasOpenReportChangePopup={this.state.hasOpenReportChangePopup}
						isResourceLink={this.state.isResourceLink} /> */
				}
			case "healthcare":
				return this.props.history.push({
					pathname: "/user/my-benefits",
					state: {
						menuItem: "myBenefits"
					}
				});
			/* return (
				this.props.userDashboardData &&
				this.props.userDashboardData.content &&
				this.props.userDashboardData.content.dashboard &&
				this.props.userDashboardData.content.dashboard.content &&
				this.props.userDashboardData.content.dashboard.content.pages &&
				this.props.userDashboardData.content.dashboard.content.pages
					.myBenefitsHealthCare && <DashboardMyBenefitsHealthCareContent
					{...this.props.userDashboardData.content.dashboard.content.pages
						.myBenefitsHealthCare}
					htmlToReactParser={this.htmlToReactParser}
					{...this.props}
					setTabData={(tabName) => { this.onSetMenuTabId(tabName) }}
				/>
			); */
			case "snap":
				return this.props.history.push({
					pathname: "/user/my-benefits",
					state: {
						menuItem: "myBenefits"
					}
				});
			/* return (
				this.props.userDashboardData &&
				this.props.userDashboardData.content &&
				this.props.userDashboardData.content.dashboard &&
				this.props.userDashboardData.content.dashboard.content &&
				this.props.userDashboardData.content.dashboard.content.pages &&
				this.props.userDashboardData.content.dashboard.content.pages
					.myBenefitsHealthCare && <DashboardMyBenefitsSnapContent
					{...this.props.userDashboardData.content.dashboard.content.pages
						.myBenefitsHealthCare}
					htmlToReactParser={this.htmlToReactParser}
					{...this.props}
					setTabData={(tabName) => { this.onSetMenuTabId(tabName) }}
				/>
			); */
			case "tanf":
				return this.props.history.push({
					pathname: "/user/my-benefits",
					state: {
						menuItem: "myBenefits"
					}
				});
			/* return (
				this.props.userDashboardData &&
				this.props.userDashboardData.content &&
				this.props.userDashboardData.content.dashboard &&
				this.props.userDashboardData.content.dashboard.content &&
				this.props.userDashboardData.content.dashboard.content.pages &&
				this.props.userDashboardData.content.dashboard.content.pages
					.myBenefitsHealthCare && <DashboardMyBenefits/>
			); */
			case "planSelection":
				/* return (
					<DashboardPlanProviderStepperContent
						htmlToReactParser={this.htmlToReactParser}
						setTabData={(tabName) => { this.onSetMenuTabId(tabName) }}
					/>
				); */
				return this.props.history.push({
					pathname: "/user/plan-selection",
					state: {
						menuItem: "planSelection"
					}
				});
			default:
				return null;
		}
	}

	render() {
		if (this.state.error)
			throw this.state.error;
		const {
			userDashboardData,
			loading,
			error
		} = this.props;
		return (
			<ReactAux>
				{!loading && userDashboardData && !this.state.isLoading ? <React.Fragment>
					{error ? <ErrorMessage text={error} /> :
						<React.Fragment>
							{userDashboardData && userDashboardData.content &&
								userDashboardData.content.header ?
								<Header
									{...userDashboardData
										.content.header}
									onLanguageChange=
									{this.fetchDashboardData} />
								: ''
							}

							{userDashboardData && userDashboardData.content &&
								userDashboardData.content.banner ?
								<Banner
									{...userDashboardData
										.content.banner} /> : ''
							}

							{userDashboardData && userDashboardData.content &&
								userDashboardData.content.dashboard &&
								userDashboardData.content.dashboard.content &&
								userDashboardData.content.dashboard.content.menu &&
								<Dashboard
									tabId={this.state.tabId}
									selectedMenu={this.state.selectedMenu}
									selectedSubMenu={this.state.selectedSubMenu}
									onSetMenuTabId={this.onSetMenuTabId}
									onSetSubMenuTabId={this.onSetSubMenuTabId}
									{...userDashboardData
										.content.dashboard}
									onShowVideo={this.onShowVideo}
									onHideVideo={this.onHideVideo}
									showVideo={this.state.showVideo}
									showEligibilityModal={this.state.showEligibilityModal}
									handleCloseEligibilityModal={this.handleCloseEligibilityModal}
									handleEligibilityModalButton={this.handleEligibilityModalButton}
									openEligibilityModal={this.openEligibilityModal}
									enablePremium={this.state.enablePremium}>
									{this.renderComponents()}
								</Dashboard>
							}
							{this.state.hasReportLinkOpen ? <CustomModal
								paragraph=""
								title={this.state.retrievalAppData.applicationData.applicationType === "ReportAChange" ? userDashboardData.content.dashboard &&
									userDashboardData.content.dashboard.content && userDashboardData.content.dashboard.content.pages &&
									userDashboardData.content.dashboard.content.pages.home.reportChange.popupTextReportAChange.text : userDashboardData.content.dashboard &&
									userDashboardData.content.dashboard.content && userDashboardData.content.dashboard.content.pages &&
									userDashboardData.content.dashboard.content.pages.home.reportChange.popupTextRenew.text}
								onHide={() => {
									this.onToggleDataModal()
								}}
								onModalButtonClick={() => {
									this.onToggleDataModal()
								}}
								primaryButton={{
									id: '',
									href: '#',
									text: userDashboardData.content.dashboard && userDashboardData.content.dashboard.content && userDashboardData.content.dashboard.content.pages.home.reportChange && userDashboardData.content.dashboard.content.pages.home.reportChange.okMsg.text,
									target: '_blank',
								}}
								show={this.state.isPopupOpen}
								secondaryButton={null}
								closeLink={{
									image_url: '/src/resources/images/modal_close.png',
									altText: 'close',
									title: ''
								}}
							/> : ""
							}

							{userDashboardData && userDashboardData.content &&
								userDashboardData.content.footer ?
								<Footer
									{...userDashboardData
										.content.footer} /> : ''
							}
						</React.Fragment>
					}
				</React.Fragment>
					: <Loader />
				}
			</ReactAux>
		);
	}
}

const mapStateToProps = state => ({
	userDashboardData: state.userDashboardReducer
		.userDashboardData.userDashboardData,
	loading: state.userDashboardReducer.loading,
	error: state.userDashboardReducer.error,
	applicationList: state.userDashboardReducer.applicationList,
	eligibilityResultData: state.eligibilityResultReducer
		.eligibilityResultData.eligibilityResultData
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchUserDashboardData,
		setDashboardBannerTextData,
		toggleDashboardHeaderLinkData,
		fetchUserDashboardApplicationList,
		setUserApplicationTrackingId,
		setEligibilityPrograms,
		setAllEligibilityProgramData,
		setPersonListData,
		fetchPremiumDetails,
		storeCurrentTabIds,
		resetAllSelectedMemberData
	},
	dispatch
);

UserDashboard.propTypes = {
	setPersonListData: PropTypes.func,
	setAllEligibilityProgramData: PropTypes.func,
	fetchUserDashboardData: PropTypes.func.isRequired,
	setDashboardBannerTextData: PropTypes.func.isRequired,
	toggleDashboardHeaderLinkData: PropTypes.func.isRequired,
	fetchUserDashboardApplicationList: PropTypes.func.isRequired,
	setUserApplicationTrackingId: PropTypes.func.isRequired,
	setEligibilityPrograms: PropTypes.func.isRequired,
	applicationList: PropTypes.array,
	error: PropTypes.string,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	eligibilityResultData: PropTypes.shape({
		eligible: PropTypes.bool.isRequired,
		programs: PropTypes.arrayOf(PropTypes.shape({
			programId: PropTypes.string.isRequired,
			programName: PropTypes.string.isRequired,
			checked: PropTypes.bool.isRequired
		})).isRequired
	}),
	userDashboardData: PropTypes.shape({
		stateCode: PropTypes.string,
		langCode: PropTypes.string,
		pageId: PropTypes.string,
		pageName: PropTypes.string,
		config: PropTypes.shape({
			id: PropTypes.string,
			align: PropTypes.string,
			backgroundImage: PropTypes.shape({
				url: PropTypes.string,
				size: PropTypes.string,
				alt: PropTypes.string,
				position: PropTypes.string
			})
		}),
		content: PropTypes.shape({
			header: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					align: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					])
				}).isRequired,
				content: PropTypes.shape({
					logoDetails: PropTypes.shape({
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								url: PropTypes.string.isRequired,
								altText: PropTypes.string,
								title: PropTypes.string,
								textAlign: PropTypes.string,
								href: PropTypes.string.isRequired,
								target: PropTypes.string
							})
						).isRequired
					}).isRequired,
					navigationDetails: PropTypes.shape({
						textAlign: PropTypes.string,
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								href: PropTypes.string.isRequired,
								target: PropTypes.string,
								highlight: PropTypes.bool
							})
						).isRequired
					}).isRequired,
					languageDetails: PropTypes.shape({
						textAlign: PropTypes.string,
						defaultLang: PropTypes.shape({
							value: PropTypes.string.isRequired,
							title: PropTypes.string.isRequired
						}).isRequired,
						options: PropTypes.arrayOf(
							PropTypes.shape({
								value: PropTypes.string.isRequired,
								title: PropTypes.string.isRequired
							})
						).isRequired
					}).isRequired
				}).isRequired,
				onLanguageChange: PropTypes.func,
				className: PropTypes.string
			}),
			banner: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					bannerImage: PropTypes.shape({
						url: PropTypes.string.isRequired,
						alt: PropTypes.string.isRequired,
						title: PropTypes.string.isRequired
					}).isRequired,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]),
					height: PropTypes.oneOf(['short', 'tall']),
					align: PropTypes.oneOf(['right', 'left']).isRequired
				}),
				content: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired
					}).isRequired,
					paragraph: PropTypes.shape({
						text: PropTypes.string.isRequired
					})
				}),
				className: PropTypes.string,
				onModalButtonClick: PropTypes.func
			}),
			dashboard: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]),
					height: PropTypes.oneOf(['short', 'tall']),
					align: PropTypes.oneOf(['right', 'left', 'center'])
				}),
				content: PropTypes.shape({
					dashboardHeaderLinks: PropTypes.arrayOf(PropTypes.shape({
						id: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						href: PropTypes.string,
						target: PropTypes.string,
						iconDetails: PropTypes.shape({
							url: PropTypes.string.isRequired,
							altText: PropTypes.string
						}),
						show: PropTypes.bool
					})),
					menu: PropTypes.arrayOf(PropTypes.shape({
						id: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						disabled: PropTypes.bool,
						tabId: PropTypes.string,
						showHeaderLinks: PropTypes.bool,
						subMenu: PropTypes.arrayOf(PropTypes.shape({
							id: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
							disabled: PropTypes.bool,
							tabId: PropTypes.string,
							showHeaderLinks: PropTypes.bool
						}))
					})),
					pages: PropTypes.shape({
						home: PropTypes.shape({
							header: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								paragraph: PropTypes.shape({
									text: PropTypes.string.isRequired
								})
							}),
							application: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								table: PropTypes.shape({
									headers: PropTypes.arrayOf(PropTypes.shape({
										id: PropTypes.string.isRequired,
										text: PropTypes.string.isRequired,
										field: PropTypes.string.isRequired
									})),
									primaryButton: PropTypes.shape({
										text: PropTypes.string.isRequired,
										href: PropTypes.string,
										target: PropTypes.string
									}),
									secondaryButton: PropTypes.shape({
										text: PropTypes.string.isRequired,
										href: PropTypes.string,
										target: PropTypes.string
									})
								})
							}),
							notifications: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark-green',
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								details: PropTypes.arrayOf(PropTypes.shape({
									id: PropTypes.isRequired,
									iconDetails: PropTypes.shape({
										url: PropTypes.string.isRequired,
										altText: PropTypes.string.isRequired
									}),
									headline: PropTypes.shape({
										count: PropTypes.string.isRequired,
										text: PropTypes.string.isRequired,
										message: PropTypes.string.isRequired
									}),
									link: PropTypes.shape({
										text: PropTypes.string.isRequired,
										href: PropTypes.string.isRequired,
										target: PropTypes.string
									})
								})),
								message: PropTypes.string,
								pendingMessage: PropTypes.shape({
									id: PropTypes.isRequired,
									headline: PropTypes.shape({
										count: PropTypes.string.isRequired,
										message: PropTypes.string.isRequired
									}),
									link: PropTypes.shape({
										text: PropTypes.string.isRequired,
										href: PropTypes.string.isRequired,
										target: PropTypes.string
									})
								})
							}),
							announcements: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark-green',
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								items: PropTypes.arrayOf(PropTypes.shape({
									id: PropTypes.any.isRequired,
									text: PropTypes.string.isRequired
								})),
								primaryButton: PropTypes.shape({
									text: PropTypes.string.isRequired,
									href: PropTypes.string,
									target: PropTypes.string
								}),
								message: PropTypes.string
							}),
							authorizedRepresentatives: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark-green',
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								name: PropTypes.string.isRequired,
								items: PropTypes.arrayOf(PropTypes.shape({
									id: PropTypes.string.isRequired,
									label: PropTypes.string.isRequired,
									text: PropTypes.string
								}))
							}),
							programs: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark-green',
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								items: PropTypes.arrayOf(PropTypes.shape({
									id: PropTypes.string.isRequired,
									programId: PropTypes.string,
									text: PropTypes.string.isRequired,
									tooltipLink: PropTypes.shape({
										text: PropTypes.string.isRequired,
										href: PropTypes.string.isRequired,
										target: PropTypes.string
									})
								})),
								primaryButton: PropTypes.shape({
									text: PropTypes.string.isRequired,
									href: PropTypes.string,
									target: PropTypes.string
								}),
								modal: PropTypes.shape({
									id: PropTypes.any,
									title: PropTypes.string,
									paragraph: PropTypes.string.isRequired,
									primaryButton: PropTypes.shape({
										id: PropTypes.any,
										text: PropTypes.string.isRequired,
										href: PropTypes.string,
										target: PropTypes.string
									}),
									closeLink: PropTypes.shape({
										image_url: PropTypes.string.isRequired,
										url: PropTypes.string.isRequired,
										altText: PropTypes.string.isRequired,
										title: PropTypes.string
									})
								})
							}),
							eligibility: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark-green',
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								paragraph: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								primaryButton: PropTypes.shape({
									text: PropTypes.string.isRequired,
									href: PropTypes.string,
									target: PropTypes.string
								})
							}),
							enrolled: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark-green',
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								paragraph: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								primaryButton: PropTypes.shape({
									text: PropTypes.string.isRequired,
									href: PropTypes.string,
									target: PropTypes.string
								})
							}),
							pendingRenewals: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark-green',
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string.isRequired
								}),
								headline: PropTypes.shape({
									text: PropTypes.string.isRequired
								}),
								message: PropTypes.string
							})
						}),
						inboxDocuments: PropTypes.shape({
							config: PropTypes.shape({
								theme: PropTypes.oneOf([
									'theme-background-dark',
									'theme-background-light',
									'theme-background-light-grey',
									'theme-background-grey',
									'theme-background-dark-grey'
								]),
								id: PropTypes.string,
								align: PropTypes.string,
								height: PropTypes.string,
								columns: PropTypes.string
							}),
							content: PropTypes.shape({
								sections: PropTypes.arrayOf(
									PropTypes.shape({
										config: PropTypes.shape({
											theme: PropTypes.oneOf([
												'theme-background-dark',
												'theme-background-light',
												'theme-background-light-grey',
												'theme-background-grey',
												'theme-background-dark-grey'
											]),
											id: PropTypes.string,
											align: PropTypes.string
										}),
										content: PropTypes.shape({
											headline: PropTypes.shape({
												text: PropTypes.string,
												iconDetails: PropTypes.shape({
													alt: PropTypes.string,
													title: PropTypes.string,
													url: PropTypes.string
												})
											}),
											paragraph: PropTypes.shape({
												text: PropTypes.string
											}),
											primaryButton: PropTypes.shape({
												href: PropTypes.string,
												id: PropTypes.string,
												target: PropTypes.string,
												text: PropTypes.string
											})
										})
									})
								)
							}),
							className: PropTypes.string
						})
					})
				})
			}),
			footer: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					align: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					])
				}).isRequired,
				content: PropTypes.shape({
					mainContent: PropTypes.shape({
						textAlign: PropTypes.string,
						headline: PropTypes.shape({
							text: PropTypes.string.isRequired
						}).isRequired,
						text: PropTypes.string.isRequired
					}).isRequired,
					contactDetails: PropTypes.shape({
						textAlign: PropTypes.string,
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								iconDetails: PropTypes.shape({
									url: PropTypes.string.isRequired,
									altText: PropTypes.string,
									title: PropTypes.string
								}),
								target: PropTypes.string,
								href: PropTypes.string.isRequired
							})
						).isRequired
					}).isRequired,
					policyLinks: PropTypes.shape({
						textAlign: PropTypes.string,
						items: PropTypes.arrayOf(
							PropTypes.shape({
								id: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								href: PropTypes.string.isRequired,
								target: PropTypes.string
							})
						).isRequired
					}).isRequired,
					copyright: PropTypes.shape({
						textAlign: PropTypes.string,
						text: PropTypes.string.isRequired
					}).isRequired
				}).isRequired,
				className: PropTypes.string
			})
		})
	})
};

export default connect(mapStateToProps, mapDispatchToProps)(UserDashboard);