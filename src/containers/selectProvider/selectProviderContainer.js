import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import SelectProviderComponent from  "../../components/selectProvider/selectProviderComponent";
import {fetchSelectProviderData, fetchSelectProviderServiceData, storeProviderSearchData} from '../../actions/selectProvider/selectProviderActions';
import {fetchHealthCareBenefits,storeAllSelectedMember} from '../../actions/planProviderDashboard/planProviderDashboardAction';
import {fetchPlanAndProviderrData, storeProviderSearchFetchedData} from '../../actions/planAndProviderSearch/planAndProviderSearchActions';
import Storage from '../../utils/storage';
import { resetProviderData, storeSelectedProviderData } from '../../actions/selectProvider/selectProviderActions';
import { resetPlanAndProviderData } from '../../actions/planAndProviderSearch/planAndProviderSearchActions';
import {getSelectedBenefitsData, getStoreSelectedBenefitsID, getDisplaySlider} from '../../actions/planSelection/plansAndProviderActions';
import { getSelectedPlan } from '../../actions/planSelection/plansAndProviderActions';
//import {storeSelectedProviderData} from '../../../actions/selectProvider/selectProviderActions'


class SelectProviderCotainer extends Component {

  constructor(props) {
    
    super(props);

    this.state ={
			tabId: 'planSelection',
      selectedMenu: 'planSelection',
      selectProviderLabelData: {},
      selectProviderServiceData:[],
      providerSearch:[],
      formDataSet:null,
      showMap: false,
      providerSelectId:0,
      checkSearchFilter: true,
      latLngCenter: 0,
      serachBtnDis: true,
    };
  }

  handleChange = (e, subIndex, field) => {
    //const { questions } = this.state.formDataSet;
		let formDataSet = {};
		let fields = {};
		let currTarget = e.currentTarget;
		let target = e.target;
    let value = '';
    let data = {};
    if(this.state.formDataSet !== undefined && this.state.formDataSet){
       data = this.state.formDataSet;
    }
    if(target.value == "" && data !== undefined && data !== null){
      delete data[target.name];
    } else {
    data[target.name] = target.value;
    }
   
    value = target.value;

			/* this.validateField(
				target.name, value, fields, subIndex, true
			); */
      if (currTarget.type === 'checkbox') {
        if(currTarget.checked === false){
          delete data[target.name];
        } else{
          data[target.name] = currTarget.checked;
        }
				value = currTarget.checked;
			} 
     
			formDataSet = {
			...data
      };
      //console.log("this.state.formDataSEt", this.state.formDataSet)
      //this.props.(storeProviderSearchData(formDataSet))
			this.setState({
				formDataSet: formDataSet
      });
      if(Object.keys(data).length === 0 ){
        this.setState({
          serachBtnDis: true
        });
      } else {
      this.setState({
        serachBtnDis: false
      });
    }
  }
  
  clearSearchData = () => {
    this.props.resetProviderData();
    this.props.resetPlanAndProviderData(undefined);
    this.props.storeSelectedProviderData(undefined)
    this.setState({showMap: false});
    this.setState({
      formDataSet: null
    });
    this.setState({
      serachBtnDis: true
    });
    this.setState({
      providerSelectId: 0
    })
  }


  createProviderSearch = (value, name)=>{
    let value123 = {};
    value123[name] = value;

    this.setState(prevState => ({
      providerSearch: [...prevState.providerSearch, value123]
    }))
  }
  
  componentDidMount() {
    window.scrollTo({
      top: 200, 
      behavior: 'smooth'
    });
    /* this.setState({
      serachBtnDis: true
    }); */
    
    if (Storage.getItem('defaultLangCode')) {
      this.props.fetchSelectProviderData(
        Storage.getItem('defaultLangCode')
      ).then(() => this.assignSelectProviderJson());
    } else {
      this.props.fetchSelectProviderData().then(() => this.assignSelectProviderJson());
    }
    if(this.props.providerSearchData.data !== undefined){
      this.setState({
				formDataSet: this.props.providerSearchData.data
      });
      this.setState({
        serachBtnDis: false
      });
    }
    //this.props.fetchPlanAndProviderrData([]).then(() => this.assignSelectProviderServiceData());
    
    if(this.props.selectPlanAndProviderData !== undefined && this.props.selectPlanAndProviderData.data !== undefined) {
        if(this.props.selectedProviderData.data !== undefined){
            this.setState({providerSelectId:this.props.selectedProviderData.data.npi})
        }
      this.assignSelectProviderServiceData();
    }

   }
   

