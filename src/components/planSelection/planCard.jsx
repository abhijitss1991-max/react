import React from 'react';
import { useState, useEffect, useRef,useLayoutEffect  } from 'react';
import './planCard.css';
import './rating.css';
import { useSelector, useDispatch } from "react-redux";
import RatingComponent from './rating';
import { Accordion, Card, Button } from 'react-bootstrap';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import BenefitsList from './benefitsList';
import ReactHtmlParser from 'html-react-parser';


import { getSelectedPlan } from '../../actions/planSelection/plansAndProviderActions';
import { fetchHealthCareBenefits, storeAllSelectedMember } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import SelectedBenefits from './selectedBenefits';

const planCard = (props) => {
    const [allChecked, setAllChecked] = useState(false);
    const [isChecked, setIsChecked] = useState(new Map());
    const dispatch = useDispatch();
    const [selectedPlanId, setSelectedPlanId] = useState(0);
    const [selectedPlanOfStore, setSelectedPlanOfStore] = useState(0);
    /*Benifits*/
    const [selectedBenifits, setselectedBenifits] = useState([]);
    const storeSelectedPlanState = useSelector(state => state.planSelectionReducer.storePlan);
    const healthcareBenefitData = useSelector(state => state.planProviderReducer.helthcareBenefitsData);
    const benefitsForPlanAndProviderSelection = useSelector(state => state.planProviderReducer.benefitsForPlanAndProviderSelection);
    const [checked, setChecked] = useState(false);
    const [activeCard, setActiveCard] = useState(false);
    const [selectedPlanName, setSelectedPlanName] = useState(false);
    const [selectedPlanRating, setSelectedPlanRating] = useState();
    const [selectedPlanDescription, setSelectedPlanDescription] = useState();      
    const storeSelectedBenifitId = useSelector(state => state.selectPlanAndProviderSearchReducer.storeSelectedBenifitId);
    const [divHeight, setDivHeight] = useState(0)
    const [benefitsClass, setBenefitsClass] = useState(false);
    const ref = useRef(null);
   /* istanbul ignore next */
    const handleChange = (event) => { 
        setIsChecked(isChecked => isChecked.set(event.target.name, event.target.checked));
        props.getSelectedPlan(Array.from(isChecked));
            props.getSelectedPlan([event.target.name, event.target.checked]);
    }
     /* istanbul ignore next */
    const onTrigger = (selectedAccordion) => {
        props.parentCallback(selectedAccordion);
    }
    const SelectedPlanSet = () => {
        let selectedPlan = [];
        props.plans.benefits.map((arrayItem, index) => {
            if(props.benifitsList !== undefined){
                if (props.benifitsList.indexOf(arrayItem.id) !== -1) {
                    selectedPlan.push(arrayItem);
                }
            }
        }); 
        if(selectedPlan.length === 0){
            setBenefitsClass(true);  
        }else{setBenefitsClass(false);}     
        return <SelectedBenefits selectedBenifitProps={selectedPlan} />;
    }
    const BenefitsSequence = () => {
        let selectedPlan = [];
        let unSelectedPlan = [];
        props.plans.benefits.map((arrayItem, index) => {
            if(props.benifitsList !== undefined){
            if (props.benifitsList.indexOf(arrayItem.id) !== -1) {
                selectedPlan.push(arrayItem);
            }
            else {
                unSelectedPlan.push(arrayItem);
            }
        }
        });       

        selectedPlan.map((arrayItem, index) => {
            setSelectedPlanName(arrayItem.name); setSelectedPlanRating(arrayItem.Rating); setSelectedPlanDescription(arrayItem.Description);
        });
        let sortedPlan = selectedPlan.concat(unSelectedPlan);
        return <BenefitsList benifitProps={unSelectedPlan} />;
    }
   
    const handleSelectedPlan = (selectedPlan, selectedPlanName, benifitId = 0) => {
        setSelectedPlanId(selectedPlan);
        const getStoreData = async () => {
            await dispatch(getSelectedPlan(
                selectedPlan
            ));
        }        
        getStoreData();
        storeSelectedBenifitId.data === undefined ? benifitId = 0  : benifitId = storeSelectedBenifitId.data;         
        let healthcareBenefitDataString = JSON.parse(JSON.stringify(healthcareBenefitData));
        let healthcareBenefitDataStored = JSON.parse(JSON.stringify(benefitsForPlanAndProviderSelection));
        //console.log("healthcareBenefitDataString", healthcareBenefitDataString.benefitsForPlanAndProviderSelection);
        healthcareBenefitDataString.benefitsForPlanAndProviderSelection.map((data, index) => { 
            
                healthcareBenefitDataStored.map((newData, index) => {
                    if(benifitId === 0){
                       
                        if(newData.beneFitsId ===  data.beneFitsId){
                            data.planAndProviderSelection = 'YES';
                            data.plan = {planId:selectedPlan, planName:selectedPlanName}
                            newData.plan = {planName:selectedPlanName}
                            data.provider = newData.provider
                            newData.provider = newData.provider
                        }
                    } else {
                        if((newData.beneFitsId === benifitId) &&  (newData.beneFitsId ===  data.beneFitsId)){
                            data.planAndProviderSelection = 'YES';
                            data.plan = {planId:selectedPlan, planName:selectedPlanName}
                            newData.plan = {planName:selectedPlanName}
                            data.provider = newData.provider
                            newData.provider = newData.provider
                        }
                    }
                  })
                   
        });
       
    const getPlanData = async () => {
            await dispatch(fetchHealthCareBenefits(
                healthcareBenefitDataString
            ));
            await dispatch(storeAllSelectedMember(
                healthcareBenefitDataStored
            ));
        }
        getPlanData();
        props.setSelectedPlaId(selectedPlan)
    }

    const imagePathHandler = (imgName) => {
            let path = "/src/resources/images/planLogo/"+ imgName+".png"
            return path;
    }
    useEffect(() => {
    }, [isChecked]);

    useEffect(() => {
    }, [selectedPlanId]);

    useEffect(() => {
        /*if (storeSelectedPlanState !== undefined) {
            if (storeSelectedPlanState.storePlan === parseInt(props.plans && props.plans.planId)) {
                setSelectedPlanId(storeSelectedPlanState.storePlan);
            }
        }*/
    }, []);

    return (
        <div className={props.selectedPlanId === props.plans.planId ? "custom-plan-card-main-section card activeCard": "custom-plan-card-main-section card"}>
            <div className="custom-compare-section ">
            <FormGroup className="customCheckbox" aria-label="Compare">
                    <FormControlLabel
                        control={<Checkbox color="primary" />}
                        label= {props.compareButtonLabel}
                        type="checkbox"
                        key = {props.index}
                        name={props.plans && props.plans.planId}                        
                        onChange={handleChange}                           
                        checked = {props.checkedCard.indexOf(props.plans && props.plans.planId) !== -1 ? true : false}  
                        id={`custom-check-member-${props.plans && props.plans.planId}`}
                    />
                </FormGroup>
               
                              
            </div>
            <div className="custom-description-section">
                <div className="custom-first-description-section">                           
                    <img src={imagePathHandler(props.plans && props.plans.planName)} className= {props.plans && props.plans.planName} alt = {props.plans && props.plans.planName}></img>
                    <div className="custom-rating-section">
                        <p className="custom-rating-start">
                            <span className="rating-content">{parseFloat(props.plans && props.plans.planRating).toFixed(1)}</span>
                            <RatingComponent Rate={props.plans && props.plans.planRating} />
                        </p>
                    </div>
                    <div className="custom-first-description-content">
                        <p>{props.plans && props.plans.planDescription}</p>
                        <div className="custom-Available-content">
                        <p>{props.plans && props.plans.planAvailable}</p>
                        <a href= {props.plans && props.plans.planUrl}>{props.plans && props.plans.planUrl}</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="custom-description-section">
                <div className="custom-second-description-section">
                    <div className="custom-second-description-content">
                        <p>{props.plans && props.plans.planCode}</p>
                    </div>
                    <div className="custom-second-description-button">
                        <button id="selectPlan" type="button" onClick={() => handleSelectedPlan(parseInt(props.plans && props.plans.planId), props.plans && props.plans.planName)} className={props.selectedPlanId === props.plans.planId ? "btn-dark small ripple btn btn-primary custom-selectPlan-button" : "btn-outline-dark small ripple btn btn-primary"}>{props.selectButtonLabel && props.selectButtonLabel.name }</button>
                    </div>
                </div>
            </div>
            <div className= {benefitsClass ? "custom-description-section custom-selected-benefits": "custom-description-section" }>
                <div className="custom-benefits-description-section">
                   {<SelectedPlanSet/>}
                </div>
            </div>
           
            <div className="custom-accordian-section">
                <Accordion eventKey="customId"  >
                    <Card>
                        <Card.Header>
                            <Accordion.Toggle as={Button} variant="link" className={props.activeClass ? "minusIcon" : "plusIcon"} onClick={() => onTrigger(props.activeClass)} eventKey="customId">
                                <p>{props.labels && props.labels.accordionTitle}</p>
                            </Accordion.Toggle>
                        </Card.Header>
                        <Accordion.Collapse eventKey={props.plans && props.plans.planId} className={props.activeClass ? "show" : ""}>
                            <Card.Body>
                                {<BenefitsSequence />}
                            </Card.Body>
                        </Accordion.Collapse>
                    </Card>
                </Accordion>
            </div>
        </div>
    )
}


export default planCard;