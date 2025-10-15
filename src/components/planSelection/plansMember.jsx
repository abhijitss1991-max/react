import React, { Component } from 'react'
import { useState, useEffect } from 'react';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import { useSelector, useDispatch } from "react-redux";
import { fetchHealthCareBenefits, storeAllSelectedMember } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import './planCard.css';

const PlansMemeber = (props) => {
	const dispatch = useDispatch();
	const planProviderData = useSelector(state => state.planProviderReducer);
	const compName = {props};
	const healthcareMemberData = JSON.parse(JSON.stringify(planProviderData.helthcareBenefitsData));
	const approvedMemberList = JSON.parse(JSON.stringify(planProviderData.helthcareBenefitsData.benefitsForPlanAndProviderSelection));
	let selectedMember = JSON.parse(JSON.stringify(planProviderData.benefitsForPlanAndProviderSelection))
	let selectedMemberList = selectedMember.map(mem => mem.beneFitsId);
	
	const [checkedID, setCheckedID] = useState(selectedMemberList);
	const storeSelectedBenifitId = useSelector(state => state.selectPlanAndProviderSearchReducer.storeSelectedBenifitId.data);
	const selectedProviderData = useSelector(state => state.selectProviderReducer.selectedProviderData);
	const storePlan = useSelector(state => state.planSelectionReducer.storePlan);
	const storeAllPlan = useSelector(state => state.planSelectionReducer.planDetailsData);
	
	
	// Get Selected data
	/* istanbul ignore next */
  const changeCheckboxState = (data) => {
	  let provider = {npi: null, providerName : null} 
	  let plan = {planName:null };
	  let planAndProviderSelection = "YES";
		let updatedApprovedMemberList;
		
		if (event.target.checked) {
					
			if(selectedProviderData.data !== undefined){
				provider = {npi: selectedProviderData.data.npi, providerName : selectedProviderData.data.providerName} ;
				
			}
			if(storePlan.storePlan !== undefined){
				storeAllPlan.planDetailsData.plans.map((item)=>{
					
					if(item.planId === storePlan.storePlan){
						plan = {planName:item.planName };
					}
				})
				
				
			}
			
			/* selectedMember.map((item, index) => {
				if(item.provider.npi !== null){
				  provider = item.provider;
				  planAndProviderSelection = "NO";
				}
				if(item.plan.planId !== null){
				  plan = item.plan;
				  planAndProviderSelection = "NO";
				}
			  
			}) */
      setCheckedID((prevID) => [
        ...prevID,
        data.beneFitsId
			]);
			//selectedMember.push(data.beneFitsId)
			selectedMember.push({
				'beneFitsId':data.beneFitsId, 
				'planAndProviderSelection':"YES", 
				'plan':plan, 
				'provider':provider
			});

			healthcareMemberData.benefitsForPlanAndProviderSelection.map(member => {
				if(member.beneFitsId === data.beneFitsId) {
					member.plan = plan;
					member.provider = provider;
					member.planAndProviderSelection = "YES";
				}
			});
    } else {
			let ids = checkedID.filter(ele => {
				return ele !== data.beneFitsId;
			});

			selectedMember = selectedMember.filter(ele => {
				return ele.beneFitsId !== data.beneFitsId;
			});
			healthcareMemberData.benefitsForPlanAndProviderSelection.map(member => {
				if(member.beneFitsId === data.beneFitsId) {
					member.plan = {planName: null};
					member.provider = {providerName: null, npi: null};
					member.planAndProviderSelection = "NO";
				}
			});
			
      setCheckedID(ids);
		}
		dispatch(fetchHealthCareBenefits(healthcareMemberData));
		dispatch(storeAllSelectedMember(selectedMember));
		props.checkSelecedMemeberData(selectedMember);
	}
	/* istanbul ignore next */
	 const checkDisabilityOfMember =(storeSelectedBenifitId, member)=>{
		 
		if(storeSelectedBenifitId !== undefined ){
			return true;
		} else if(checkedID.includes(member.beneFitsId)){
			return false;
		}else if(member.plan.planName !== null && member.provider.providerName!==null){
			return true;	
		}
	} 
	
	//storeSelectedBenifitId === undefined ? benifitId = 0  : benifitId = storeSelectedBenifitId.data; 
	return (
		
		<div>
			
			<div className="col-lg-12 custom-checkbox-planandprovider ">
			
				{approvedMemberList && approvedMemberList.map((member) => {
					let checked, canEnroll;
					let memberPlanName = member.plan.planName , memberProviderName = member.provider.providerName;
					//selectedMemberList.includes(member.beneFitsId) ?  checked = true :  checked = false;
					checkedID.includes(member.beneFitsId) ?  checked = true :  checked = false; 
					return (
						//member.planAndProviderSelection === 'YES' ?
						<div className="col-lg-3 col-md-6" key={`member-${member.beneFitsId}`}>
							<FormGroup aria-label={member.memberName}>
								<FormControlLabel
									control={<Checkbox color="primary" />}
									label={member.memberName}
									labelPlacement={member.memberName}
									type="checkbox"
									id={`custom-check-member-${member.beneFitsId || ''}`}
									checked={checked}
									disabled={checkDisabilityOfMember(storeSelectedBenifitId, member, checkedID)}
									onChange={() => changeCheckboxState(member)}
								/>
							</FormGroup>							
							{
								
								selectedMember.map((selectedMember) => {
									if(selectedMember.beneFitsId === member.beneFitsId) {
										memberPlanName = selectedMember.plan.planName;
										memberProviderName	= selectedMember.provider.providerName
									} 							
								})
							}
							{
							props.compName && props.compName === 'Plan' ? 
							memberProviderName != null  ?
									<div className="custom-pln-details">
										<div className="custom-plan-label">{props.selectPlan} </div>
										<div className="custom-plan-name">{memberProviderName}</div>	
									</div>
									:
									''
								:
								memberPlanName != null   ?
									<div className="custom-pln-details">
										<div className="custom-plan-label">{props.selectPlan}</div>
										<div className="custom-plan-name">{memberPlanName}</div>	
									</div>
									:
									''
						}
						</div>
						//: null
					)
				})}
			</div>
		</div>
	)
}
export default PlansMemeber;