  getSelectedProviderData = () => {
    this.props.storeSelectedProviderData(undefined)
    this.setState({providerSelectId:0});
    let  searchFilter = {};
    //console.log("formDataSet", this.state.formDataSet)
     if( this.state.formDataSet !== undefined && this.state.formDataSet !== null){

     if(
      this.state.formDataSet.addreorzip != undefined || 
      this.state.formDataSet.distancwithin != undefined || 
      this.state.formDataSet.providername !== undefined || 
      this.state.formDataSet.speciality !== undefined || 
      this.state.formDataSet.addreorzip !== undefined ||
      this.state.formDataSet.selectprotype !== undefined
      ) {
        searchFilter = true;
      } else {
        searchFilter = false;
      }
    } else {
      searchFilter = false;
    }
    if(searchFilter === true) {
      let reqType;
      let planName = "";
      /* if(this.props.benefitsForPlanAndProviderSelection && this.props.benefitsForPlanAndProviderSelection[0].plan.planName !== null) {
        planName = this.props.benefitsForPlanAndProviderSelection[0].plan.planName; */
      /* if(this.props.storePlan.storePlan !== undefined){
        this.props.storeAllPlan.planDetailsData.plans.map((item)=>{
					
					if(item.planId === this.props.storePlan.storePlan){
						planName = {planName:item.EBPlanName };
					}
				})
        reqType = "PlanProvider";
      } else {
        reqType = "ProviderNoPlan";
        planName = "";
      }  */
      if(this.props.storeCurrentTabIds[0] === 2 && this.props.storeCurrentTabIds[1] === 0 && this.props.storeCurrentTabIds[2] === 1){
        reqType = "ProviderNoPlan";
        //this.props.getSelectedBenefitsData(undefined);
        this.props.getSelectedPlan(undefined);
        //this.props.getStoreSelectedBenefitsID(undefined);
        this.props.getDisplaySlider(undefined);
        //this.props.storeSelectedBenifitId(undefined) 
      } else {
        if(this.props.storePlan.storePlan !== undefined){
          this.props.storeAllPlan.planDetailsData.plans.map((item)=>{
            
            if(item.planId === this.props.storePlan.storePlan){
              planName = item.EBPlanName;
            }
          })
          reqType = "PlanProvider";
        }
      }

      let pincode = "";
      let address = "";
      if(this.state.formDataSet.addreorzip !== undefined) {
      if(this.state.formDataSet.addreorzip.length === 5 && !isNaN(this.state.formDataSet.addreorzip)){
        pincode = this.state.formDataSet.addreorzip;
      } else {
        address = this.state.formDataSet.addreorzip;
      }
    }
      //if()
      
    searchFilter = {
      "ReqType": reqType,
      "PlanInfo":{
        "PlanName":planName
      },
      "ProviderInfo":{
        "AcceptsNewPatients":this.state.formDataSet.newPatientAccept !== undefined && this.state.formDataSet.newPatientAccept !== false ? 'Y' : "",
        "Address":address,
        "Distance":this.state.formDataSet.distancwithin != undefined ? (this.state.formDataSet.distancwithin.split(" "))[0] : "",
        "FilterBy":this.state.formDataSet.filterby !== undefined ? this.state.formDataSet.filterby !== "Any Language" ?this.state.formDataSet.filterby:"" : "",
        "ProviderName":this.state.formDataSet.providername !== undefined ? this.state.formDataSet.providername : "",
        "ProviderType":this.state.formDataSet.selectprotype !== undefined ? this.state.formDataSet.selectprotype : "",
        "SpecialityReq":this.state.formDataSet.speciality !== undefined ? this.state.formDataSet.speciality :"",
        "ZipCode":pincode
      }
    }
    let searchData = JSON.parse(JSON.stringify(this.state.formDataSet));
    this.props.storeProviderSearchData(searchData);
    this.setState({checkSearchFilter: true})
  } else {
    this.setState({checkSearchFilter: false})
  }

    this.props.fetchPlanAndProviderrData(searchFilter).then(() => this.assignSelectProviderServiceData());
  }
    assignSelectProviderJson = () => {

     this.setState({selectProviderLabelData: this.props.selectProviderLabelData.data});
    
  }
  assignSelectProviderServiceData = () => {
    this.setState({showMap: false});
    //this.setState({selectProviderServiceData: []});
    let PlanAndProviderData = [];
    let latCenter = 0;
    let lngCenter = 0;
    let totalLatLngCount = 0;
    
    if(this.props.selectPlanAndProviderData.data === "" ){
      
      this.setState({showMap: true});
      this.setState({selectProviderServiceData: PlanAndProviderData});
    } else {
      
    let planAndProviderServiceData = this.props.selectPlanAndProviderData.data.response.ProviderDetails;
    //for fake data
    //let planAndProviderServiceData = this.props.selectPlanAndProviderData.data.response.response.ProviderDetails;
    let PlanAndProviderData = [];
    let latCenter = 0;
    let lngCenter = 0;
    let totalLatLngCount = 0;
    planAndProviderServiceData.map((item, index) =>{
      let singlePlanAndProvider = {
      "position": item.ProviderHospital[0].LatLng,
      "accesptsNewPatients": item.AcceptsNewPatients,
      "experience": item.Experience,
      "medicalDegree": item.MedicalDegree,
      "otherLanguages":item.OtherLanguages,
      "providerHospital": item.ProviderHospital[0],
      "providerNPI":item.ProviderNPI,
      "providerName": item.ProviderName,
      "rating": item.Rating,
      "speciality": item.SpecialityRes,
      "PlanDetails": item.PlanDetails,
      "providerId": index + 1
      }
      if(item.ProviderHospital[0].LatLng.lat !== '' && item.ProviderHospital[0].LatLng.lng !== ''){
        latCenter = parseFloat(latCenter) + parseFloat(item.ProviderHospital[0].LatLng.lat);
        lngCenter = parseFloat(lngCenter) + parseFloat(item.ProviderHospital[0].LatLng.lng);
        totalLatLngCount ++;
      }

      PlanAndProviderData.push(singlePlanAndProvider);
    });
    
    latCenter = parseFloat((parseFloat(latCenter)/parseFloat(totalLatLngCount)).toFixed(2));
    lngCenter = parseFloat((parseFloat(lngCenter)/parseFloat(totalLatLngCount)).toFixed(2));
    
    this.setState({latLngCenter: {
      lat: latCenter,
      lng: lngCenter
    }})
    this.setState({selectProviderServiceData: PlanAndProviderData});
    this.setState({showMap: true});
    
  }
     
  }
  saveSelectedProviderData = (providerSelectId, providerName, providerNPI, benifitId = 0) => {

    if(this.props.storeCurrentTabIds[0] === 2 && this.props.storeCurrentTabIds[1] === 0 && this.props.storeCurrentTabIds[2] === 1){
          
      this.props.getSelectedPlan(undefined);
      this.props.getDisplaySlider(undefined);
     
    } 
    
    let  healthcareBenefitDataString = JSON.parse(JSON.stringify(this.props.healthcareBenefitData));
    let  healthcareBenefitDataStored = JSON.parse(JSON.stringify(this.props.benefitsForPlanAndProviderSelection));
    this.props.storeSelectedBenifitId.data === undefined ? benifitId = 0  : benifitId = this.props.storeSelectedBenifitId.data;
    healthcareBenefitDataString.benefitsForPlanAndProviderSelection.map((data, index) => {
      healthcareBenefitDataStored.map((newData, index) => {
        if(benifitId === 0){
          
          if(newData.beneFitsId ===  data.beneFitsId){
            data.planAndProviderSelection = 'YES';
            data.provider = {npi:providerNPI, providerName:providerName}
            newData.provider = {npi:providerNPI, providerName:providerName}
            data.plan = newData.plan;
            newData.plan = newData.plan;
          }
        } else {
          
          if((newData.beneFitsId === benifitId) &&  (newData.beneFitsId ===  data.beneFitsId)){
            data.planAndProviderSelection = 'YES';
            data.provider = {npi:providerNPI, providerName:providerName}
            newData.provider = {npi:providerNPI, providerName:providerName}
            data.plan = newData.plan;
            newData.plan = newData.plan;
        }
      }
    })
    });
    this.props.fetchHealthCareBenefits(healthcareBenefitDataString);
    this.props.storeAllSelectedMember(healthcareBenefitDataStored)
    this.setState({providerSelectId:providerSelectId})
  }

