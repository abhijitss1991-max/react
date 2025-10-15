import React, { Component } from 'react';
import { connect, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import htmlToReact from 'html-to-react';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import Dashboard from '../../components/dashboard/dashboard';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';
import DashboardInboxDocumentsContent from '../../components/dashboardInboxDocumentsContent/dashboardInboxDocumentsContent';
import DashboardInboxNotificationContent from '../../components/dashboardInboxNotificationContent/dashboardInboxNotificationContent';
import DashboardMyBenefitsHealthCareContent from "../../components/dashboardMyBenefitsComponent/dashboardMyBenefitsHealthCareContent";
import DashboardMyBenefitsTanfContent from "../../components/dashboardMyBenefitsComponent/dashboardMyBenefitsTanfContent";
import DashboardMyBenefitsSnapContent from "../../components/dashboardMyBenefitsComponent/dashboardMyBenefitsSnapContent";
import DashboardMyBenefitsLiHeapContent from "../../components/dashboardMyBenefitsComponent/dashboardMyBenefitsLiheapContent";
import { fetchUserDashboardData, 
	setDashboardBannerTextData } from '../../actions/userDashboard/userDashboardActions';
import {loadNotificationListPage} from '../../actions/dashboardNotificationList/dashboardNotificationListActions';
import {onSetMenuTabIdExt} from '../../containers/commonMethods';
import Storage from '../../utils/storage';
import CustomModal from '../../components/modal/customModal';

class DashboardMyBenefits extends Component {
	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();

		var tabId = '';
		var selectedMenu = '';
		var selectedSubMenu = '';
		if(props.location.state && props.location.state.menuItem === 'myBenefits'){
			tabId = 'healthcare';
            selectedMenu = 'myBenefits';
            selectedSubMenu = 'healthcare';
		}else if(props.location.state && props.location.state.menuItem === 'inbox'){
			tabId = 'notifications';
            selectedMenu = 'inbox';
            selectedSubMenu = 'notifications';
		}else if(props.location.state && props.location.state.menuItem === 'myDocuments'){
			tabId = 'myDocuments';
            selectedMenu = 'inbox';
            selectedSubMenu = 'myDocuments';
		}else{
			let path = window.location.pathname.replace('/consumer/user/', '')
			if(path==="my-benefits"){
				tabId = 'healthcare';
				selectedMenu = 'myBenefits';
				selectedSubMenu = 'healthcare';
			}else if(path==="dashboard-inbox"){
				tabId = 'notifications';
				selectedMenu = 'inbox';
				selectedSubMenu = 'notifications';
			}
		} 


		this.state = {
            hasReportLinkOpen: false,
            isPopupOpen : true,
            applicationType : '',
			tabId: tabId,
            selectedMenu: selectedMenu,
            selectedSubMenu: selectedSubMenu,
			showVideo: false,
			langChanged: true,
			notificationLangData: null,
			langCode: Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : 'en'

		};
    }

    
    onToggleDataModal = () => {
		this.setState({ isPopupOpen: false});
	}

	fetchDashboardData = languageOption => {
		this.props.fetchUserDashboardData(languageOption.value).then(() => {
			this.setBannerTextOnLangChange(this.props);
		});
		this.setState({ langChanged: false, langCode: languageOption.value });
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
				/* if (subMenu) {
					this.props.setDashboardBannerTextData({
						headline: subMenu.bannerText,
						text: ''
					});
					this.props.toggleDashboardHeaderLinkData(
						subMenu.showHeaderLinks
					);
				} */
			}
		}

		this.setState({
			tabId: tabId,
			selectedSubMenu: tabId
		});
	}
	 onSetMenuTabId = tabId => {
			onSetMenuTabIdExt(tabId, this.props).then(res => {
				this.setState(res);
			});
    };
    
	componentDidMount() {
        let defaultLangCode = Storage.getItem('defaultLangCode');
        if (defaultLangCode) {
			this.props.fetchUserDashboardData(defaultLangCode)
				.then(() => {
					this.setBannerTextOnLangChange(this.props);
					this.onSetMenuTabId(this.state.tabId);
				});
		} else {
			this.props.fetchUserDashboardData()
				.then(() => {
					this.setBannerTextOnLangChange(this.props);
					this.onSetMenuTabId(this.state.tabId);
				});
			}
	}

	renderComponents() {
		switch (this.state.tabId) {
			case "healthcare":
				return (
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
						langCode = {this.state.langCode}
					/>
				);
			case "snap":
				return (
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
						langCode = {this.state.langCode}
					/>
				);
			case "tanf":
				return (
					this.props.userDashboardData &&
					this.props.userDashboardData.content &&
					this.props.userDashboardData.content.dashboard &&
					this.props.userDashboardData.content.dashboard.content &&
					this.props.userDashboardData.content.dashboard.content.pages &&
					this.props.userDashboardData.content.dashboard.content.pages
						.myBenefitsHealthCare && <DashboardMyBenefitsTanfContent
						{...this.props.userDashboardData.content.dashboard.content.pages
							.myBenefitsHealthCare}
						htmlToReactParser={this.htmlToReactParser}
						{...this.props}
						setTabData={(tabName) => { this.onSetMenuTabId(tabName) }}
						langCode = {this.state.langCode}
					/>
				);
				case "liheap":
				return (
					this.props.userDashboardData &&
					this.props.userDashboardData.content &&
					this.props.userDashboardData.content.dashboard &&
					this.props.userDashboardData.content.dashboard.content &&
					this.props.userDashboardData.content.dashboard.content.pages &&
					this.props.userDashboardData.content.dashboard.content.pages
						.myBenefitsHealthCare && <DashboardMyBenefitsLiHeapContent
						{...this.props.userDashboardData.content.dashboard.content.pages
							.myBenefitsHealthCare}
						htmlToReactParser={this.htmlToReactParser}
						{...this.props}
						setTabData={(tabName) => { this.onSetMenuTabId(tabName) }}
						langCode = {this.state.langCode}
					/>
				);
			case 'myDocuments':
				return this.props
					.userDashboardData.content.dashboard
					.content.pages.inboxDocuments && <DashboardInboxDocumentsContent {...this.props
						.userDashboardData.content.dashboard
						.content.pages.inboxDocuments}
						htmlToReactParser={this.htmlToReactParser} 
						langCode = {this.state.langCode}/>;
			case 'notifications':
				return <DashboardInboxNotificationContent 
					//langContent = {this.state.notificationLangData}
					htmlToReactParser={this.htmlToReactParser}
					backToInbox={this.state.langChanged}
					langCode = {this.state.langCode}
				/>;
			default:
				return null;
		}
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

	render() {
		const {
			userDashboardData,
			loading,
			error
		} = this.props;
		return (
			<ReactAux>
				{loading ? <Loader /> :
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
									>
								
                                    {this.renderComponents()}
								</Dashboard>
							}
							{this.state.hasReportLinkOpen ? <CustomModal
								paragraph=""
								title={this.state.applicationType === "ReportAChange" ? userDashboardData.content.dashboard && 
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
			</ReactAux>
		);
	}
}

const mapStateToProps = state => ({
    userDashboardData: state.userDashboardReducer.userDashboardData.userDashboardData,
})

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchUserDashboardData,
		setDashboardBannerTextData,
		loadNotificationListPage,
	},
	dispatch
);

export default connect(mapStateToProps, mapDispatchToProps)(DashboardMyBenefits);
