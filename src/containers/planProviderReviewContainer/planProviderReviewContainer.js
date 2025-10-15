/*planProviderReviewContainer */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import {
  fetchPlanProviderReviewJsonData,
  submitPlanAndProviderSelectionAction
} from '../../actions/planProviderReview/planProviderReviewAction';
import { resetAllSelectedMemberData } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import { resetPlanData } from '../../actions/planSelection/plansAndProviderActions';
import { resetProviderData } from '../../actions/selectProvider/selectProviderActions';
import Storage from '../../utils/storage';
import Loader from '../../components/loader/loader';
import ReactAux from '../../hoc/reactAux/reactAux';
import PlanProviderReviewComponent from '../../components/planProviderReviewComponent/planProviderReviewComponent';
import { storeSelectedBenifitId } from '../../actions/planAndProviderSearch/planAndProviderSearchActions';

class PlanProviderReviewContainer extends Component {
  constructor(props) {
    super(props);

    this.state = {
      planProviderDashboardJsonData: {},
      selectedPlanProviderData:{}
    };
  }

  handleStepClick = (id,previousStep, nextStep) => {
    this.props.handleStep(id,previousStep, nextStep);
  }

  submitPlanAndProviderSelection = () => {
    
    let finalPlanProviderData = [];
    this.state.selectedPlanProviderData.map((item, index) =>{
      let data ={
        "benefitsId":item.beneFitsId,
        "planInfo":item.plan,
        "providerInfo":item.provider,
        "planAndProviderSelection": "Yes"
      }
      finalPlanProviderData.push(data);
    })
    
    this.props.submitPlanAndProviderSelectionAction(finalPlanProviderData).then(data => {
            
      this.props.resetAllSelectedMemberData();
      this.props.resetProviderData();
      this.props.resetPlanData();
      this.props.handleStep(0,0,0);
    }); 
    
  }

  componentDidMount() {
    this.fetchPlanProviderDashboardJson();  
    this.props.storeSelectedBenifitId(undefined)  
    window.scrollTo(400, 400);
  }

  fetchPlanProviderDashboardJson = () => {
    // Fetch and Store JSON DATA
    if (Storage.getItem('defaultLangCode')) {
      this.props.fetchPlanProviderReviewJsonData(
        Storage.getItem('defaultLangCode')
      ).then(() => {
        this.setState({ planProviderDashboardJsonData: this.props.planProviderDashboardJson });
        this.setState({selectedPlanProviderData: JSON.parse(JSON.stringify(this.props.selectedPlanProvider))});
      });
    } else {
      this.props.fetchPlanProviderReviewJsonData().then(() => {
        this.setState({ planProviderDashboardJsonData: this.props.planProviderDashboardJson });
        this.setState({selectedPlanProviderData: JSON.parse(JSON.stringify(this.props.selectedPlanProvider))});
      });
    
    }
  }

  render() {

    const {
      loading,
      error
    } = this.props;
    
    return (
      <ReactAux>
        {loading ? (
          <Loader />
        ) : (
            <React.Fragment>
              <PlanProviderReviewComponent 
              handleStep = {this.handleStepClick}
              lastStep={this.props.lastStep}
              currentStep={this.props.currentStep}
              nextStepVal = {this.props.nextStepVal}
              setTabData={this.props.setTabData} 
              reviewChangeScreen = {this.state.planProviderDashboardJsonData}
              approvedHealthCareData = {this.props.approvedHealthCareData} 
              submitDataStatus = {() => this.submitPlanAndProviderSelection()} />
            </React.Fragment>
          )}
      </ReactAux>
    );
  }
}
const mapStateToProps = state => {
  return {
    planProviderDashboardJson: state.planProviderReviewReducer.planProviderReviewJsonData,
    approvedHealthCareData: state.planProviderReducer.helthcareBenefitsData,
    selectedPlanProvider: state.planProviderReducer.benefitsForPlanAndProviderSelection,
    loading: state.planProviderReviewReducer.loading,
    error: state.planProviderReviewReducer.error
  }
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
  {
    fetchPlanProviderReviewJsonData,
    submitPlanAndProviderSelectionAction,
    resetAllSelectedMemberData,
    resetProviderData,
    resetPlanData,
    storeSelectedBenifitId
  },
  dispatch
);
export default connect(mapStateToProps, mapDispatchToProps)(PlanProviderReviewContainer)