  handleBtnClick = (id, previousStep, nextStep) => {
    
    this.props.handleStep(id,previousStep, nextStep);
  }


  render() {
    
    const {
      selectProviderLabelData,
      
      
  } = this.state;
    return (
      <>
      <React.Fragment>
      <SelectProviderComponent 
        selectProviderLabelData = {selectProviderLabelData} 
        handleStep={this.handleBtnClick}  
        lastStep={this.props.lastStep}
        currentStep={this.props.currentStep}
        nextStepVal={this.props.nextStepVal}
        createProviderSearch={this.createProviderSearch}
        formDataSet = {this.state.formDataSet}
        handleChange = {this.handleChange}
        selectedData={this.props.selectedData}
        getSelectedProviderData = {this.getSelectedProviderData}
        selectProviderServiceData = {this.state.selectProviderServiceData}
        showMap = {this.state.showMap}
        saveSelectedProviderData = {this.saveSelectedProviderData}
        providerSelectId = {this.state.providerSelectId}
        checkSearchFilter = {this.state.checkSearchFilter}
        latLngCenter = {this.state.latLngCenter}
        clearSearchData = {this.clearSearchData}
        serachBtnDis = {this.state.serachBtnDis}
        />
   </React.Fragment>
        </>
    );
  }
}

const mapStateToProps = state => {
  return {
    	//for plan selection
  selectProviderLabelData: state.selectProviderReducer.selectProviderLabelData,
  selectPlanAndProviderData: state.selectPlanAndProviderSearchReducer.selectPlanAndProviderData,
  providerSearchData: state.selectProviderReducer.providerSearchData,
  healthcareBenefitData: state.planProviderReducer.helthcareBenefitsData,
  benefitsForPlanAndProviderSelection: state.planProviderReducer.benefitsForPlanAndProviderSelection,
  storeSelectedBenifitId:state.selectPlanAndProviderSearchReducer.storeSelectedBenifitId,
  providerSearchFetchedData:state.selectPlanAndProviderSearchReducer.providerSearchFetchedData,
  selectedProviderData: state.selectProviderReducer.selectedProviderData,
  storeAllPlan: state.planSelectionReducer.planDetailsData,
  storePlan : state.planSelectionReducer.storePlan,
  storeCurrentTabIds : state.planProviderReducer.storeCurrentTabIds,
	loading: state.selectProviderReducer.loading,
	error: state.selectProviderReducer.error
  }
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
  {
    fetchSelectProviderData,
    fetchPlanAndProviderrData,
    storeProviderSearchData,
    fetchHealthCareBenefits,
    storeAllSelectedMember,
    storeProviderSearchFetchedData,
    resetProviderData,
    resetPlanAndProviderData, 
    storeSelectedProviderData,
    getSelectedBenefitsData,
    getSelectedPlan,
    getStoreSelectedBenefitsID,
    getDisplaySlider  
  },
  dispatch
);
export default connect(mapStateToProps, mapDispatchToProps)(SelectProviderCotainer)
