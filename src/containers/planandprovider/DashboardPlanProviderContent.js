import React, { Component } from 'react';
import DashboardPlanProvider from '../../components/dashboardPlanProvider/dashboardPlanProvider'
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import { 
  fetchPlanProviderDashboardData,
  fetchHealthcareBenefitsData
} from '../../actions/planProviderDashboard/planProviderDashboardAction';
import Storage from '../../utils/storage';
import Loader from '../../components/loader/loader';
import ReactAux from '../../hoc/reactAux/reactAux';
import { resetAllSelectedMemberData } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import { resetPlanData } from '../../actions/planSelection/plansAndProviderActions';
import { resetProviderData, storeSelectedProviderData } from '../../actions/selectProvider/selectProviderActions';
import { resetPlanAndProviderData } from '../../actions/planAndProviderSearch/planAndProviderSearchActions';
import {getSelectedBenefitsData, getStoreSelectedBenefitsID, getDisplaySlider} from '../../actions/planSelection/plansAndProviderActions';
import { getSelectedPlan } from '../../actions/planSelection/plansAndProviderActions';
import { storeSelectedBenifitId } from '../../actions/planAndProviderSearch/planAndProviderSearchActions';
import BenefitsServiceActions from "../../actions/benefitsDashboard/benefitsDashboardActions";
class DashboardPlanProviderContent extends Component {

  constructor(props) {
    super(props);

    this.state = {
      planProviderDashboardJsonData: {},
      healthcareBenefitsData: [],
      selectedMemberData:[]
    };
    
  }

  componentDidMount() {
    //this.fetchPlanProviderDashboardJson();
    this.fetchHealthcareBenefits();
    //this.props.resetAllSelectedMemberData();
     this.props.resetProviderData();
      this.props.resetPlanAndProviderData(undefined);
      this.props.storeSelectedProviderData(undefined) 
     // this.props.resetPlanData();
     //Plan Selection function 
     this.props.getSelectedBenefitsData(undefined);
     this.props.getSelectedPlan(undefined);
     this.props.getStoreSelectedBenefitsID(undefined);
     this.props.getDisplaySlider(undefined);
     this.props.storeSelectedBenifitId(undefined)
  }

  fetchPlanProviderDashboardJson = () => {
    // Fetch and Store JSON DATA
    /* if (Storage.getItem('defaultLangCode')) {
      this.props.fetchPlanProviderDashboardData(
        Storage.getItem('defaultLangCode')
      ).then(() => {
        this.setState({ planProviderDashboardJsonData: this.props.planProviderDashboardJson });
      });
    } else {
      this.props.fetchPlanProviderDashboardData().then(() => {
        this.setState({ planProviderDashboardJsonData: this.props.planProviderDashboardJson });
      });
    } */
  }
  
  fetchHealthcareBenefits = () => {
    this.props.fetchHealthcareBenefitsData().then(() => {
      this.setState({ healthcareBenefitsData : this.props.approvedBenefitsData.benefitsForPlanAndProviderSelection });
      this.setState({ selectedMemberData:  this.props.benefitsForPlanAndProviderSelection})
    });
  }

  hadleStepClick = (id, previousStep, nextStep) => {
    this.props.handleStep(id,previousStep, nextStep);
  }

  render() {
    const {
      loading,
      error,
      planProviderDashboardJson 
    } = this.props;
        
    return (
      <ReactAux>
        {loading ? (
          <Loader />
        ) : (
        this.props.approvedBenefitsData && this.props.approvedBenefitsData.length === 0 ?
        (  
          <React.Fragment>
            <DataNotFound
          text={planProviderDashboardJson && planProviderDashboardJson.content && planProviderDashboardJson.content.planProviderDashboard && planProviderDashboardJson.content.planProviderDashboard.content && planProviderDashboardJson.content.planProviderDashboard.content.errorMessage && planProviderDashboardJson.content.planProviderDashboard.content.errorMessage.MSG002}
          variant="info"
        />
        </React.Fragment>
        ) :
        (
        <React.Fragment>
            <DashboardPlanProvider 
            handleStep = {this.hadleStepClick}
            setTabData={this.props.setTabData} 
            //jsonData={jsonData}
            //{...this.state.planProviderDashboardJsonData}
            planProviderData = {this.props.planProviderDashboardJson.planProviderData.content.planProviderDashboard.content}
            healthcareBenefitsData = {this.state.healthcareBenefitsData}
            selectedHealthcareBenefits = {this.state.selectedMemberData}
            />
        </React.Fragment>
      )
       )}
      </ReactAux>
    );
  }
}

const mapStateToProps = state => {
  return {
    planProviderDashboardJson: state.planProviderReducer.planProviderDashboardJsonData, 
    approvedBenefitsData: state.planProviderReducer.helthcareBenefitsData,
    benefitsForPlanAndProviderSelection: state.planProviderReducer.benefitsForPlanAndProviderSelection,
    loading: state.planProviderReducer.loading,
    error: state.planProviderReducer.error,
    benefitsHealthCareList: state.benefitsReducer.benefitsHealthCareList.activeBenefits
  }
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
  {
    fetchPlanProviderDashboardData,
    fetchHealthcareBenefitsData,
    BenefitsServiceActions,
    resetAllSelectedMemberData,
    resetProviderData,
    resetPlanData,
    resetPlanAndProviderData,
    getSelectedBenefitsData,
    getSelectedPlan,
    getStoreSelectedBenefitsID,
    getDisplaySlider,
    storeSelectedProviderData,
    storeSelectedBenifitId
  },
  dispatch
);
export default connect(mapStateToProps, mapDispatchToProps)(DashboardPlanProviderContent)
