import React, { Component } from 'react';
import DashboardPlanProviderStepperComponent from '../../components/dashboardPlanProvider/DashboardPlanProviderStepperComponent';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import {
  fetchPlanProviderDashboardData, setDashboardBannerTextData
} from '../../actions/planProviderDashboard/planProviderDashboardAction';
import ReactAux from '../../hoc/reactAux/reactAux';
import Storage from '../../utils/storage';
import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import Loader from '../../components/loader/loader';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import Dashboard from '../../components/dashboard/dashboard';
import {onSetMenuTabIdExt} from '../../containers/commonMethods';
import { storeCurrentTabIds, resetAllSelectedMemberData } from '../../actions/planProviderDashboard/planProviderDashboardAction';
class DashboardPlanProviderStepperContent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tabId: 'planSelection',
      selectedMenu: 'planSelection',
      showVideo: false,
      langChanged: true,
      langCode: Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : 'en'
    };
  }

  componentDidMount() {
    this.fetchPlanProviderDashboardJson();
  }

  // Fetch Json Data
  fetchPlanProviderDashboardJson = () => {
    // Fetch and Store JSON DATA
    if (Storage.getItem('defaultLangCode')) {
      this.props.fetchPlanProviderDashboardData(
        Storage.getItem('defaultLangCode')
      );
    } else {
      this.props.fetchPlanProviderDashboardData();
    }
  }
  
  onSetMenuTabId = tabId => {
    this.props.storeCurrentTabIds([0, 0, 0])
		this.props.resetAllSelectedMemberData();
    onSetMenuTabIdExt(tabId, this.props).then(res => {
    this.setState(res);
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

  fetchDashboardData = languageOption => {
    this.props.fetchPlanProviderDashboardData(languageOption.value).then(() => {
      this.setBannerTextOnLangChange(this.props);
    });
    this.setState({ langChanged: false });
  };

  setBannerTextOnLangChange = props => {
    const menues = props.planProviderDashboardJson.content.planProviderDashboard.content.menu;
    const menu = menues.filter(item => {
      return this.state.selectedMenu === item.tabId;
    });
    props.setDashboardBannerTextData({
      headline: menu[0].bannerText,
      text: ""
    });
  };

  render() {
    if (this.state.error)
      throw this.state.error;
    const {
      planProviderDashboardJson,
      loading,
      error
    } = this.props;
    
    return (
      <ReactAux>
        {!loading && planProviderDashboardJson ?
          <React.Fragment>
            {error ? <ErrorMessage text={error} /> :
              <React.Fragment>
                {planProviderDashboardJson && planProviderDashboardJson.content &&
                  planProviderDashboardJson.content.header ?
                  <Header
                    {...planProviderDashboardJson
                      .content.header}
                    onLanguageChange=
                    {this.fetchDashboardData} />
                  : ''
                }
                {planProviderDashboardJson && planProviderDashboardJson.content &&
								planProviderDashboardJson.content.banner ?
								<Banner
									{...planProviderDashboardJson
										.content.banner} /> : ''
                }
                {planProviderDashboardJson && planProviderDashboardJson.content &&
								planProviderDashboardJson.content.planProviderDashboard &&
								planProviderDashboardJson.content.planProviderDashboard.content &&
								planProviderDashboardJson.content.planProviderDashboard.content.menu &&
								<Dashboard
									tabId={this.state.tabId}
									selectedMenu={this.state.selectedMenu}
									onSetMenuTabId={this.onSetMenuTabId}
									onSetSubMenuTabId={this.onSetSubMenuTabId} 
									{...planProviderDashboardJson
										.content.planProviderDashboard}
									onShowVideo={this.onShowVideo}
									onHideVideo={this.onHideVideo}
									showVideo={this.state.showVideo}>
									 <DashboardPlanProviderStepperComponent content={planProviderDashboardJson
										.content.planProviderDashboard} /> 
								</Dashboard>
              }
                {planProviderDashboardJson && planProviderDashboardJson.content &&
								planProviderDashboardJson.content.footer ?
								<Footer
									{...planProviderDashboardJson
										.content.footer} /> : ''
							  }
              </React.Fragment>
            }
          </React.Fragment>
        : <Loader />
      }
      </ReactAux >
    );
  }
}
const mapStateToProps = state => {
  return {
    planProviderDashboardJson: state.planProviderReducer.planProviderDashboardJsonData.planProviderData,
    
    loading: state.planProviderReducer.loading,
    error: state.planProviderReducer.error
  }
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
  {
    fetchPlanProviderDashboardData,
    setDashboardBannerTextData,
    storeCurrentTabIds,
		resetAllSelectedMemberData,
  },
  dispatch
);
export default connect(mapStateToProps, mapDispatchToProps)(DashboardPlanProviderStepperContent)