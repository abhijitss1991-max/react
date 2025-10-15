import React from 'react';
import {  useSelector, useDispatch } from "react-redux";
import { withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import './planSelectionComponent.css';
import PlansMemeber from './plansMember';
import PlansBenefits from'./plansBenefits';
import PlanSlider from './planslider';
import { Button } from "react-bootstrap";
import { isCompletionStatement } from '@babel/types';
import {getSelectedBenefitsData, getSelectedPlan, getStoreSelectedBenefitsID, getDisplaySlider} from '../../actions/planSelection/plansAndProviderActions';
import CommonButtonRenderer from '../dashboardMyBenefitsComponent/commonButtonRenderer';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill'

const planSelectionComponent = (props) => {
    const [displayCarousel , setDisplayCarousel] = useState(false);
    const {lastStep, currentStep, nextStepVal} = props;
    const [selectedBenifits, setSelectedBenifits] = useState([]);
    const [storeProviderSelectedPlan, setStoreProviderSelectedPlan] = useState([]);
    
    const [benefitsID, setBenefitsID] = useState([]);
    const [viewDetailsButtonDisabled, setViewDetailsButtonDisabled] = useState(true);
    const [planData, setPlanData] = useState([]);
    const [getBenefitsAsPerId, setGetBenefitsAsPerId] =  useState([]);
    const dispatch = useDispatch();
   const selectedBenefitsState  = useSelector(state => state.planSelectionReducer.storeBenefits);
   const storeSelectedPlanState  = useSelector(state => state.planSelectionReducer.storePlan);
   const storeMemeberState = useSelector(state => state.planProviderReducer.helthcareBenefitsData.benefitsForPlanAndProviderSelection);
   const selectedBenefitsIDState  = useSelector(state => state.planSelectionReducer.storeBenefitID);   
   const selectedBenefitsStoreID  = useSelector(state => state.planSelectionReducer.storeBenefitID);
   const sliderState = useSelector(state => state.planSelectionReducer.storeSliderStatus);
   const [displayNextButton, setDisplayNextButton] = useState(true);
   const planProviderData = useSelector(state => state.planProviderReducer);
   const providerSelectedPlan  = useSelector(state => state.selectProviderReducer.selectedProviderData.data);
    let selectedMemberList = JSON.parse(JSON.stringify(planProviderData.benefitsForPlanAndProviderSelection))
    /* istanbul ignore next */
    const handleClick = () => {
       
        setDisplayCarousel(true); 
      
            const getStoreSliderData = async () => {
                await dispatch(getDisplaySlider(true));
            }
        getStoreSliderData();
        
    };
    /* istanbul ignore next */
    const backToStep = (fromStep,backStep, nextStepVal) => {
        
        if(backStep === 0 && nextStepVal === 2)
        {
            props.handleStep(0,0,0);
        } else if( backStep === 2 && nextStepVal === 3) {
            props.handleStep(2,0,1);
        } else if(backStep === 0 && nextStepVal === 2) {
            props.handleStep(0,0,0);
        }else if(backStep=== null && nextStepVal === 2){
            props.handleStep(3,1,2);
        }
        else if(backStep ===3 ) {
            props.handleStep(2,0,1);
        }
              
    }
    useEffect(() => {
        
       if(selectedBenefitsState !== undefined  ){
        setSelectedBenifits(selectedBenefitsState.storeBenefits);
        setViewDetailsButtonDisabled(false);        
       }
       if(providerSelectedPlan !== undefined  ){
        setStoreProviderSelectedPlan(providerSelectedPlan.PlanDetails);
        }
    }, []);

    useEffect(() => {    
        
        if(storeSelectedPlanState !== undefined && storeSelectedPlanState.storePlan > 0) { 
            /* istanbul ignore next */
        const timer = createSetTimeoutPolyFill(() => {           
            setDisplayCarousel(true);
        }, 1000);
        /* istanbul ignore next */
          return () => clearTimeout(timer);
        }
        if(selectedBenefitsIDState !== undefined) { 
            getBenifitsOnLoad(selectedBenefitsStoreID && selectedBenefitsStoreID.storeBenefitID)   
        }
        if(sliderState && sliderState.storeSliderStatus === true){
            /* istanbul ignore next */
            const timer = createSetTimeoutPolyFill(() => {           
                setDisplayCarousel(true);
            }, 2000);
            /* istanbul ignore next */
              return () => clearTimeout(timer);
        }
        
     }, []); 

    useEffect(() => {
        setPlanData(props.plans);
     }, [props.plans]); 

     useEffect(() => {
        checkSelecedMemeberData(selectedMemberList);

     }, selectedMemberList && selectedMemberList.length > 0); 
     /* istanbul ignore next */
    const nextStep = (fromStep,backStep, nextStepVal) => {
        if(backStep === 0 && nextStepVal === 2)
        {
            props.handleStep(2,1,3);
        } else if( backStep === 2 && nextStepVal === 3) {
            props.handleStep(3,1,0);
        } else if(backStep === 0 && nextStepVal === 2) {
            props.handleStep(3,1,0);
        }else if(backStep ===3 ) {
            props.handleStep(3,1,0);
        } else if(backStep === null && nextStepVal === 2){
            props.handleStep(2,1,3);
        }        
    }
   /* istanbul ignore next */
    const getBenifits = (selectedBenifitsItems, reduxBenefits) => {  
        setViewDetailsButtonDisabled(false);
        let tempArray = []; 
        if(reduxBenefits !== undefined  ){
            let arrayString = reduxBenefits.toString(); 
            arrayString = arrayString.split(',');
            tempArray = arrayString.filter((a) => a);
        } 
        if(selectedBenifitsItems[1] !== false){
            tempArray.push(selectedBenifitsItems[0])
        }
        else{
            tempArray.splice(tempArray.indexOf(selectedBenifitsItems[0]),1);
        }
        const getStoreIDData = async () => {
            await dispatch(getStoreSelectedBenefitsID(tempArray));
        }
        
        getStoreIDData();
        const getStoreData = async () => {
            await  dispatch (getSelectedBenefitsData(
                tempArray
            ));
        }
        getStoreData();
        setSelectedBenifits(tempArray);
        if(tempArray.length === 0){            
            setViewDetailsButtonDisabled(true);
            setDisplayCarousel(false);
            setDisplayNextButton(false);
            const getStoreSliderData = async () => {
                await dispatch(getDisplaySlider(false));
            }
            getStoreSliderData();
            const getStorePlanData = async () => {
                await dispatch(getSelectedPlan(
                    undefined
                ));
            }        
            getStorePlanData();
           
        }        
    };  
   
/* istanbul ignore next */
    const getBenifitsOnLoad = (reduxBenefits) => {  
        if( reduxBenefits && reduxBenefits.length !== 0){
            setViewDetailsButtonDisabled(false);
        }else {
            setViewDetailsButtonDisabled(true);
        }
        setSelectedBenifits(reduxBenefits);          
    };  

    const checkSelecedMemeberData = (selectedMember) =>{
             
        selectedMember.length === 0 ? setDisplayNextButton(true): setDisplayNextButton(false);
    }
   
    return(       
        <div className="dashboard-home-content-container">   
            <div className="container-fluid">
                <div className = "mb-3 row">
                    <div className="custom-title-section custom-first-title-section">
                        <p className="mb-0">{props.planSelection && props.planSelection.content  && props.planSelection.content.paragraph  && props.planSelection.content.paragraph.text}</p>
                    </div>
                </div>
                <div className = "mb-3 row">
                    <div className="mb-lg-0 custom-memberlist theme-background-light-grey">
                        <div className="col-lg-12 d-flex custom-memeber-title-section custom-title-section">
                            <p className="headline">{props.planSelection && props.planSelection.content  && props.planSelection.content.members  && props.planSelection.content.members.title}</p>
                        </div>
                        <PlansMemeber checkSelecedMemeberData={checkSelecedMemeberData} compName='Plan' selectPlan = {props.planSelection && props.planSelection.content  && props.planSelection.content.SelectProviderFor  && props.planSelection.content.SelectProviderFor.name}/>
                        </div>
                 </div>
                <div className = "mb-3 row">
                    <div className="mb-3 mb-lg-0 d-flex col-lg-12 custom-benefit-title-section custom-title-section">
                        <p className="headline">{props.planSelection && props.planSelection.content  && props.planSelection.content.benefit  && props.planSelection.content.benefit.title}</p>
                    </div>
                    <div className="mb-lg-0 custom-memberlist theme-background-light-grey"> 
                    <PlansBenefits Benefits = {props.planSelection &&  props.planSelection.Benefits} getBenifits = {getBenifits}  storeSelectedPlans = {selectedBenifits}  />
                        <div className="mb-3 mb-lg-0 d-flex col-lg-12 custom-benefits-button Plan-view-btn compare ">
                            <button type="button"  disabled={viewDetailsButtonDisabled}  className={props.planSelection && props.planSelection.content  && props.planSelection.content.viewDetailsButton  && props.planSelection.content.viewDetailsButton.className} onClick={handleClick}>{props.planSelection && props.planSelection.content  && props.planSelection.content.viewDetailsButton  && props.planSelection.content.viewDetailsButton.text}</button>
                        </div>
                    </div>
                </div>
                {displayCarousel ?
                <div className = "mb-3 row">
                    <div className="mb-3 mb-lg-0 d-flex col-lg-12 custom-benefit-title-section custom-title-section">
                        <p className="headline">{props.planSelection && props.planSelection.content  && props.planSelection.content.carousel  && props.planSelection.content.carousel.mainTitle}</p>
                    </div>
                    <div className="mb-lg-0 custom-planList theme-background-light-grey">                            
                        <div className="custom-plan-slider">
                            <div className="mb-3 mb-lg-0 col-lg-12 ">                   
                                <PlanSlider selectedData={props.selectedData} carouselLabel = {props.planSelection && props.planSelection.content  && props.planSelection.content.carouselCard} compareButtonLabel = {props.planSelection && props.planSelection.content  && props.planSelection.content.compareButton } selectButtonLabel = {props.planSelection && props.planSelection.content  && props.planSelection.content.select } benifits = {selectedBenifits} plans= {planData} providerPlan = {storeProviderSelectedPlan}/>
                            </div>
                        </div>
                    </div>
                </div>
                : null}
                <div className="mb-3 row justify-content-end plan-select-btn ">

                    <Button className='btn-outline-dark small px-3 py-1 mr-1 ripple back-btn provider-next-btn' onClick={() => backToStep(currentStep,lastStep, nextStepVal)}>
                         {props.planSelection && props.planSelection.content  && props.planSelection.content.goBack  && props.planSelection.content.goBack.name}
                    </Button>
                    <Button className='btn-dark small px-3 py-1 ripple next-btn provider-next-btn' disabled = {displayNextButton === false && storeSelectedPlanState && storeSelectedPlanState.storePlan !== undefined ?false: true} onClick={() => nextStep(currentStep,lastStep, nextStepVal)}  >
                        {props.planSelection && props.planSelection.content  && props.planSelection.content.next  && props.planSelection.content.next.name}
                    </Button>
                </div>
           </div>
        </div>
    )
};

export default planSelectionComponent;