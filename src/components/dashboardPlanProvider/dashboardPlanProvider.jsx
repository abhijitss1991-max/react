import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router-dom';
import './dashboardPlanProvider.less';
import { Row } from 'react-bootstrap';

import Col from 'react-bootstrap/Col';
import CommonButtonRenderer from '../dashboardMyBenefitsComponent/commonButtonRenderer';
import BenefitsServiceActions from "../../actions/benefitsDashboard/benefitsDashboardActions";

import { useSelector, useDispatch } from "react-redux";
import Loader from '../loader/loader';
import printTable from "../dashboardMyBenefitsComponent/printTable";
import ErrorMessage from '../errorMessage/errorMessage';
import DataNotFound from '../dashboardMyBenefitsComponent/dataNotFound';
import PlanProviderTableComponent from './planProviderTableComponent';
import { storeAllSelectedMember } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import { Button } from "react-bootstrap";
import ButtonRender from './buttonRender'
const DashboardPlanProvider = (props) => {

	const dispatch = useDispatch();
	const [memberList, setMemberList] = useState([]);
	const [healthCareBenefits, setHealthCareBenefits] = useState([]);
	const [enableBtn, setEnableBtn] = useState(true);
	const benefitHealthCareReducerData = useSelector(
		state => state.benefitsReducer
	);

	const [result, setResult] = useState([]);
	const [disablePlPrChange, setDisablePlPrChange] = useState(true);

	// Print page or Redirect To Review details Screen
	let selectedMemberCount = 0;
	if(result!== undefined) {
	result.map((item) => {
		if (item.plan.planName !== null && item.provider.providerName !== null) {
			selectedMemberCount++;
		}
	})
}
	//setDisablePlPrChange(selectedMemberCount > 0?false:true)
	 /* istanbul ignore next */
	const switchTab = (tabId, routeItem) => {
		
		if (routeItem === "printThisPage") {
			var printContentHTML = document.getElementById("printTable").innerHTML;
			printTable.printContents(printContentHTML);
		} else if(routeItem === "planchanges"){
			
			props.handleStep(3, 0, 0)
		}
		else {
			if (enableBtn) {
				props.handleStep(3, 0, 0)
			}
		}
	}


	// Store table selected Row
	const storeSelectedDataTo = (memberList) => {
		setMemberList(memberList);
	}

	// Jump to Plan/Provider Screen
	 /* istanbul ignore next */
	const renderStepperComponent = (id, event) => {
		
		if (memberList.length > 0) {
			//dispatch(storeAllSelectedMember(memberList));
			if(event === undefined){
				if (id === 2) {
					props.handleStep(id, 0, 1);
				} else {
					props.handleStep(id, 0, 2);
				}
			}
			else {
				if(event.key === "Enter"){
					if (id === 2) {
						props.handleStep(id, 0, 1);
					} else {
						props.handleStep(id, 0, 2);
					}
				}

			}
		}
	}

	// Three tiles for redirecting to plan provider selection
	const renderPlanProviderSeleBox = () => {
		let planSelectData = props.planProviderData && props.planProviderData.planProviderDetails;
		return (
			<Row className="mb-3">
				{planSelectData && planSelectData.map((item, index) => {
					return (
						<Col  lg={4} className={`plan-select-col mb-3 mb-lg-0`} key={index} onKeyPress={/* istanbul ignore next */() => { renderStepperComponent(item.targetId, event) }} onClick={/* istanbul ignore next */() => { renderStepperComponent(item.targetId) }}>
							<div tabIndex="0"  className='card'>
								<h5 className='card-header text-center py-4'>{item.title}</h5>
								<div className='card-body'>
									<p className='card-text'>{item.content}</p>
								</div>
							</div>
						</Col>
					);
				})}
			</Row>);
	}

	// Render Member Details table
	const renderTableData = () => {

		let tableContent = props.planProviderData && props.planProviderData.benefitDetail && props.planProviderData.benefitDetail.table;
		let tableHeaderData = tableContent && tableContent.headers;
		let benefitHeading = props.planProviderData && props.planProviderData.benefitDetail && props.planProviderData.benefitDetail.config && props.planProviderData.benefitDetail.config.headerText;
		let isSelectableColumnRow = tableContent && tableContent.isSelectableColumnRow;
		let planStatus = props.planProviderData && props.planProviderData.planStatus;

		return (
			<PlanProviderTableComponent
				result={result}
				setResult={setResult}
				planProviderData={props.planProviderData}
				tableHeaderData={tableHeaderData}
				benefitHeading={benefitHeading}
				isSelectableColumnRow={isSelectableColumnRow}
				planStatus={planStatus}
				getSelectedMemberList={storeSelectedDataTo}
				selectedHealthCareBenefits={healthCareBenefits}
				enablePlanProviderChangebtn={setEnableBtn} />
		);
	};
	useEffect(() => {
		// Check if Member enrolled in any Benefits
		const getStoreData = async () => {
			await BenefitsServiceActions.fetchBenefitsHealhtcareList(dispatch);
		};
		getStoreData();
	}, []);

	useEffect(() => {
		setResult(props.healthcareBenefitsData);
	}, [props.healthcareBenefitsData]);

	useEffect(() => {
		setHealthCareBenefits(props.selectedHealthcareBenefits);
	}, [props.selectedHealthcareBenefits && props.selectedHealthcareBenefits.length > 0]);

	const {
		loading,
		error,
		benefitsHealthCareList
	} = benefitHealthCareReducerData;

	//slicing the data here for specific use
	const healthcareBenefits =
		benefitsHealthCareList &&
		benefitsHealthCareList.activeBenefits &&
		benefitsHealthCareList.activeBenefits.healthcareBenefits &&
		benefitsHealthCareList.activeBenefits.healthcareBenefits.length;

	//slicing the data here for specific use
	const snapBenefits =
		benefitsHealthCareList &&
		benefitsHealthCareList.activeBenefits &&
		benefitsHealthCareList.activeBenefits.snapBenefits &&
		benefitsHealthCareList.activeBenefits.snapBenefits.length;

	const tanfBenefits =
		benefitsHealthCareList &&
		benefitsHealthCareList.activeBenefits &&
		benefitsHealthCareList.activeBenefits.tanfBenefits &&
		benefitsHealthCareList.activeBenefits.tanfBenefits.length;

	return (
		<React.Fragment>
			{loading ? (
				<Loader />
			) : (
					<React.Fragment>
						{error ? (
							<ErrorMessage text={error} />
						) : (
								<React.Fragment>
									<div id={`${props.planProviderData && props.planProviderData.config && props.planProviderData.config.id} || plan-provider-wrraper`} className={`plan-provider-wrraper ${props.planProviderData && props.planProviderData.config && props.planProviderData.config.theme || "theme-background-light"} ${props.planProviderData && props.planProviderData.config && props.planProviderData.config.className}`}>

										{healthcareBenefits > 0 ? (
											<div className='plan-provider-container' id='printTable'>
												<Row className="button-container report-block-container d-flex justify-content-end m-0">
													 <ButtonRender
														buttonData={props.planProviderData && props.planProviderData.navigationButton}
														onClickHandler={switchTab}
														selectedMemberCount = {selectedMemberCount}
														isDisabled={enableBtn}

													/> 
														
												</Row>
											<div className='disclosure-container d-flex justify-content-center my-4'>
												<p className='mb-0'>{props.planProviderData && props.planProviderData.paragraph && props.planProviderData.paragraph.text}</p>
											</div>
												{renderTableData()}
												<div className='plan-provider-selection-wrap'>
											{renderPlanProviderSeleBox()}
										</div>
									</div>
									) : (
												<DataNotFound
										text={props.planProviderData && props.planProviderData.errorMessage && props.planProviderData.errorMessage.MSG002}
										variant="info"
									/>
									)}
									</div>
									{/* renderCustomComponent() */}
								</React.Fragment>
				)}
		</React.Fragment>
	)
}
		</React.Fragment >
	);
}
export default withRouter(DashboardPlanProvider)