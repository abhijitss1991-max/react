import React from 'react';
import { withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import './selectProviderComponent.css';
import ProviderFilter from './providerFilter'
import Googlemap from './map/googlemap'
import { Button } from 'react-bootstrap';
import ErrorMessage from '../errorMessage/errorMessage';
import DataNotFound from '../dashboardMyBenefitsComponent/dataNotFound';
import PlansMemeber from '../planSelection/plansMember';
import printTable from '../dashboardMyBenefitsComponent/printTable';
import CommonButtonRenderer from '../dashboardMyBenefitsComponent/commonButtonRenderer';
import { Row } from 'react-bootstrap';
import { useSelector, useDispatch } from "react-redux";
const selectProviderComponent = (props) => {
    const planProviderData = useSelector(state => state.planProviderReducer);
    let selectedMemberList = JSON.parse(JSON.stringify(planProviderData.benefitsForPlanAndProviderSelection))
    const [displayNextButton, setDisplayNextButton] = useState(true);
    const { lastStep, currentStep, nextStepVal} = props;
/* istanbul ignore next */
    const backToStep = (fromStep,backStep, nextStepVal) => {
        if(backStep === 0 && nextStepVal === 1)
        {
            props.handleStep(0,0,0);
        } else if(backStep === 1 && nextStepVal === 3) {
            props.handleStep(1,0,2);
        }else if(backStep === 1 && nextStepVal === 1) {
            props.handleStep(0,0,0);
        } else if(backStep === 3 && nextStepVal === 3) {
            props.handleStep(1,0,2);
        }else if(backStep === null && nextStepVal === 3) {
            props.handleStep(3,2,0);
        }
         
    }
    /* istanbul ignore next */
    const nextStep = (fromStep,backStep, nextStepVal) => {

        if(backStep === 0 && nextStepVal === 1)
        {
            props.handleStep(1,2,3);
        } else if(backStep === 1 && nextStepVal === 3) {
            props.handleStep(3,2,0);
        }else if(backStep === 1 && nextStepVal === 1) {
            props.handleStep(1,2,3);
        } else if(backStep === 3 && nextStepVal === 3) {
            props.handleStep(3,2,0);
        }else if(backStep === null && nextStepVal === 3) {
            props.handleStep(3,3,0);
        }
               
    }
    let enableNextButton = true;
    const checkSelecedMemeberData = (selectedMember) =>{
             
        selectedMember.length === 0 ? setDisplayNextButton(true): setDisplayNextButton(false);
    }
    useEffect(() => {
        
        checkSelecedMemeberData(selectedMemberList);
     }, selectedMemberList && selectedMemberList.length > 0); 

    return (

        <div className="dashboard-home-content-container">
            <div className="container-fluid">
            
                <div className="mb-3 row" id='printTable'>
                    <div className="custom-title-section custom-first-title-section">
                        <p className="mb-0">{props.selectProviderLabelData && props.selectProviderLabelData.selectProvider
                            && props.selectProviderLabelData.selectProvider.content.sectionText &&
                            props.selectProviderLabelData.selectProvider.content.sectionText.sectionFour.defaultValue}</p>
                    </div>
                </div>
                <div className="mb-3 row">
                    <div className="mb-lg-0 custom-memberlist theme-background-light-grey">
                        <div className="col-lg-12 d-flex custom-memeber-title-section custom-title-section">
                            <p className="headline">{props.selectProviderLabelData && props.selectProviderLabelData.selectProvider
                                && props.selectProviderLabelData.selectProvider.content.sectionText &&
                                props.selectProviderLabelData.selectProvider.content.sectionText.sectionOne.defaultValue}</p>
                        </div>
                        <PlansMemeber checkSelecedMemeberData ={checkSelecedMemeberData} compName='Provider' selectPlan = {props.selectProviderLabelData && props.selectProviderLabelData.selectProvider
                                && props.selectProviderLabelData.selectProvider.content.sectionText &&
                                props.selectProviderLabelData.selectProvider.content.sectionText.sectionThree.seconderyText} />
                    </div>
                </div>
                <div className="mb-3 row">
                    <div className="mb-3 mb-lg-0 d-flex col-lg-12 custom-benefit-title-section custom-title-section">
                        <p className="headline">{props.selectProviderLabelData && props.selectProviderLabelData.selectProvider
                            && props.selectProviderLabelData.selectProvider.content.sectionText &&
                            props.selectProviderLabelData.selectProvider.content.sectionText.sectionTwo.defaultValue}</p>
                    </div>
                    <div className="mb-lg-0 custom-memberlist custom-provider-form theme-background-light-grey">
                        <ProviderFilter
                            selectProvider={props.selectProviderLabelData &&
                            props.selectProviderLabelData.selectProvider}
                            message = {props.selectProviderLabelData &&
                            props.selectProviderLabelData.messages}
                            createProviderSearch={props.createProviderSearch}
                            formDataSet={props.formDataSet}
                            handleChange={props.handleChange}
                            getSelectedProviderData={props.getSelectedProviderData}
                            checkSearchFilter = {props.checkSearchFilter}
                            clearSearchData = {props.clearSearchData}
                            serachBtnDis = {props.serachBtnDis}

                        />

                    </div>
                </div>
                {props.showMap ?
                    <div className="mb-3 row">
                        <div className="mb-lg-0 custom-planList ">
                            <div className="custom-plan-slider">
                                <div className="mb-3 mb-lg-0 col-lg-12 ">
                                    {props.selectProviderServiceData.length === 0 ? 
                                        <DataNotFound
                                            text={props.selectProviderLabelData && props.selectProviderLabelData.messages && props.selectProviderLabelData.messages.MSG003}
                                            variant="info"
                                        />
                                        :
                                        <Googlemap
                                            selectProviderLabelData={props.selectProviderLabelData}
                                            selectProviderServiceData={props.selectProviderServiceData}
                                            saveSelectedProviderData={props.saveSelectedProviderData}
                                            latLngCenter = {props.latLngCenter}
                                        ></Googlemap>

                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                    : null}
                <div className="mb-3 row justify-content-end provider-btn1">

                    <Button className='btn-outline-dark small mr-1 px-3 py-1 back-btn ripple provider-bck-btn' onClick={/* istanbul ignore next */() => backToStep(currentStep,lastStep, nextStepVal)}>
                    {props.selectProviderLabelData && props.selectProviderLabelData.label && props.selectProviderLabelData.label.back}
                    </Button>
                    <Button className='btn-dark small px-3 py-1 next-btn  ripple provider-next-btn' disabled = {displayNextButton === false && props.providerSelectId !== 0 ? false: true} onClick={/* istanbul ignore next */() => nextStep(currentStep,lastStep, nextStepVal)}  >
                    {props.selectProviderLabelData && props.selectProviderLabelData.label && props.selectProviderLabelData.label.next}
                    </Button>
                </div>
                
                
            </div>
        </div>
    )
};



export default selectProviderComponent;