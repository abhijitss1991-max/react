import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import PlanSelectionComponent from  "../../components/planSelection/planSelectionComponent";
import {getPlanSelectionData} from '../../actions/planSelection/plansAndProviderActions';
import {getPlanData, resetPlanDetails} from '../../actions/planSelection/plansDetailsAction';
import Storage from '../../utils/storage';
import Loader from '../../components/loader/loader';
import ReactAux from '../../hoc/reactAux/reactAux';

class PlanSelectionContent extends Component {

  constructor(props) {
    super(props);

    this.state ={
			tabId: 'planSelection',
      selectedMenu: 'planSelection',
      planSelectionData: {},
      plans: []
    };
  }
  
  componentDidMount() {
    window.scrollTo({
      top: 200, 
      behavior: 'smooth'
    });

   
    if (Storage.getItem('defaultLangCode')) {
      this.props.getPlanSelectionData(Storage.getItem('defaultLangCode')
      ).then(() => {
        this.fetchPlanSelectionJson()
      });
      /***plan */
      //this.props.resetPlanDetails();
      this.props.getPlanData(Storage.getItem('defaultLangCode'))
      .then(() => {
        this.fetchPlanDetailsJson()
      });
      
    } else {
      this.props.getPlanSelectionData().then(() => {
        this.fetchPlanSelectionJson()
      });
      /**plan*/
      this.props.getPlanData().then(() => {
        this.fetchPlanDetailsJson()
      });
      
    }
   
   
   
  }
  
  
  fetchPlanSelectionJson = () => {
     this.setState({planSelectionData: this.props.planSelectionData.planSelectionData}); 
  } 
  fetchPlanDetailsJson = () => {
    let plansData = this.props.plans.planDetailsData.plans;
    this.setState({plans: plansData});   
  }

  handleBtnClick = (id, previousStep, nextStep) => {
   
    this.props.handleStep(id,previousStep, nextStep);
  }

  render() {
    const {
      planSelectionData, plans
      
  } = this.state;
    return (
      <>      
      <React.Fragment>
      <PlanSelectionComponent 
        planSelection= {planSelectionData}
        plans = {this.state.plans} 
        handleStep={this.handleBtnClick}
        lastStep={this.props.lastStep}
        currentStep={this.props.currentStep}
        nextStepVal={this.props.nextStepVal}
        selectedData={this.props.selectedData}  
        />
   </React.Fragment>
        </>
    );
  }
}

const mapStateToProps = state => {
  return {
    	//for plan selection
  planSelectionData: state.planSelectionReducer.planSelectionData,
  plans: state.planSelectionReducer.planDetailsData,
	loading: state.planSelectionReducer.loading,
	error: state.planSelectionReducer.error
  }
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
  {
    getPlanSelectionData,
    getPlanData,
    resetPlanDetails
  },
  dispatch
);
export default connect(mapStateToProps, mapDispatchToProps)(PlanSelectionContent)
