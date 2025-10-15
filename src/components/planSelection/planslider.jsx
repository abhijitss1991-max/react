import React from 'react';
import  './slider.css';
import PlanCard from './planCard.jsx';
import { connect } from 'react-redux';

//var plans = 
   

class planSlider extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        plans: [],
        allChecked: [],
        fadedleft: true,
        fadedright: false,
        start: 0,
        finish: 3,
        showActive: false,
        testDemo: [],
        activeCompareButton: true,
        updatedCheckBox: [],
        screenWidth: null,
        activePlanID: 0,
        providerPlanArrayLength: 0,
        rightDisabled: false,
        leftDisabled: true
      }
      this.getSelectedPlan = this.getSelectedPlan.bind(this);
      this.handleAccordionCallback = this.handleAccordionCallback.bind(this);
      this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
    }

    componentDidMount() {
      this.sortedPlan();
      if(this.props.storedSelectedPlan!== undefined){
        this.setState({selectedPlanId: this.props.storedSelectedPlan.storePlan})
      }      
      window.addEventListener("resize", this.updateWindowDimensions());
    };
    
    sortedPlan(){ 
      let allPlanDetailsState = this.props.allPlanDetails.planDetailsData.plans;
      let providerPlanName = [];
      let updatedPlanDetails = [];
      if(this.props.providerPlan !== undefined){
        if(this.props.providerPlan.length === 0){        
          this.setState({plans: allPlanDetailsState});
        }
        else{        
          this.props.providerPlan.map((arrayItem, index) => { 
            providerPlanName.push(arrayItem.PlanName.toLowerCase());
          });         
         
          allPlanDetailsState.map((planItem, index) => { 
            providerPlanName.map((providerPlanNameItem, index) =>{
              if(providerPlanNameItem.includes(planItem.planName.toLowerCase()) === true){
                updatedPlanDetails.push(planItem);
              }
            });
          });
          
          this.setState({plans: updatedPlanDetails});        
          this.setState({providerPlanArrayLength: updatedPlanDetails.length});
          if (updatedPlanDetails.length <= 3) {
            this.setState({
              fadedright: true
            });
          } else {
            this.setState({
              fadedright: false
            });
          }
        } 
      }else{
        this.setState({plans: allPlanDetailsState});
      }
     
    }
    componentWillUnmount() {
      window.removeEventListener("resize", this.updateWindowDimensions)
    }
  
  updateWindowDimensions() {
    if (window.innerWidth <= 768) {
      this.setState({ finish: 1 });    
    }
    else if(window.innerWidth <= 1024 && window.innerWidth >= 768) {
      this.setState({ finish: 2 }); 
    }
  }
	/* istanbul ignore next */
    leftClick() {
      let start = this.state.start;
      let finish = this.state.finish;
        if (start > 0 && finish > 0) {
          this.setState({
            start: start - 1,
            finish: finish - 1,
          });
          this.setState({
            fadedleft: true
          });
        } else {
          this.setState({
            fadedleft: false
          });
        }
        this.setState({
          fadedright: false
        })
    }
    	/* istanbul ignore next */
    rightClick() {
      let start = this.state.start;
      let finish = this.state.finish;
      if (finish < this.state.plans.length ) {
        this.setState({
          start: start + 1,
          finish: finish + 1
        });
        this.setState({
          fadedright: true
        });
      } else {
        this.setState({
          fadedright: false
        });
      }
      
      this.setState({
        fadedleft: false
      });
    }
   /* istanbul ignore next */
    getSelectedPlan (selectedCardId){ 
      let tempArray = []; 
      tempArray = this.state.allChecked;
      if(selectedCardId[1] === true ){
        tempArray.push(parseInt(selectedCardId[0]));
      }
      else if(selectedCardId[1] === false ){
        tempArray.splice(tempArray.indexOf(parseInt(selectedCardId[0])),1);
      }  
      let filterArray = tempArray.filter((e,i)=> tempArray.indexOf(e) >= i);
      this.setState({allChecked: filterArray});  
      if( this.state.plans.length > 2){
        if( this.state.allChecked.length === 2 || this.state.allChecked.length === 3){
          this.setState({activeCompareButton: false});
        }else{
          this.setState({activeCompareButton: true});
        }
      }else{
        this.setState({activeCompareButton: true});
      }
    }
    	
    comparison(){           
      let selectedPlan = [];
      let unSelectedPlan = [];
      this.state.plans.map((arrayItem, index) => { 
        if ( this.state.allChecked.indexOf(parseInt(arrayItem.planId)) !== -1 ){          
          selectedPlan.push( arrayItem);
        }
        else{          
          unSelectedPlan.push( arrayItem);
        }
      });
      let sortedPlan = selectedPlan.concat(unSelectedPlan);      
      this.setState({ plans: sortedPlan });  
      this.leftClick();
    }  
     /* istanbul ignore next */
    handleAccordionCallback(selectedAccordion){
      // this.setState(prevState => ({
      //   showActive: !prevState.showActive
      // }));
      this.setState({ showActive: !selectedAccordion });  
    }
    setSelectedPlaId = (planId) =>{
      this.setState({selectedPlanId: planId})
    }

    setActivePlan(planId){
      this.setState({ activePlanID: 4 });  
    }
    render() {
     
      var startindex = this.state.start;
      var finishindex = this.state.finish;
      const fadedleft = this.state.fadedleft ? "arrow-left faded-left" : "arrow-left";
      const fadedright = this.state.fadedright ? "arrow-right faded-right" : "arrow-right";
      return (
        <>
        <div className="mb-3 mb-lg-0 d-flex col-lg-12 custom-compare-button-section custom-title-section  custom-benefits-button"> 
          <p className="headline">{this.props.compareButtonLabel && this.props.compareButtonLabel.compareTitle}</p>
          <button id="comparison" type="button"  disabled={this.state.activeCompareButton}  onClick = {this.comparison.bind(this)} className={this.props.compareButtonLabel && this.props.compareButtonLabel.className}>{this.props.compareButtonLabel && this.props.compareButtonLabel.text}</button>                            
      </div>
          <div className="slideshow row ">
            <div className={fadedleft} onClick={this.leftClick.bind(this)}></div>
            {
              
              this.state.plans && this.state.plans.slice(startindex, finishindex).map((plan, index) => {
                  return (                        
                        <div className=" col-lg-4 col-md-6 custom-single-card">
                          <PlanCard selectedPlanId = {this.state.selectedPlanId} setSelectedPlaId = {this.setSelectedPlaId} plans = {plan}  labels = {this.props.carouselLabel} selectButtonLabel = {this.props.selectButtonLabel} key = {plan.id} getSelectedPlan = {this.getSelectedPlan} activeClass = {this.state.showActive} parentCallback = {this.handleAccordionCallback}  benifitsList ={ this.props.benifits} checkedCard = {this.state.allChecked} compareButtonLabel = {this.props.compareButtonLabel && this.props.compareButtonLabel.text} index = {index} demotest = {this.state.testDemo}/>
                        </div>  
                  ) 
              }) 
            }
            <div className={fadedright}  onClick={this.rightClick.bind(this)}></div>
          </div>
          </>
      )
    }
  };
  const mapStateToProps = state => {
    return {
        //for plan selection
    
    allPlanDetails: state.planSelectionReducer.planDetailsData,
    storedSelectedPlan:state.planSelectionReducer.storePlan,
    
    }
  };
  
  
export default connect(mapStateToProps)(planSlider);