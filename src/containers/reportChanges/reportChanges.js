import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import htmlToReact from 'html-to-react';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import Dashboard from '../../components/dashboard/dashboard';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';
import { onSetMenuTabIdExt } from '../commonMethods';
import DashboardReportChangesContent from '../../components/dashboardReportChangesContent/dashboardReportChangesContent';


import {
	fetchUserReportChangesData/* , setDashboardBannerTextData */
} from '../../actions/reportChanges/reportChangesActions';

import Storage from '../../utils/storage';

class ReportChanges extends Component {
	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();

		this.state = {
			tabId: 'reportChanges',
			selectedMenu: 'reportChanges',
            reportChangesData: {},
			hasOpenReportChangePopup: props.location.state && props.location.state.hasOpenReportChangePopup,
			isResourceLink: props.location.state && props.location.state.isResourceLink
		};
	}
	onSetMenuTabId = tabId => {
		onSetMenuTabIdExt(tabId, this.props);
		/* if (tabId == 'home') {
			this.props.history.push('/user/dashboard');
		} */
	};

	fetchDashboardData = languageOption => {
		this.props.fetchUserReportChangesData(languageOption.value).then((report) => {
			this.setState({reportChangesData : report});
			this.setBannerTextOnLangChange(this.props);
		});
		this.setState({ langChanged: true });
	};
	setBannerTextOnLangChange = props => {
		const menues = props.userReportChangesData.content.dashboard.content.menu;
		const menu = menues.filter(item => {
			return this.state.selectedMenu === item.tabId;
		});
		/* props.setDashboardBannerTextData({
			headline: menu[0].bannerText,
			text: ""
		}); */
	};

	componentDidMount() {
		let defaultLangCode = Storage.getItem('defaultLangCode');
        if (defaultLangCode) {
            this.props.fetchUserReportChangesData(defaultLangCode).then((report) => {
				//this.setBannerTextOnLangChange(this.props);
				this.setState({reportChangesData : report});
            });
        } else {
            this.props.fetchUserReportChangesData().then((report) => {
				//this.setBannerTextOnLangChange(this.props);
                this.setState({reportChangesData : report});
            });
		}
	}

	renderComponents() {
		switch (this.state.tabId) {
			case 'reportChanges':
				return <DashboardReportChangesContent {...this.state.reportChangesData &&
                    this.state.reportChangesData.content.dashboard
                    .content.pages.reportChanges}
					htmlToReactParser={this.htmlToReactParser} 
					hasOpenReportChangePopup={this.state.hasOpenReportChangePopup}
					isResourceLink={this.state.isResourceLink}/>;
			default:
				return null;
		}
	}

	render() {
		const {
			userReportChangesData,
			loading,
			error
		} = this.props;
		return (
			<ReactAux>
				{loading ? <Loader /> :
					<React.Fragment>
						{userReportChangesData && userReportChangesData.content &&
								userReportChangesData.content.header ?
								<Header
									{...userReportChangesData
										.content.header}
									onLanguageChange=
									{this.fetchDashboardData} />
								: ''
							}

							{userReportChangesData && userReportChangesData.content &&
								userReportChangesData.content.banner ?
								<Banner
									{...userReportChangesData
										.content.banner} /> : ''
							}
							{userReportChangesData && userReportChangesData.content &&
								userReportChangesData.content.dashboard &&
								userReportChangesData.content.dashboard.content &&
								userReportChangesData.content.dashboard.content.menu &&
								<Dashboard
									tabId={this.state.tabId}
									selectedMenu={this.state.selectedMenu}
									selectedSubMenu={this.state.selectedSubMenu}
									onSetMenuTabId={this.onSetMenuTabId}
									onSetSubMenuTabId={this.onSetSubMenuTabId}
									{...userReportChangesData
										.content.dashboard}
									onShowVideo={this.onShowVideo}
									onHideVideo={this.onHideVideo}
									showVideo={this.state.showVideo}>
								
									{this.state.reportChangesData &&
									this.state.reportChangesData.content && this.state.reportChangesData.content.dashboard && this.renderComponents()}
									</Dashboard>
							}
							{userReportChangesData && userReportChangesData.content &&
								userReportChangesData.content.footer ?
								<Footer
									{...userReportChangesData
										.content.footer} /> : ''
							}
					</React.Fragment>
				}
			</ReactAux>
		);
	}
}

const mapStateToProps = state => ({
		userReportChangesData : state.reportChangesReducer.userReportChangesData.userReportChangesData,
})

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchUserReportChangesData/* ,
		setDashboardBannerTextData */
	},
	dispatch
);

export default connect(mapStateToProps, mapDispatchToProps)(ReportChanges);
