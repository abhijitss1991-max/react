import React, { Component } from "react";
import PropTypes, { object } from "prop-types";
import { save } from "../../actions/meMyHousehold/meMyHouseholdService";
import {addressSuggestionsService} from "../../actions/meMyHousehold/addressSuggestionsService"
import moment from 'moment';
import { publish } from "./pubSub";
import * as constants from "./commonConstant";
import "./utilities";
import Storage from '../../utils/storage';

import {getSection,getSteps,isFieldType,getField,setField,getSubField,setSubField,getFieldValue} from "./helper"
import {validateDate,validateInput,validateRadio,validateSelect,checkDateValidation} from "./validations"
import {getSummaryTxtJson} from './moduleLevelJSONs/applicationSummaryJson';

export const WizardContext = React.createContext();

export let WizardProviderInstance = null;
export let errorsCount = 0;

import {
  removebuttonCC,
  onAddMember,
  customControlOnChange,
  dropDownChangeGQ, 
  onRetreiveUpdateDropDownGQ,
  changeStepIDs, 
  copyField, 
  changingExistingStepDependencyId, 
  removeStepOnChange
} from "./customControl";
import {formatDate, calculateAge} from "../wizard_appeal/workFlowUtil";
import JSONSteps from './jsonSteps';
import CONFIG from '../../config/config.dev';
import { pageTemplateInstance } from "./pageTemplate";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill'
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'


class WizardProvider extends Component { 
  constructor(props) {
    super(props);
    WizardProviderInstance = this;
    this.state = { currentStepIndex: 0, showAppUpdateStatus: false, members: [], currentModule: "",
      snapStep:true,esnapSubmit:false,moduleData:[], isRegisteredVoter: false,propData:"",
      isCompleteApp:false,isSaved:false,modIndex:"",submitInfo:false,submitCompleted:false,programs:[],
    error: null
  };
  }
 

  setURLprops = (propData) =>{
    this.setState({propData:propData})
  }
/* @author Mounika
     snap step updaing based on previous submission*/
  setSnapStep = () =>{
    this.setState({snapStep:false})
  }
  setSnapSubmit = () =>{
    this.setState({esnapSubmit:true})
  }
  updateSnap = () =>{
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    steps.forEach(s=>{
      if(s.ProgramType === constants.prg_type){
        s.sections.forEach(sec=>{
          sec.fields.forEach(f=>{
            f.disabled = true;
          })
          if(sec.ShouldNotBeRendered) sec.ShouldNotBeRendered = false;
        })
      }
    })
    this.setState({steps:steps})
  }

  setPrograms = (obj, steps, stepIndex,isNxt,isRetrieve,isAppSubmit) => {
    /* @author Mounika
       snap step updaing based on previous submission and selecting in groping questionarie spage belo snap
  */
 let gqIndex = steps.findIndex(s=>s.name.toLowerCase() === constants.gqStepName.toLowerCase())
 if((stepIndex>gqIndex && !isRetrieve) || (stepIndex===gqIndex && isNxt && !isRetrieve)){
    steps.forEach((step,sIndex)=>{
      step.sections.forEach(section=>{
        let snapF = section.fields.filter(f=>f.component=="houseHoldMembers");
        let snapStepExists = steps.findIndex((s,i)=>s.ProgramType==constants.prg_type && i<sIndex);
        let snapVal,tanF,healthCare,energyAssistance = [];
        if(snapF && snapF.length>0 && snapF[0].currentValue && snapF[0].currentValue && snapF[0].currentValue.length>0){
          snapVal = snapF[0].currentValue.filter(c=>c.snapInd.toLowerCase() == constants.yes.toLowerCase())
          tanF = snapF[0].currentValue.filter(c=>c.tanfInd.toLowerCase() == constants.yes.toLowerCase())
          healthCare = snapF[0].currentValue.filter(c=>c.healthcareInd.toLowerCase() == constants.yes.toLowerCase())
          energyAssistance = snapF[0].currentValue.filter(c=>c.energyAssistanceInd && c.energyAssistanceInd.toLowerCase() == constants.yes.toLowerCase())
          obj["healthcoverageProgram"] =  healthCare && healthCare.length>0 ? constants.yes:constants.no;
          obj["tanfProgram"] = tanF && tanF.length>0 ? constants.yes:constants.no;    
          obj["snapProgram"] = snapVal && snapVal.length>0 ? constants.yes:constants.no; 
          obj["expeditedSnapProgram"] = snapVal && snapVal.length>0 ? constants.yes:constants.no; 
          obj["energyAssistanceProgram"] = energyAssistance && energyAssistance.length>0 ? constants.yes:constants.no; 
        }
        if(snapF && snapF.length>0 && snapStepExists<0){           
            if(snapF[0].currentValue && snapF[0].currentValue && snapF[0].currentValue.length>0){                  
              if(snapVal && snapVal.length>0 && this.state.snapStep){
                let osteps=JSONSteps.original();
                let newStep = osteps.filter(s=>s.ProgramType==constants.prg_type)[0];
                if(newStep){
                  let snapStep = steps.findIndex(s=>s.ProgramType==constants.prg_type);
                  if(!(snapStep>0) && !this.state.esnapSubmit && !isAppSubmit){
                   newStep.ShouldBeRendered = true; 
                    steps.splice(sIndex+1,0,newStep);                
                    this.setState({steps:steps,snapStep:false},() => {
                    this.goToStep(stepIndex+1)();
                   });
                  }                  
                }
              }else if(snapVal.length===0 && !this.state.snapStep && !this.state.esnapSubmit){
                this.setState({snapStep:true})
                let snapStep = steps.findIndex(s=>s.ProgramType==constants.prg_type);
                if(snapStep>0){steps.splice(snapStep,1)}
              }
            }
        }
  
      })
    })
  }
  }

  /* @author Mounika
      for custom components  mab be multiple components 
     may load forming the array based no.of fields*/
  formCustomFields = (field, obj, propertyArr,fIndex,section,allMembers) => {
    let JSON = [];

    if(field.subFields && field.subFields.length>0){
      let subObj ={}
      field.subFields.forEach(sf=>{
        if(sf.api_key){
          let key = sf.api_key;
          if(key.match(/\./g).length===2){
            let arr = sf.api_key.split(".")
             let addr = {}
            addr[arr[2]] = sf.currentValue ? sf.currentValue : sf.initialValue; 
            if(subObj[arr[1]]){
              subObj[arr[1]] = Object.assign(subObj[arr[1]],addr)
            }else{
              subObj[arr[1]] = addr;
            } 
          }else{
            let propertyArr = key && key.split(".");
            subObj[propertyArr[1]] = sf.currentValue ? sf.currentValue : sf.initialValue; 
          }                  
        }         
      })
     
      field.currentValue = subObj;
      if(field.member){  
        let person={
          memberDetails:field.member
        }     
        field.currentValue = Object.assign(field.currentValue,person)
      }
      else if(section.isLoop){
        let person={
          memberDetails:allMembers[fIndex]
        }
        field.currentValue = Object.assign(field.currentValue,person)
      }
    }

       if (obj[propertyArr[0]]) {
        if(field.currentValue){
          JSON.push(field.currentValue);
        }       
        if (obj[propertyArr[0]]) {
          let tempObj = obj[propertyArr[0]];
          if (tempObj[propertyArr[1]]) {
            let JSONArray = tempObj[propertyArr[1]];
            JSONArray.push(field.currentValue);
            tempObj[propertyArr[1]] = JSONArray;
          } else {
            tempObj[propertyArr[1]] = JSON;
          }
        }
      }
      else{
        let tempArray = [];
        let tempObj = {};
        
        tempArray.push(field.currentValue);
        tempObj[propertyArr[1]] = tempArray;
        obj[propertyArr[0]] = tempObj;
      }
  }
  onAccordionChange = (id,stepIndex, navigateFromSummary) => {
    var steps = getSteps();
    var flag = navigateFromSummary;
    steps[stepIndex].sections.forEach(section => {
      section.fields.forEach(fid=>{
        if(fid.id === id){
          flag ? fid.isNotCollapsed = true : fid.isNotCollapsed = !fid.isNotCollapsed;
        }else{
          fid.isNotCollapsed = false;
        }       
      }) 
    })
      this.setState({steps: steps })
  }
  onAccordionCompChange = (id,stepIndex,isErr) => {
    var steps = getSteps(); 
    let isClkSec = false;
    let secs =[];
    steps[stepIndex].sections.forEach(section => {
        if(section.id === id){
          isClkSec = true;
          section.isNotCollapsed = !section.isNotCollapsed;
        }else{
          if(!isClkSec) secs.push(section); 
          section.isNotCollapsed = false;
        }      
    })
    // added this code to stop scroll to last while click on accrdion icon collapse/expand
    if(!isErr){
      let sheight = this.getSectionsHeight(secs,true)
      this.scrollToElement(id,sheight)
    }
      this.setState({steps: steps })
  }

  memberData = (hhSteps,hoh) =>{
    let memberData = [];
    hhSteps && hhSteps.forEach(mm=>{
      let fname,lname,suffix,dob;
      mm.sections.forEach(ms=>{
        ms.fields.forEach(field=>{
          if(field.name==="firstName"){
            fname=field.currentValue
          }
          if(field.name==="lastName"){
            lname=field.currentValue
          }
          if(field.name==="suffix"){
            suffix=field.currentValue
          }
          if(field.name==="dateOfBirth"){
            dob=field.currentValue
          }
        })
        
      })
      let hhMember = {
        personFullName: fname + ' ' + lname + ' ' + (suffix ? suffix : '' ),
        personFullNameSignature: fname + ' ' + lname,
        personNameIndex: hoh ? 1:mm.personNameIndex,
        dob:dob
      }
      memberData.push(hhMember)
    }) 
    return memberData
  }
  updateMemberName = (steps) =>{
    let allMembers =[];
    let hStep = steps.filter(s=>s.name===constants.hoh_step_name);
    let memObj = this.memberData(hStep,true);
    if(memObj){
      memObj.forEach(obj=>{
        allMembers.push(obj)
      })
    }
    let hhSteps= steps.filter(s=>s.name.toLowerCase()===constants.hh_step_name.toLowerCase());
    let memObjs = this.memberData(hhSteps,false);
    if(memObjs){
      memObjs.forEach(obj=>{
        allMembers.push(obj)
      })
    }
    return allMembers;
  }
   combinedItems = (arr,arrayKeys,obj) => {
    arrayKeys.forEach(key=>{
     let eachMem=[];
     arr.forEach((item) => { 	
      if(item[key]){	
        eachMem.push(item[key])	
      }	
    })	
     let newArr = [];
     eachMem && eachMem.forEach(mem=>{
       let exists = newArr.findIndex(m=>m.personNameIndex===mem.personNameIndex);
        if(exists>=0){
          newArr[exists] = Object.assign(newArr[exists],mem)
        }else{
          newArr.push(mem)
        }       
      })
      obj[key] = newArr;	
      
  })
   
    return obj;
 }

 getAgeBasedOnAppStartDate = (dob,appDate) =>{
  const newdob = moment(dob);
  return moment(appDate).diff(newdob, 'years');
 }
 getResourceModule = (steps) =>{
   let isEnable = false;
   let isHealthCare = false;
   let isBlind = false;
   let healthCare = []
  steps.forEach(step=>{
    step.sections.forEach(sec=>{
      let snapF = sec.fields.filter(f=>f.component=="houseHoldMembers");
      if(snapF && snapF.length>0){
        healthCare = snapF[0].currentValue && snapF[0].currentValue.filter(c=>c.healthcareInd.toLowerCase() == constants.yes.toLowerCase())
      }if(healthCare && healthCare.length>0){
        isHealthCare = true
      }     
      sec.fields.forEach(field=>{
        if(field.name==="anyoneBlindOrDisabledInHousehold" && field.currentValue && 
        field.currentValue.toLowerCase()=== constants.yes.toLowerCase()){
          isBlind = true;
        }
      })
    })
  })
  //added code for immediate update on data change
  let allMembers = this.updateMemberName(steps);
  if(this.state.members.length>0 && allMembers && allMembers.length>0){
    let appStartDt = this.state.members[0].appDate  
    allMembers.forEach(mem=>{
          let dob = this.getAgeBasedOnAppStartDate(mem.dob,appStartDt)
          if(dob>65 && isHealthCare){
            isEnable =true
          }
        })     
  }

  if(isBlind && isHealthCare){
    isEnable =true
  }
   
    let isResource = false
    steps.forEach(s=>{
      if(s.module && s.module.value && s.module.value==="resources"){
          isResource = true;
          if(isEnable) s.ShouldBeRendered =true;
          else s.ShouldBeRendered =false;
      }else if(s.module && s.module.value && s.module.value!=="resources"){
          isResource = false;
      }
      if(isResource){
        if(isEnable) s.ShouldBeRendered =true;
        else 
        {
          s.ShouldBeRendered =false;
          s.sections.forEach(section=>{
            section.fields.forEach(field=>{
              field.currentValue=field.initialValue;
              field.errorMessage="";
              field.errorType= "";
              field.subFields && field.subFields.forEach(sf=>{
                sf.currentValue=sf.initialValue;
                sf.errorMessage="";
                sf.errorType= "";
              })
            })
            if(section.ShouldNotBeRendered===false){
              section.ShouldNotBeRendered =true
            }
          })
        }
      }
    })
  
  return isEnable
 }

 onDataChange = (currentStepIndex,steps,id,sfId,isDep) =>{
  let s = steps[currentStepIndex];
   s.modified = true;
   let field = id && getField(id,currentStepIndex)
   let subfield = sfId && getSubField(id,sfId,currentStepIndex)
   let isDependent = false;
   if((field && field.isDependent) || isDep){
    isDependent = isDep ? isDep :field.isDependent 
   }   
   if(subfield && subfield.isDependent){
    isDependent = subfield.isDependent
   }  
   this.setState({isSaved:false},()=>{
    this.progressBarChanges(currentStepIndex,steps,[],'','','',true,isDependent)
   });
   s.modifiedInReportChange = true;
 }

 progressBarChanges = (currentStepIndex, steps, modules,isSave,isRetrieve,isNxtSummary,onEdit,isDependent) => {
  let moduleObj = [];
  steps.forEach((step, sindex) => {
    if (step.module && step.module.name && step.module.value!==constants.voterMod) {
      let sModule = {
        module: step.module.value,
        index: sindex,
        completed: false,
        enable: false,
        disabled: true,
        moduleName: step.module.name,
        progressBar: step.module.progressBar
      }

        if (step.module.enableRes) {
        let isEnable = this.getResourceModule(steps);
        if (isEnable) {
          sModule.isResDisable = false
        } else {
          sModule.isResDisable = true
          sModule.completed = false;
          sModule.enable = false;
          sModule.disabled = true;
        }
      }  
      if (sindex === 0) {
        sModule.enable = true;
        sModule.disabled = false;
      }
      moduleObj.push(sModule)
    }
  })
  // added below code for renew application sidebar will start as new appliaction with data 
  let appType = Storage.getItem('retrievalType');
  let trackingId = Storage.getItem('trackingId')
  if(appType && appType.toLowerCase()=== constants.appType_renew.toLowerCase() && isRetrieve && !trackingId){
    modules = [];
    currentStepIndex = 0
  }
   if (modules && modules.length > 0) {
      moduleObj.forEach(val=>{
        let mObj = modules.filter(m => m.module === val.module)
        if(mObj && mObj.length>0){
          val.enable = mObj[0].enable;
          val.completed = mObj[0].completed;
          val.disabled = mObj[0].disabled;
        }       
      })
   
  } else {   
    if (this.state.moduleData.length > 0) {
      let updatedObj = this.state.moduleData
      updatedObj.forEach(val => {
        let fltrObj = moduleObj.filter(m => m.module === val.module);
        if(fltrObj && fltrObj.length>0){
          val.moduleName = fltrObj[0].moduleName;
          val.index = fltrObj[0].index;
        }
        if (val.module === constants.resourceMod) {
          let resModuleObj = moduleObj.filter(m => m.module === constants.resourceMod)
          if(resModuleObj && resModuleObj.length>0){
            //added code to get next module after resource to set color of sidebar
            let nxtModInd = this.state.moduleData.findIndex(m => m.module === constants.resourceMod)
            let nxtMod = this.state.moduleData[nxtModInd+1];
            let resMod = this.state.moduleData[nxtModInd]
            let modStatus = false;
              if(nxtMod && (nxtMod.completed || nxtMod.enable)){
                modStatus = true
              }     
              // setting the resource module color based on prev state and  next module status         
            if(!resModuleObj[0].isResDisable && modStatus){
              if(val.completed && !resMod.isResDisable){
                val.enable = false;
                val.completed = true;
              }else{
                val.enable = true;
                val.completed = false;
              }
            }
            val.isResDisable = resModuleObj[0].isResDisable;           
          }
          
        }
       
      })
      moduleObj = updatedObj;
    }
    if(this.state.isSaved && !onEdit) steps.filter(s=>s.modified=false)
    let modified = false;
    let moduleName="";
    let isAllMad;
    let modifiedModuleIndex = steps.findIndex((s, i) => s.modified===true);
    let modifiedModule = moduleObj.filter(m => modifiedModuleIndex >= m.index)
    if(modifiedModule && modifiedModule.length>0){
      modified = true;
      moduleName = modifiedModule[modifiedModule.length-1].module;
    }
    
    for (let m = 1; m < moduleObj.length > 0; m++) { 

    /* updating module statuson edit and taking all steps from that module */
    let fltrSteps = steps.filter((s,sIndex)=>sIndex<moduleObj[m].index && sIndex>=moduleObj[m-1].index && s.ShouldBeRendered===true)
     /* on data lose scenarion mataning amber if mandatory is not filled */
     if(fltrSteps.length>0 && !isRetrieve){
      for(let s=0;s<fltrSteps.length;s++){
        let count=0;
        let scount = 0;
        isAllMad = false
        count = this.getValidation(fltrSteps[s],count,steps,{},"",true) 
        let stepIndex = steps.findIndex(p=>fltrSteps[s].id ==p.id)
        scount = this.getSubFieldValidation(fltrSteps[s],scount,steps,{},stepIndex,true)
        if(count>0 || scount>0){
          isAllMad = true
          break;
        }
       }
      
     }
    
     /* updating module status based on current index and completion  */
      if (currentStepIndex >= moduleObj[m].index && !isSave && !isAllMad) {       
          moduleObj[m - 1].completed = true;
          moduleObj[m - 1].enable = false;
          moduleObj[m - 1].disabled = false;
          moduleObj[m].enable = true;
          moduleObj[m].disabled = false; 
       
      } 
      /* updating all module status  in loop if any changes on me and my household*/
      if ((moduleObj[m - 1].completed || moduleObj[m - 1].enable) && modified 
          && moduleName === constants.meAndMyHHMod && isDependent) {
          moduleObj[m - 1].completed = false;           
          moduleObj[m - 1].enable = true;
          moduleObj[m].disabled = true;
          if (moduleObj[m].enable) {
            moduleObj[m].enable = true
            moduleObj[m].disabled = true;
          } else {
            moduleObj[m].enable = false;
          }            
         
        }
    
    }
    /* any module edit then updating the status  */
    if(moduleName){
      let mObj = moduleObj.filter(m=>m.module===moduleName);     
      if(mObj && mObj.length>0){
        mObj[0].enable = true;
        mObj[0].completed = false;
        mObj[0].disabled = false;

      }
    }
        
  }
 

/*  enable or disable the submit if any module in enable mode means in amber color */
this.setState({submitInfo:false})
 let incomplete = false
  for(let p=0;p<moduleObj.length;p++){
    if(!moduleObj[p].completed && moduleObj[p].progressBar){
      incomplete = true;
      break;
    }
  }
  /* taking the submit page index from steps */
  let subIndex = steps.findIndex(sm=>sm.module && sm.module.value===constants.summaryMod)
    let disSteps = subIndex >0 ? steps.filter((s,i)=>i>=subIndex):[];
     /* making to render or not based on module status */
  if(incomplete){
    disSteps.filter(s=>s.ShouldBeRendered = false)
  }else{
    disSteps.filter(s=>s.ShouldBeRendered = true)
  }
if(incomplete){
  let modIndex = moduleObj.findIndex(m=>m.module === constants.summaryMod)
  moduleObj.forEach((m,i) => {
    if (i>=modIndex) {
      m.disabled = true;
    }
  })
  
  if(isNxtSummary && !isRetrieve){
    this.setState({submitInfo:true})
  }
}else{
 let summaryModule = moduleObj.filter(m=>m.module === constants.summaryMod)
 if(summaryModule && summaryModule.length>0) summaryModule[0].disabled = false
}
 /* once submit disabling previous modules and submit module  */
  if (this.state.submitCompleted) {
    moduleObj.forEach(m => {
      if (m.progressBar || m.module === constants.submitApp || m.module === constants.summaryMod) {
        m.disabled = true;
      }
    })
  }
  if(!Storage.getItem("trackingId") && steps[currentStepIndex] && steps[currentStepIndex].name === constants.summary_txt){
    let submitModule = moduleObj.filter(m=>m.module === constants.submitApp)
    if(submitModule && submitModule.length>0) submitModule[0].disabled = true
  }
  this.setState({ moduleData: moduleObj })
}
 autoPopulateMember = (steps,fieldUpdate,currentStepIndex) =>{
   /* @author Mounika
  below code is for auto populating the household custom component fields in next member pages*/
  let ccFields = [];
  steps.forEach(mainStep=>{       
     mainStep.sections.forEach(mainSection=>{
       let depTypeObj;
      if (mainSection.Dependency && mainSection.Dependency.length > 0) {
        depTypeObj = mainSection.Dependency.filter(d => d.DependencyType == constants.dep_type_count)[0];
      }
       if(depTypeObj && depTypeObj.DependencyType==constants.dep_type_count){
         ccFields = mainSection.fields;
       }
     })
  }); 
 

 let depSteps; 
  depSteps = steps.filter(s=>s.name.toLowerCase()===constants.hh_step_name.toLowerCase() && s.Dependency && s.Dependency.filter(d=>d.DependencyType===constants.dep_type_count)[0])
  depSteps && depSteps.forEach((dstep,i)=>{
   dstep.sections.forEach(dsec=>{
     dsec.fields.forEach(dfield=>{
       if(ccFields && ccFields[i]){
             if(!fieldUpdate){
              ccFields[i].subFields.forEach(sf=>{
                 if(sf.name===dfield.name) {
                   sf.currentValue = dfield.currentValue;
                 }
               })              
             }
             else {
              ccFields[i].subFields.forEach(sf=>{
                if(sf.name===dfield.name) {
                  dfield.currentValue=sf.currentValue;
                  //clearing error on back while populating values
                  dfield.errorMessage = "";
                  dfield.errorType = "";
                }
              })  
             }				      
       }
     })
   })
 })
this.setState({steps:steps})
/* @author Mounika
Auto populating fields in member page ends*/

 }

 updateFieldsLevelData = (field,members,section,mainField,steps) =>{
  if(field.component==="checkBoxGroup" && field.currentValue && Array.isArray(field.currentValue) && field.currentValue.length>0){

      for(let c=0;c<field.currentValue.length;c++){
        let val = members.filter(m=>m.personNameIndex === field.currentValue[c].personNameIndex);
        if(val.length>0){
          field.currentValue[c].personFullName = val[0].personFullName;
        }else{
            field.currentValue.splice(c,1)
            c--;
        }
      }
      if(mainField && mainField.subFields && mainField.subFields.length>0 && field.currentValue.length===0){
        if(section.fields.length>1){
          for(let f=0;f<section.fields.length;f++){
            if(section.fields[f].id === mainField.id){
              section.fields[f].currentValue=field.initialValue;
              section.fields[f].subFields && section.fields[f].subFields.forEach(sf=>{
                  sf.currentValue = sf.initialValue
                })
              section.fields.splice(f,1);
              f--;
            }
          }

        }else{
          section.ShouldNotBeRendered = true; 
          section.fields.forEach(field=>{
            field.currentValue=field.initialValue;
            field.subFields && field.subFields.forEach(sf=>{
              sf.currentValue = sf.initialValue
            })
          })        
          let depField = section.Dependency.filter(d=>d.DependencyType==="Visibility")[0];
          steps.forEach(step=>{
            step.sections.forEach(section=>{
              let fields = section.fields.filter(f=>f.id ===depField.DependencyID);
              if(fields.length>0) fields.filter(f=>f.currentValue=f.initialValue);
            })
          })

        }
      }
   }
 }
 updateRemoveMemberData = (steps,members) =>{
  steps.forEach(step=>{
    step.sections.forEach(section=>{
      section.fields.forEach(field=>{
      this.updateFieldsLevelData(field,members,section)      
       field.subFields && field.subFields.forEach(sf=>{
        this.updateFieldsLevelData(sf,members,section,field,steps);        
       })
      })
    })
  })
 }

 clearFieldLevelValuesOnNext = (steps,stepIndex) =>{
  if(stepIndex>=0){
    steps[stepIndex].sections.forEach(section=>{
      section.fields.forEach(field=>{
      
        steps.forEach(step=>{
          let depSes = step.sections.filter(
            s=>s.Dependency && s.Dependency.filter(d=>d.DependencyID==field.id && d.DependsOn!==constants.memDependsOn)[0]
          );
           if(depSes.length>0){
            depSes.forEach(sec=>{
             if(sec.ShouldNotBeRendered){
              sec.fields.forEach(dField=>{
                dField.currentValue = dField.initialValue;
                dField.errorMessage = ""
                dField.errorType = "";

                dField.subFields && dField.subFields.forEach(sf=>{
                  sf.currentValue = sf.initialValue
                  sf.errorMessage = ""
                  sf.errorType = "";
                 
                  
                })
                let depFields = step.sections.filter(
                  s=>s.Dependency && s.Dependency.filter(d=>d.DependencyID==dField.id)[0]
                );
                depFields && depFields.forEach(ddField=>{
                  ddField.currentValue = ddField.initialValue;  
                  ddField.errorMessage = ""
                  ddField.errorType = "";

                  ddField.subFields && dField.subFields.forEach(sff=>{
                    sff.currentValue = sff.initialValue
                    sff.errorMessage = ""
                    sff.errorType = "";
                  })         
                })
              })
  
             }
             
            })
          }
  
        })
        
      })
    })
  }
 

 }

 formingMembers = (members,headOfhouseholdInfo,hhMembersInfo) =>{
/* @author Mounika
       forming member array for showing the selected members in upcoming pages*/
       let headOfHouseHold = {}
       if (headOfhouseholdInfo) {
         headOfHouseHold = {
           label: headOfhouseholdInfo.firstName + ' ' + headOfhouseholdInfo.lastName + ' ' + (headOfhouseholdInfo.suffix ? headOfhouseholdInfo.suffix : ''),
           value: headOfhouseholdInfo.personNameIndex,
           personNameIndex: headOfhouseholdInfo.personNameIndex,
           age: calculateAge(headOfhouseholdInfo.dateOfBirth),
           gender: headOfhouseholdInfo.gender,
           isHead: true,
           dob:headOfhouseholdInfo.dateOfBirth,
           appDate:headOfhouseholdInfo.applicationStartDate
         };
       }
       
       members.push(headOfHouseHold);
      
       if (hhMembersInfo && hhMembersInfo.length > 0) {
         for (let i = 0; i < hhMembersInfo.length; i++) {
           if( hhMembersInfo[i]){
             let hhMember = {
               label: hhMembersInfo[i].firstName + ' ' + hhMembersInfo[i].lastName + ' ' + (hhMembersInfo[i].suffix ? hhMembersInfo[i].suffix : ''),
               value:hhMembersInfo[i].personNameIndex,
               personNameIndex:hhMembersInfo[i].personNameIndex,
               age: calculateAge(hhMembersInfo[i].dateOfBirth),
               gender: hhMembersInfo[i].gender,
               isHead: false,
               dob:hhMembersInfo[i].dateOfBirth
             }
             members.push(hhMember);
           }        
         }
       }
       this.setState({ members: members })
       return members
 }
 updateDashboardProgram = (obj) =>{
 // checking appType to get program selections
  let appType =  Storage.getItem('retrievalType');
  let retrievePrograms = this.state.programs
  //if renew or reprt a change means using retrieve object of program selection
  if(appType == constants.appType_report || appType == constants.appType_renew ){
    obj["snapProgram"] = retrievePrograms.snap
    obj["tanfProgram"] = retrievePrograms.tanf
    obj["healthcoverageProgram"] = retrievePrograms.healcare
    obj["energyAssistanceProgram"] = retrievePrograms.energyAssistance
  }else{
    // if first time doing apply benefit using tile data for programs
    let programs = JSONSteps.programList;
    if(obj["snapProgram"].toLowerCase() !== constants.yes.toLowerCase()){
      let prg = programs.filter(p=>p.programId=="P03" && p.checked)
      if(prg && prg.length>0){
        obj["snapProgram"] = constants.yes
      }
    }
    if(obj["tanfProgram"].toLowerCase() !== constants.yes.toLowerCase()){
      let prg = programs.filter(p=>p.programId=="P02" && p.checked)
      if(prg && prg.length>0){
        obj["tanfProgram"] = constants.yes
      }
    }
    if(obj["healthcoverageProgram"].toLowerCase() !== constants.yes.toLowerCase()){
      let prg = programs.filter(p=>p.programId=="P01" && p.checked)
      if(prg && prg.length>0){
        obj["healthcoverageProgram"] = constants.yes
      }
    }
    if(obj["energyAssistanceProgram"].toLowerCase() !== constants.yes.toLowerCase()){
      let prg = programs.filter(p=>p.programId=="P04" && p.checked)
      if(prg && prg.length>0){
        obj["energyAssistanceProgram"] = constants.yes
      }
    }
    // on refresh scenarion application  
    if(obj["snapProgram"] == "NO" && obj["tanfProgram"] == "NO" 
    && obj["healthcoverageProgram"] == "NO" && obj["energyAssistanceProgram"] == "NO"){
      obj["snapProgram"] = retrievePrograms.snap
      obj["tanfProgram"] = retrievePrograms.tanf
      obj["healthcoverageProgram"] = retrievePrograms.healcare
      obj["energyAssistanceProgram"] = retrievePrograms.energyAssistance
    }
  }
  

  return obj;
 }
  /* @author Mounika
    forming JSON object to Node API  */
  formingServerJSON = (steps, obj,stepIndex, isErrOrSave,isRetrive, isSave,isNxt,isAppSubmit) => {
    let memberJSON = [];
    let arrayKeys =[];
    obj['householdMemberInfo'] =[];
    let stepName = steps[stepIndex] && steps[stepIndex].name
    if(!isSave && stepName!== "summary"){
      steps = this.clearSubmitPageData(steps);
    }
/* @author Mounika
  below code is for auto populating the household custom component fields in next member pages*/
  let ccFields = [];
  steps.forEach(mainStep=>{       
     mainStep.sections.forEach(mainSection=>{
       let depTypeObj;
      if (mainSection.Dependency && mainSection.Dependency.length > 0) {
        depTypeObj = mainSection.Dependency.filter(d => d.DependencyType == constants.dep_type_count)[0];
      }
       if(depTypeObj && depTypeObj.DependencyType==constants.dep_type_count){
         ccFields = mainSection.fields;
       }
     })
  }); 
 

obj["healthcoverageProgram"] =  constants.no;
obj["tanfProgram"] = constants.no;
obj["snapProgram"] = constants.no;
obj["expeditedSnapProgram"] = constants.no;
obj["energyAssistanceProgram"] = constants.no;
// updates dashboard programs untill cross the gq page
 obj = this.updateDashboardProgram(obj)

this.setPrograms(obj,steps,stepIndex,isNxt,isRetrive,isAppSubmit);

/* @author Mounika
Auto populating fields in member page ends*/
let allMembers = this.updateMemberName(steps);
this.updateRemoveMemberData(steps,allMembers);
//this.clearFieldLevelValuesOnNext(steps,stepIndex);
this.clearTheEmtySteps(steps,isErrOrSave);

steps.forEach((step) => {
      let membJSONobj = {};
      let depTypeObj;
      if (step.Dependency && step.Dependency.length > 0) {
        depTypeObj = step.Dependency.filter(d => d.DependencyType == constants.dep_type_count)[0];
      }
      step.sections.forEach((section) => {
        let JSONobj = {};

        /* @author Mounika
        for multiple page checking and formin the JSON  */
       
            if (depTypeObj && depTypeObj.DependencyType == constants.dep_type_count) {
              if (section.fields.length > 0) {
                section.fields.forEach((field,fIndex) => {
                  if (field.api_key) {
                    let key = field.api_key;
                    let propertyArr = key && key.split(".");  
                    let memberData = allMembers.filter(am=>am.personNameIndex===step.personNameIndex)[0];
                    step.personFullName = memberData && memberData.personFullName;
                    if(step.name!==constants.hh_step_name && allMembers.length===1){
                       step.personNameIndex=1;
                    }                   
                     let person={
                      memberDetails:{
                        personFullName: memberData && memberData.personFullName,
                        personNameIndex:step.personNameIndex
                      },
                      personNameIndex : step.personNameIndex,
                      employmentMemberName : memberData && memberData.personFullName
                    }                 
                    if(membJSONobj[propertyArr[0]]){
                      membJSONobj[propertyArr[0]] = Object.assign(membJSONobj[propertyArr[0]],person) 
                    }else{
                      membJSONobj[propertyArr[0]] = person
                    }
                    /* @author Mounika
                      for custom components  mab be multiple components may load forming the array based no.of fields*/
                    if (field.isCustom) {
                      this.formCustomFields(field, membJSONobj, propertyArr,fIndex,section,allMembers);
                    } else {
                      /* @author Mounika
                        for other components or fields forming the json*/
                      let fieldObj = {}
                      if(field.subFields && field.subFields.length>0){
                        let subObj ={}
                        field.subFields.forEach(sf=>{
                          if(sf.api_key){
                            let key = sf.api_key;
                            let propertyArr = key && key.split(".");
                            subObj[propertyArr[1]] = sf.currentValue;         
                          }         
                        })
                        field.currentValue = subObj;
                        fieldObj = field.currentValue ?  field.currentValue:field.initialValue
                      }
                      else fieldObj[propertyArr[1]] = field.currentValue ?  field.currentValue:field.initialValue
                      if (membJSONobj[propertyArr[0]]) {
                        membJSONobj[propertyArr[0]] = Object.assign(
                          membJSONobj[propertyArr[0]],
                          fieldObj
                        );
                      } else membJSONobj[propertyArr[0]] = fieldObj;
                    }
                  }
                })
              }
            } else {
              if (section.fields.length > 0) {
                section.fields.forEach((field,fIndex) => {
                  if (field.api_key) {
                    let key = field.api_key;
                    let propertyArr = key && key.split(".");
                    if (propertyArr && propertyArr.length) {
                      if (propertyArr[1]) {
    
                        if (field.isCustom) {    
                          this.formCustomFields(field, obj, propertyArr,fIndex,section,allMembers);
                        }
                        else {
                          if(field.subFields && field.subFields.length>0){
                            let subObj ={}
                            field.subFields.forEach(sf=>{
                              if(sf.api_key){
                                let key = sf.api_key;
                                let propertyArr = key && key.split(".");
                                subObj[propertyArr[1]] = sf.currentValue;         
                              }         
                            })
                            field.currentValue = subObj;
                            JSONobj = subObj;
                          }
                          else
                            JSONobj[propertyArr[1]] = field.currentValue ? field.currentValue :field.initialValue;
                          if (obj[propertyArr[0]]) {
                            obj[propertyArr[0]] = Object.assign(
                              obj[propertyArr[0]],
                              JSONobj
                            );
                          } else obj[propertyArr[0]] = JSONobj;
                        }
                      } else {
                        obj[propertyArr[0]] = field.currentValue? field.currentValue :field.initialValue;
                      }
    
                    }
                  }
                });                
              }
              if(section.api_key){
                let key = section.api_key;
                let propertyArr = key && key.split(".");
                if(steps[stepIndex-1] && steps[stepIndex-1].name==="Authorization" && !isRetrive){
                  JSONobj[propertyArr[1]] = new Date();
                  section.currentValue = new Date();
                }else{
                  JSONobj[propertyArr[1]] = section.currentValue ? section.currentValue : new Date()
                  section.currentValue  =  new Date(JSONobj[propertyArr[1]])
                }
                if (obj[propertyArr[0]]) {
                  obj[propertyArr[0]] = Object.assign(
                    obj[propertyArr[0]],
                    JSONobj
                  );
              }
              section.text = section.textHeader + section.currentValue .toLocaleString("default",{month: '2-digit',day: '2-digit',year: 'numeric',minute: '2-digit',hour: '2-digit'})
            }
            }
    
      
      });
      if (depTypeObj && depTypeObj.DependencyType == constants.dep_type_count) {	
        memberJSON.push(membJSONobj);	
        let key = Object.keys(membJSONobj)	
        if(!arrayKeys.includes(key[0])){	
          arrayKeys.push(key[0])	
        }       	
      }      	
    });	
      
obj = this.combinedItems(memberJSON,arrayKeys,obj);
    
  

   
    /* @author Mounika
     esnap step updating based on previous submission*/
     let snapStep = steps.filter(s=>s.ProgramType===constants.prg_type);
    if(snapStep && snapStep.length>0){
      obj["expeditedSnapProgram"] = constants.yes;
    }else{
      obj["expeditedSnapProgram"] = constants.no;
    }  
    if(this.state.esnapSubmit){
      obj.esnapSubmit = true;
    }   
   
    obj["personNames"] = []; 
    let pageIndex = 0;
    if(stepIndex >= 0){
      pageIndex = stepIndex;
    }  
    obj["applicationState"] = JSON.stringify({ pageId: pageIndex }); 

    //this.updateDashboardProgram(obj)
    /** @author Nipjyoti
     * For show/hide of condition check boxes in submit 
     */
      if(obj["snapProgram"].toLowerCase() === constants.yes.toLowerCase() || obj["tanfProgram"].toLowerCase() === constants.yes.toLowerCase()){
        this.snapTanfChecboxes(steps, false)
      }else{
        this.snapTanfChecboxes(steps, true);
      }

    /**Show/hide end */
    let headOfhouseholdInfo = obj["headOfhouseholdInfo"];
    if(headOfhouseholdInfo){
      headOfhouseholdInfo.personNameIndex = 1;
       /**
     * personName mapping for onretreive data (Applications, Changes and Renewals) 
     */
      obj["personName"] = headOfhouseholdInfo.firstName+ " " +headOfhouseholdInfo.lastName+ " " +(headOfhouseholdInfo.suffix ? headOfhouseholdInfo.suffix : '');
      obj["headOfhouseholdInfo"] = headOfhouseholdInfo;
    } 
    let hhMembersInfo = ccFields//obj["householdMemberInfo"];
    /* @author Mounika
       forming member array for showing the selected members in upcoming pages*/
       let headOfHouseHold = {}
       if (headOfhouseholdInfo) {
         headOfHouseHold = {
           label: headOfhouseholdInfo.firstName + ' ' + headOfhouseholdInfo.lastName + ' ' + (headOfhouseholdInfo.suffix ? headOfhouseholdInfo.suffix : ''),
           value: headOfhouseholdInfo.personNameIndex,
           personNameIndex: headOfhouseholdInfo.personNameIndex,
           age: calculateAge(headOfhouseholdInfo.dateOfBirth),
           gender: headOfhouseholdInfo.gender,
           isHead: true,
           dob:headOfhouseholdInfo.dateOfBirth,
           appDate:headOfhouseholdInfo.applicationStartDate
         };
       }
       let members = []
       members.push(headOfHouseHold);
       let m=obj["householdMemberInfo"];
       if (hhMembersInfo && hhMembersInfo.length > 0 && m && m.length > 0) {
         for (let i = 0; i < hhMembersInfo.length; i++) {
           if( hhMembersInfo[i].currentValue && m[i]){
             let hhMember = {
               label: hhMembersInfo[i].currentValue.firstName + ' ' + hhMembersInfo[i].currentValue.lastName + ' ' + (hhMembersInfo[i].currentValue.suffix ? hhMembersInfo[i].currentValue.suffix : ''),
               value:m[i].personNameIndex,
               personNameIndex:m[i].personNameIndex,
               age: calculateAge(m[i].dateOfBirth),
               gender: m[i].gender,
               isHead: false,
               dob:m[i].dateOfBirth
             }
             //if(m[i] && m[i].personNameIndex) m[i].personNameIndex = hhMember.personNameIndex;       
             members.push(hhMember);
           }        
         }
       }
    this.memberBasedUpdatingGQ(steps, members,isRetrive);
    this.setState({ members: members })

    let memList = []	
    members && members.forEach(mem=>{	
      let member={	
        personNameIndex:mem.personNameIndex,	
        personFullName:mem.label	
      }	
      memList.push(member)	
    })	
    obj["personNames"] =memList;
    let fetchModule = this.state.moduleData.filter(m => m.module === constants.resourceMod);
    let fectchModuleData;
    if(fetchModule.length > 0){
      fectchModuleData = fetchModule[0];
    }
    obj["resDisable"] = fectchModuleData ? fectchModuleData.isResDisable : false;
    obj["language"] = Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') :"en"
    obj.modules = this.state.moduleData 
    obj["applicationType"] = Storage.getItem('retrievalType') ? Storage.getItem('retrievalType') : "Application" // will update once report change and renew gets completes
    return obj;
  }

  setErrorMessage = (sfield,rule,count,isPrg) =>{
    if(isPrg){
      count++
    }else{
      sfield.errorMessage = rule.message;
      sfield.errorType = rule.validation;
      count++
    }
   return count;
  }

//zip code validation
zipValidate = (validateRule, currentValue, errorMessage, errorType) => {
  var filter = new RegExp(validateRule);
  if(validateRule === "^\\d{5}(?:[-]\\d{4})?$"){
    if(currentValue.includes("-")){
      if(!filter.test(currentValue)){
        return {
          message : errorMessage,
          type : errorType
        }
      }
    }else{
      if(!(currentValue.length === 9)){
        return {
          message : errorMessage,
          type : errorType
        }
      }
      var reg = new RegExp('^[0-9]*$');
      if(!(reg.test(currentValue))){
        return {
          message : errorMessage,
      type : errorType
        }
      }
    }
  }
  else{
    return {
      message : errorMessage,
      type : errorType
    }
  }
}

einValidate = (validateRule, currentValue, errorMessage, errorType) => {
  var filter = new RegExp(validateRule);
  if (currentValue.includes("-")) {
    let arr = currentValue.split("-");
    let checkZero = /^0*$/.test(arr[1]);
    if(checkZero){
      return {
        message : errorMessage,
        type : errorType
      }			
    }else if (!filter.test(currentValue)) {
      return {
        message : errorMessage,
        type : errorType
      }
    }
  } else {
    if (!(currentValue.length === 9)) {
      return {
        message : errorMessage,
        type : errorType
      }
    }		
  }
}

documentOffsetTop = (element) => {
  return element.offsetTop +
    (element.offsetParent ? this.documentOffsetTop(element.offsetParent) : 0);
};

// added below code for scroll to first error field/subField
scrollToElement = (id,sheight) =>{  
   let top =  0;
   let checkId = document.getElementById(id)
   if(checkId){
    top = this.documentOffsetTop(document.getElementById(id)) - (window.innerHeight / 5) -sheight;
   } 
   window.scrollTo(0, top);
    if(id){ 
      /* createSetTimeoutPolyFill(() => {
        scrollToElement(id,0)
        document.getElementById(id) && document.getElementById(id).focus();
      },100)  */
      createSetTimeoutPolyFill(() => {
        document.getElementById(id) && document.getElementById(id).focus();
      },500)
  }
  
   
}

//looping current step to get first error field id from the page
  scrollToErrorField = (step) => {
    setImmediate(() => {      
      if (step && step.sections && step.sections) {
        let secs = step.sections;
        let isErr = false;
        for (let s = 0; s < secs.length; s++) {
          if (secs[s].fields.length > 0) {
            for (let e = 0; e < secs[s].fields.length; e++) {
              let field = secs[s].fields[e];
              if (field.errorMessage) {                
                  this.scrollToElement(field.id,0)
                  isErr = true; 
                break;
              }
             if(isErr) break;
            }
          }
          if(isErr) break;
        }
      }
    });
  };

 /* added below code to get sections height which are before error sections and
 doing minus of that height while scrolling to error field */
  getSectionsHeight = (secs,isArr) =>{
    let sheight = 0;
    if(secs && secs.length>1){     
      if(!isArr){
        secs.pop();
        secs.shift();
      }    
      secs.forEach(s=>{
        sheight = document.getElementById(s.id) && document.getElementById(s.id).offsetHeight + sheight;
      })
    }    
    return sheight;
  }
  //looping current step to get first error sub field id from the page
  scrollToErrorSubField = (step,currentStepIndex) => {
    let deptype = step.Dependency && step.Dependency.filter(d=>d.DependencyType===constants.dep_type_count);
    let isAccpage = false;
    if(deptype && deptype.length>0){
      isAccpage = true
    }
    setImmediate(() => {      
      if (step && step.sections && step.sections) {
        let secs = step.sections;       
        let isErr = false;
        let sections = [];
        for (let s = 0; s < secs.length; s++) {   
          if(!secs[s].ShouldNotBeRendered) sections.push(secs[s])       
          if (secs[s].fields.length > 0) {
            for (let e = 0; e < secs[s].fields.length; e++) {
              let field = secs[s].fields[e];
              secs[s].isError = false;
              if(field.subFields && field.subFields.length>0){
                let subFlds = field.subFields;
                for(let sf=0;sf<subFlds.length;sf++){               
                  if (subFlds[sf].errorMessage) {                  
                      isErr = true; 
                      let sheight =0;
                      if(secs[s].isAccordion && isAccpage){
                        sheight=this.getSectionsHeight(sections)
                        //added below code to reset intial value and updat
                        secs[s].isNotCollapsed = false;
                        this.onAccordionCompChange(secs[s].id,currentStepIndex,true);
                      }
                      this.scrollToElement(subFlds[sf].id,sheight)                     
                    break;
                  }
                 if(isErr) break;
                }
              }             
             if(isErr) break;
            }
          }
          if(isErr) break;
        }
      }
    });
  };

   /* @author Raju
      step level validation*/
  getValidation = (step, count, steps, obj, currentStepIndex,isPrg) => {
    let allMembers = this.updateMemberName(steps);
    step && step.sections && step.sections.forEach(section => {
      if (section.fields.length > 0) {
        if (section.ShouldNotBeRendered === undefined || section.ShouldNotBeRendered === false) {
          section.fields.forEach((sfield) => {
            var fieldDependencyFlag  = false;
            if (sfield.ShouldNotBeRendered) {
              fieldDependencyFlag = true;
              //const currentVal = this.getFieldDependencyValue(section, step);
              var fDepId= sfield.Dependency && sfield.Dependency.length>0 && sfield.Dependency[0].DependencyID;
              if(!fDepId){
                return;
              }
              var sectionID = fDepId.split(".").slice(0, 2).join(".");
              var dependencyField = step.sections.filter(
                (x) => x.id == sectionID
              )[0];
              var field = dependencyField && dependencyField.fields && dependencyField.fields.filter((x) => x.id == fDepId)[0];
              let currentVal;
              if (field && field.currentValue !== undefined) {
                currentVal = field && field.currentValue && field.currentValue;
                if (typeof currentVal === constants.stringVal) {
                  currentVal = currentVal.toLowerCase()
                }
              }

              let sectionDepValue = sfield.Dependency && sfield.Dependency.filter(d=>d.DependencyValue.toLowerCase())[0];
              if (sectionDepValue === currentVal) {
                if(!sfield.disabled){
                  sfield && sfield.validations && sfield.validations.forEach(rule => {
                    if(rule.toggleValidation && rule.toggleValidation === "disable"){
                      sfield.errorMessage = '';
                      sfield.errorType = '';
                      return;
                    }
                    if (rule.validation == constants.is_mand) {
                      if (sfield.currentValue === undefined || sfield.currentValue === constants.empty_space || sfield.currentValue.length == 0) {
                        count = this.setErrorMessage(sfield,rule,count,isPrg)
                      }
                    }
                    
                    if (rule.validation === constants.has_spaces) {
                      var filter = new RegExp(rule.validateRule);
                      if (sfield && sfield.currentValue && sfield.currentValue.match(filter)) {
                        count = this.setErrorMessage(sfield,rule,count,isPrg)
                      }
                    }
                    if (rule.validation === constants.check_regex) {
                      if(sfield.currentValue){
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(sfield.currentValue)) {
                          let v = this.zipValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                          if(v){
                            count = this.setErrorMessage(sfield,rule,count,isPrg)
                          }
                        }
                      }
                      
                    }

                    if (rule.validation === constants.check_EIN) {
                      if (sfield.currentValue) {
                        if(rule.validateRule === constants.regex_EIN){
                          let v = this.einValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                          if(v){
                            count = this.setErrorMessage(sfield,rule,count,isPrg)
                          }
                        }
                      }
                    }

                    if (rule.validation === constants.is_numeric) {
                      if(sfield.currentValue){
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(sfield.currentValue)) {
                          count = this.setErrorMessage(sfield,rule,count,isPrg)
                        }
                      }
                     
                    }
                  });
                }
                
              }

            }
            if(!fieldDependencyFlag){
              if(!sfield.disabled){
            sfield && sfield.validations && sfield.validations.forEach(rule => {
              if(rule.toggleValidation && rule.toggleValidation === "disable"){
                sfield.errorMessage = '';
                sfield.errorType = '';
                return;
              }
              if (rule.validation == constants.is_mand) {
                if (sfield.currentValue === null || sfield.currentValue === undefined || sfield.currentValue === constants.empty_space || (sfield.currentValue && sfield.currentValue.length == 0)) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }
              if (rule.validation === constants.has_spaces) {
                var filter = new RegExp(rule.validateRule);
                if (sfield && sfield.currentValue && sfield.currentValue.match(filter)) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }

              if (rule.validation === constants.check_regex) {
                if(sfield.currentValue){
                  var filter = new RegExp(rule.validateRule);
                  if (!filter.test(sfield.currentValue)) {
                    let v = this.zipValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                    if(v){
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  }
                  
                }
              }

              if (rule.validation === constants.check_EIN) {
                if (sfield.currentValue) {
                  if(rule.validateRule === constants.regex_EIN){
                    let v = this.einValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                    if(v){
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  }
                }
              }

              if (rule.validation === constants.is_numeric) {
                if(sfield.currentValue){
                  var filter = new RegExp(rule.validateRule);
                  if (!filter.test(sfield.currentValue)) {
                    count = this.setErrorMessage(sfield,rule,count,isPrg)
                  }
                }               
              }

                if (rule.validation === constants.test_predefined) {
                  rule.definedValues.forEach((val) => {
                    // let lowerfCurrentVal = sfield.currentValue && (sfield.currentValue).toLowerCase();
                    if(sfield.currentValue && sfield.currentValue.toLowerCase().includes(val.toLowerCase())){
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  })
                }

              if (rule.validation === 'minLength' && rule.minLength) {
                if (sfield.currentValue && sfield.currentValue.length < parseInt(rule.minLength, 10) && sfield.currentValue.length > 0) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }

              if (rule.validation == constants.vad_type_name) {
                var headOfhouseholdSignature = constants.empty_space;
                if (allMembers && allMembers.length>0) {
                  headOfhouseholdSignature = allMembers[0].personFullNameSignature
                }

                if (sfield.currentValue && sfield.currentValue !== headOfhouseholdSignature) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }
            });
          }
          }
          })
        }

        else if (section.ShouldNotBeRendered === true) {
          const currentVal = this.getSectionDependencyValue(section, step);
          let sectionDepValue =  section.Dependency && section.Dependency.filter(d=>d.DependencyValue && d.DependencyValue.toLowerCase())[0];
          if (currentVal !== undefined) {
            if (sectionDepValue === currentVal) {
              if (section.fields.length > 0) {
                section.fields.forEach((dfield) => {
                  if(!dfield.disabled){
                  dfield && dfield.validations && dfield.validations.forEach(rule => {
                    if(rule.toggleValidation && rule.toggleValidation === "disable"){
                      dfield.errorMessage = '';
                      dfield.errorType = '';
                      return;
                    }
                    if (rule.validation == constants.is_mand) {
                      if (dfield.currentValue === undefined || dfield.currentValue === constants.empty_space || dfield.currentValue.length == 0) {
                        count = this.setErrorMessage(dfield,rule,count,isPrg)
                      }
                    }
                    if (rule.validation === constants.has_spaces) {
                      var filter = new RegExp(rule.validateRule);
                      if (dfield.currentValue.match(filter)) {
                        count = this.setErrorMessage(dfield,rule,count,isPrg)
                      }
                    }
                    if (rule.validation === constants.check_regex) {
                      if(dfield.currentValue){
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(dfield.currentValue)) {
                          let v = this.zipValidate(rule.validateRule, dfield.currentValue, rule.message, rule.validation)
                          if(v){
                            count = this.setErrorMessage(dfield,rule,count,isPrg)
                          }
                      }                      
                    }
                  }

                  if (rule.validation === constants.check_EIN) {
                    if (dfield.currentValue) {
                      if(rule.validateRule === constants.regex_EIN){
                        let v = this.einValidate(rule.validateRule, dfield.currentValue, rule.message, rule.validation)
                        if(v){
                          count = this.setErrorMessage(dfield,rule,count,isPrg)
                        }
                      }
                    }
                  }

                    if (rule.validation === constants.is_numeric) {
                      if(sfield.currentValue){
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(sfield.currentValue)) {
                          count = this.setErrorMessage(dfield,rule,count,isPrg)
                        }
                      }
                     
                    }
                  });
                }
                })
              }
            }
          }
        }
      }
    })
    if(!isPrg) this.scrollToErrorField(step,currentStepIndex);
    this.setState({ steps: steps });
    return count;
  }
  
   getSubFieldValidation = (step, count, steps, obj, currentStepIndex,isPrg) => {
    let allMembers = this.updateMemberName(steps);
    step && step.sections && step.sections.forEach(section => {
		section.fields.forEach(field =>{
			if(section.ShouldNotBeRendered===false){
		if (field.subFields && field.subFields.length > 0) {
        if (field.ShouldNotBeRendered === undefined || field.ShouldNotBeRendered === false) {
          field.subFields.forEach((sfield) => {
            var fieldDependencyFlag  = false;
            if (sfield.ShouldNotBeRendered) {
              fieldDependencyFlag = true;
              //const currentVal = this.getFieldDependencyValue(section, step);
              var fDepId= sfield.Dependency && sfield.Dependency.length>0 && sfield.Dependency[0].DependencyID;
              var sectionID = fDepId.split(".").slice(0, 2).join(".");
              var dependencyField = step.sections.filter(
                (x) => x.id == sectionID
              )[0];
              var field = dependencyField && dependencyField.fields && dependencyField.fields.filter((x) => x.id == fDepId)[0];
              let currentVal;
              if (field && field.currentValue !== undefined) {
                currentVal = field && field.currentValue && field.currentValue;
                if (typeof currentVal === constants.stringVal) {
                  currentVal = currentVal.toLowerCase()
                }
              }

              let sectionDepValue = sfield.Dependency && sfield.Dependency.filter(d=>d.DependencyValue.toLowerCase())[0];
              if (sectionDepValue === currentVal) {
                sfield && sfield.validations && sfield.validations.forEach(rule => {
                  if(rule.toggleValidation && rule.toggleValidation === "disable"){
                    sfield.errorMessage = '';
                    sfield.errorType = '';
                    return;
                  }
                  if (rule.validation == constants.check_dateRange) {
                    let flag = false;
                    flag = checkDateValidation(rule, true, sfield, currentStepIndex);
                    if(flag){
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  }
                  if (rule.validation == constants.is_mand && !sfield.ShouldNotBeRendered) {
                    if (sfield.currentValue === undefined || sfield.currentValue === constants.empty_space || sfield.currentValue && sfield.currentValue.length == 0 || sfield.currentValue === 0) {
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  }

                  if (rule.validation === constants.has_spaces) {
                    var filter = new RegExp(validateRule.validateRule);
                    if (sfield && sfield.currentValue && sfield.currentValue.match(filter)) {
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  }
                  if (rule.validation === constants.check_regex) {
                    if(sfield.currentValue){
                      var filter = new RegExp(validateRule.validateRule);
                      if (!filter.test(sfield.currentValue)) {
                        let v = this.zipValidate(validateRule.validateRule, sfield.currentValue, rule.message, rule.validation)
                        if(v){
                          count = this.setErrorMessage(sfield,rule,count,isPrg)
                        }
                      }                      
                    }
                  }

                  if (rule.validation === constants.check_EIN) {
                    if (sfield.currentValue) {
                      if(rule.validateRule === constants.regex_EIN){
                        let v = this.einValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                        if(v){
                          count = this.setErrorMessage(sfield,rule,count,isPrg)
                        }
                      }
                    }
                  }

                  if (rule.validation === constants.is_numeric) {
                    if(sfield.currentValue){
                      var filter = new RegExp(rule.validateRule);
                      if (!filter.test(sfield.currentValue)) {
                        count = this.setErrorMessage(sfield,rule,count,isPrg)
                      }
                    }
                   
                  }
                });
              }

            }
            if(!fieldDependencyFlag){
            sfield && sfield.validations && sfield.validations.forEach(rule => {
              if(rule.toggleValidation && rule.toggleValidation === "disable"){
                sfield.errorMessage = '';
                sfield.errorType = '';
                return;
              }
              if (rule.validation == constants.check_dateRange) {
                let flag = false;
                flag = checkDateValidation(rule, true, sfield, currentStepIndex);
                if(flag){
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }
              if (rule.validation == constants.is_mand) {
                if (sfield.currentValue === null || sfield.currentValue === undefined || sfield.currentValue === constants.empty_space || (sfield.currentValue && sfield.currentValue.length == 0)) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }
              if (rule.validation === constants.has_spaces) {
                var filter = new RegExp(rule.validateRule);
                if (sfield && sfield.currentValue && sfield.currentValue.match(filter)) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }

              if (rule.validation === constants.check_regex) {
                if(sfield.currentValue){
                  var filter = new RegExp(rule.validateRule);
                  if (!filter.test(sfield.currentValue)) {
                    let v = this.zipValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                    if(v){
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  }
                }
              }

              if (rule.validation === constants.check_EIN) {
                if (sfield.currentValue) {
                  if(rule.validateRule === constants.regex_EIN){
                    let v = this.einValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                    if(v){
                      count = this.setErrorMessage(sfield,rule,count,isPrg)
                    }
                  }
                }
              }

              if (rule.validation === constants.is_numeric) {
                if(sfield.currentValue){
                  var filter = new RegExp(rule.validateRule);
                  if (!filter.test(sfield.currentValue)) {
                    count = this.setErrorMessage(sfield,rule,count,isPrg)
                  }
                }
                
              }

                    if (rule.validation === constants.test_predefined) {
                      rule.definedValues.forEach((val) => {
                        if(sfield.currentValue && sfield.currentValue.toLowerCase().includes(val.toLowerCase())){
                          count = this.setErrorMessage(sfield,rule,count,isPrg)
                        }
                      })
                    }

              if (rule.validation === 'minLength' && rule.minLength) {
                if (sfield.currentValue && sfield.currentValue.length < parseInt(rule.minLength, 10) && sfield.currentValue.length > 0) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }

              if (rule.validation == constants.vad_type_name) {
                var headOfhouseholdSignature = constants.empty_space;
                if (allMembers && allMembers.length>0) {
                  headOfhouseholdSignature = allMembers[0].personFullNameSignature
                }

                if (sfield.currentValue && sfield.currentValue !== headOfhouseholdSignature) {
                  count = this.setErrorMessage(sfield,rule,count,isPrg)
                }
              }

              if(rule.validation === constants.IsNotEmpty){
                if (sfield.currentValue ) {
                  for(let i= 0; i < sfield.currentValue.length; i++){
                      let val = sfield.currentValue[i];
                      if(!val.fundValue || parseFloat(val.fundValue) === 0){
                        if(!isPrg){
                          val.error =  rule.message   
                          val.errorType =  rule.validation 
                          count++
                        }  else{
                          count++
                        }                      
                        //count = this.setErrorMessage(sfield,rule,count,isPrg)
                      } else {
                        val.error =  ""   
                        val.errorType =  ""  
                        sfield.errorMessage ="";
                        sfield.errorType ="";
                      }  
                  }              
                }
              }
              
              if (rule.validation === constants.percCheck) {
                if (sfield.currentValue && sfield.currentValue.length>0) {
                  let perc =0;
                  let zeroCheck =false
                  for(let i= 0; i < sfield.currentValue.length; i++){
                      let val = sfield.currentValue[i];
                      let percentageOfOwnership = parseInt(val.percentageOfOwnership);
                      perc = val.percentageOfOwnership ? perc + percentageOfOwnership:perc + 0;
                      if(!val.percentageOfOwnership || percentageOfOwnership === 0){
                        zeroCheck = true;
                        let error = sfield.validations.filter(v=>v.validation===constants.zerPercCheck)[0] 
                        if(!isPrg){
                          val.error =  error.message   
                          val.errorType =  error.validation 
                        }                   
                        count = this.setErrorMessage(sfield,error,count,isPrg)
                      }else{
                        val.error =  ""   
                        val.errorType =  ""  
                      }
                  }
                  if(perc !== 100 && !zeroCheck){
                    count = this.setErrorMessage(sfield,rule,count,isPrg)
                  } else if(!zeroCheck){
                    sfield.errorMessage ="";
                    sfield.errorType ="";
                  }                
                }
              }
            });
          }
          })
        }

        else if (field.ShouldNotBeRendered === true) {
          const currentVal = this.getSectionDependencyValue(field, step);
          let sectionDepValue =  field.Dependency && field.Dependency.filter(d=>d.DependencyValue && d.DependencyValue.toLowerCase())[0];
          if (currentVal !== undefined) {
            if (sectionDepValue === currentVal) {
              if ( field.subFields.length > 0) {
                 field.subFields.forEach((dfield) => {
                  dfield && dfield.validations && dfield.validations.forEach(rule => {
                    if(rule.toggleValidation && rule.toggleValidation === "disable"){
                      dfield.errorMessage = '';
                      dfield.errorType = '';
                      return;
                    }
                    if (rule.validation == constants.check_dateRange) {
                      let flag = false;
                      flag = checkDateValidation(rule, true, dfield, currentStepIndex);
                      if(flag){
                        count = this.setErrorMessage(dfield,error,count,isPrg)
                      }
                    }
                    if (rule.validation == constants.is_mand) {
                      if (dfield.currentValue === undefined || dfield.currentValue === constants.empty_space || dfield.currentValue.length == 0) {
                        count = this.setErrorMessage(dfield,error,count,isPrg)
                      }
                    }
                    if (rule.validation === constants.has_spaces) {
                      var filter = new RegExp(rule.validateRule);
                      if (dfield.currentValue.match(filter)) {
                        count = this.setErrorMessage(dfield,error,count,isPrg)
                      }
                    }
                    if (rule.validation === constants.check_regex) {
                      if(dfield.currentValue){
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(dfield.currentValue)) {
                          let v = this.zipValidate(rule.validateRule, dfield.currentValue, rule.message, rule.validation)
                          if(v){
                            count = this.setErrorMessage(dfield,error,count,isPrg)
                          }
                        }
                      }
                    }
                    if (validateRule.validation === constants.check_EIN) {
                      if (dfield.currentValue) {
                          if(validateRule.validateRule === constants.regex_EIN){
                            let v = this.einValidate(validateRule.validateRule, event.currentTarget.value, validateRule.message, validateRule.validation)
                            if(v){
                              count = this.setErrorMessage(dfield,error,count,isPrg)
                            }
                          }
                      }
                    }
                    if (rule.validation === constants.is_numeric) {
                      if(dfield.currentValue){
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(dfield.currentValue)) {
                          count = this.setErrorMessage(dfield,error,count,isPrg)
                        }
                      }
                      
                    }
                  });
                })
              }
            }
          }
        }
      }
      if (field.validations && field.validations.length > 0) {
        let checkCurrency = field.validations.filter(v =>v.validation == "currencyCheck");
        if (checkCurrency.length > 0) {
          let flag = false;
          field.subFields && field.subFields.forEach((sf) => {
            if (sf.type === "currency") {
              if (parseFloat(sf.currentValue) > 0)
              flag = true;
            }
          })
          if (!flag) {
            count = this.setErrorMessage(field,checkCurrency[0],count,isPrg)            
          } else {
            field.errorMessage = "";
            field.errorType = "";
          }
        }
      }
    }
			
		})
    })
    if(!isPrg) this.scrollToErrorSubField(step,currentStepIndex);
    this.setState({ steps: steps });
    return count;
  }
  
/* @author Raju - return dependecyValue of section or fields*/ 

getSectionDependencyValue = (sect, step) => {
  let section = sect;
  var sectionID = section.Dependency && section.Dependency[0].DependencyID.split(".").slice(0, 2).join(".");
  var dependencySection = step.sections.filter(
    (x) => x.id == sectionID
  )[0];
  var field = dependencySection && dependencySection.fields && dependencySection.fields.filter((x) => x.id == section.DependencyID)[0];
  let currentVal;
  if (field && field.currentValue !== undefined) {
    currentVal = field && field.currentValue && field.currentValue;
    if (typeof currentVal === constants.stringVal) {
      currentVal = currentVal.toLowerCase()
    }
  }
  return currentVal;
}

 /* @author Raju
       address validation service call*/
  callAddressValidation(addressObj) {
    if (true) {
      return addressSuggestionsService(addressObj)
    } else {
      return new Promise((res, rej) => {
        res({ statusCode: 404 })
      })
    }
  }

  /* @author Raju
       Need modification for object format*/

  addressValidation = (val, id, currentStepIndex) => {
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }

    let addressObj = {}
    var sid = id.split(".").slice(0, 2).join(".");
    var section = JSONSteps.steps[currentStepIndex].sections.filter(
      (x) => x.id == sid
    )[0];
    section.fields.forEach(fieldObj => {
      var sfid = id.split(".").slice(0, 3).join(".");

      if(fieldObj && fieldObj.subFields && fieldObj.subFields.length > 0 && fieldObj.id === sfid){
        for(let subId=0; subId<fieldObj.subFields.length; subId++){
          if(fieldObj.subFields[subId].name === "addressLine1"){
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if(fieldObj.subFields[subId].name === "addressLine2"){
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if(fieldObj.subFields[subId].name === "city"){
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if(fieldObj.subFields[subId].name === "state"){
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if(fieldObj.subFields[subId].name === "zipCode"){
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if(fieldObj.subFields[subId].name === "county"){
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
        }
      } else if(!fieldObj.subFields){
        if (fieldObj.api_key) {
          let key = fieldObj.api_key;
          let propertyArr = key && key.split(".");
          if(fieldObj.currentValue)
            addressObj[propertyArr[1]] = fieldObj.currentValue
          else 
            addressObj[propertyArr[1]] = fieldObj.initialValue
        }
      }
    });
    var field = section.fields.filter((x) => x.id == id)[0];
    this.callAddressValidation(addressObj).then(response => {
      //grab the results
      //create the modal
      if (response && response.statusCode === 200) {
        var sid = id.split(".").slice(0, 2).join(".");;
        var section = JSONSteps.steps[currentStepIndex].sections.filter(
          (x) => x.id == sid
        )[0];
        var field = section.fields.filter((x) => x.id == id)[0];
        if(field === undefined){
          if(section.fields.length > 1){
            var sfid = id.split(".").slice(0, 3).join(".");
            var newField = section.fields.filter((x) => x.id == sfid)[0];
            field = newField.subFields.filter(x => x.id == id)[0];
          }else{
            field = section.fields[0].subFields.filter((x) => x.id == id)[0];
          }
        }
        field.addressValidData = [];
        field.addressValidData.push(response.data);
        this.setState({ steps: steps });
      }
    }).catch(e => {
      this.setState({error : e});
    })
  }

  onChangedDataMap = (id, currentStepIndex) => {
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    var sid = id && id.split(".").slice(0, 2).join(".");
    var section = JSONSteps.steps[currentStepIndex].sections.filter((x) => x.id == sid)[0];
    if(section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.length > 0){
      if(section.fields.length > 1){
        var sfid = id.split(".").slice(0, 3).join(".");
        var newField = section.fields.filter((x) => x.id == sfid)[0];
        var field = newField.subFields.filter(x => x.id == id)[0];
      }else{
        var field = section && section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.filter((x) => x.id == id)[0];
      }    
    } else {
      var field = section && section.fields && section.fields.filter((x) => x.id == id)[0];
    }
    var dataTarget = field.targetValue;
    if(dataTarget){
      //var fields = section.fields.filter((x) => x.id == sfid)[0];

      section && section.fields && section.fields.forEach(fieldObj => {
        var sfid = id.split(".").slice(0, 3).join(".");

        if(fieldObj && fieldObj.subFields && fieldObj.subFields.length > 0 && fieldObj.id === sfid){
          for(let subId=0; subId<fieldObj.subFields.length; subId++){
            if (dataTarget === constants.outpt_data) {
              if(fieldObj.subFields[subId].name === "addressLine1"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["addressLine1"];
              }
              if(fieldObj.subFields[subId].name === "addressLine2"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["addressLine2"];
              }
              if(fieldObj.subFields[subId].name === "city"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["city"];
              }
              if(fieldObj.subFields[subId].name === "state"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["state"];
              }
              if(fieldObj.subFields[subId].name === "zipCode"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["zipCode"];
              }
              if(fieldObj.subFields[subId].name === "county"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["county"];
              }
            }
            if (dataTarget === constants.input_data) {
              if(fieldObj.subFields[subId].name === "addressLine1"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["addressLine1"];
              }
              if(fieldObj.subFields[subId].name === "addressLine2"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["addressLine2"];
              }
              if(fieldObj.subFields[subId].name === "city"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["city"];
              }
              if(fieldObj.subFields[subId].name === "state"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["state"];
              }
              if(fieldObj.subFields[subId].name === "zipCode"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["zipCode"];
              }
              if(fieldObj.subFields[subId].name === "county"){
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["county"];
              }
            }
          }
        } else {
          if (fieldObj.api_key) {
            let key = fieldObj.api_key;
            let propertyArr = key && key.split(".");
            if (dataTarget === constants.outpt_data) {
              fieldObj.currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData[propertyArr[1]];
            }
            if (dataTarget === constants.input_data) {
              fieldObj.currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData[propertyArr[1]];
            }
          }
        }
      });
    }
    field.addressValidData = [];
    this.setState({ steps: steps });
  }

  onChangeSelectedMelissaData = (val, id, currentStepIndex, component) => {
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    if (val.target.id) {
      var dataTarget = val.target.id
      var sid = id && id.split(".").slice(0, 2).join(".");
      var section = JSONSteps.steps[currentStepIndex].sections.filter((x) => x.id == sid)[0];
      if (section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.length > 0) {
        if(section.fields.length > 1){
          var sfid = id.split(".").slice(0, 3).join(".");
          var newField = section.fields.filter((x) => x.id == sfid)[0];
          var field = newField.subFields.filter(x => x.id == id)[0];
        }else{
          var field = section && section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.filter((x) => x.id == id)[0];
        }
      } else {
        var field = section && section.fields && section.fields.filter((x) => x.id == id)[0];
      }
      field.targetValue = dataTarget;
      this.setState({ steps: steps });
    }
  }
  /* The below method is used to clear checkboxs in submit application page on first save */
  clearSubmitPageData = (steps) => {
    let currentTrackingId, applicationType;
    currentTrackingId = Storage.getItem("trackingId");
    applicationType = Storage.getItem("retrievalType");

    if(currentTrackingId == null && (applicationType == "ReportAChange" || applicationType =="Renew")){
      /* below line is to enabling submit button for report a change and renew flow */
      JSONSteps.isSubmitted = false;
      steps && steps.forEach( s => {
        if(s.name == constants.submitStepName){
          s.sections && s.sections.forEach(sec => {
            if(sec.name == "submitAppData"){
              sec.fields.forEach( f => {
                f.currentValue = null
              })
            }
          })
        }
      })
    }
    return steps;
  }

/**
 * author - Raju
 * To close ok and Cross icon clicked on the melissa Address popup modal
 */

  onCustomModalClose = (id, currentStepIndex) => {
    //return false;
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    var sid = id.split(".").slice(0, 2).join(".");
    var section = JSONSteps.steps[currentStepIndex].sections.filter(
      (x) => x.id == sid
    )[0];
    if(section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.length > 0){
      if(section.fields.length > 1){
        var sfid = id.split(".").slice(0, 3).join(".");
        var newField = section.fields.filter((x) => x.id == sfid)[0];
        var field = newField.subFields.filter(x => x.id == id)[0];
      }else{
        var field = section && section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.filter((x) => x.id == id)[0];
      }
    } else {
      var field = section.fields.filter((x) => x.id == id)[0];
    }
    field.addressValidData = [];
    this.setState({ steps: steps });
  }


  memberBasedUpdatingGQ = (steps, members,isRetrieve) => {
    var atleastOneMinor = false;
    var atleastOneFemale = false;
    var onlyHOH = false;

    members && members.forEach((mem,memIndex)=>{
        if(mem.age < 18){
              atleastOneMinor = true;
              return;
            }
    });

    members && members.forEach((mem,memIndex)=>{ 
    if((mem && mem.gender && mem.gender.toLowerCase() == "female")&& (mem && mem.age >= 11 && mem.age <= 59)){
          atleastOneFemale = true;
          return;
        }
    });

    if(members.length == 1){
      onlyHOH = true;
    }


    /***************************
     * Function Name: ruleBasedSectionRender
     * Params: fid:string = fields id, fielsNotRender:boolean = whether fields is visible or nt
     * Functionality: Below function is Clear selection if fields are hiddden
     * *************************/
    var ruleBasedSectionRender = (fid, fieldNotRender) => {
      steps.forEach(st=>{
        st.sections.forEach(sec=>{
          var curRenderVal = sec.ShouldNotBeRendered;
            if((sec.Dependency && sec.Dependency[0].DependencyID === fid)){
              if(fieldNotRender){
                sec.ShouldNotBeRendered = true;
              }else{
                sec.ShouldNotBeRendered = curRenderVal;
              }
              
            }
        })
      })
    }

      //Below code is to show/hide section/fields based on dependecy rule
      steps.forEach(step=>{
        step.sections.forEach(section=>{
          //FOr show hiding sections
          if(section.Dependency && section.Dependency.length > 0 
            && section.Dependency[0].DependencyRuleName 
            && section.Dependency[0].DependencyRuleName.includes("HasNoMember"))
          {
            if(onlyHOH){          
              section.ShouldNotBeRendered = true;
            }else{
              section.ShouldNotBeRendered = false;
            }
          }
          for(var i = 0 ;i < section.fields.length;i++ ) {

            var field =  section.fields[i];
            //if(field.id == "10.5.1") debugger; 
            if((field.Dependency && field.Dependency[0].DependencyRuleName)
            &&  (field.Dependency[0].DependencyRuleName.includes("HasNoMember"))
            && field.Dependency[0].DependencyID === ""){
            if(onlyHOH){          
              field.ShouldNotBeRendered = true;
              field.currentValue = "";
              ruleBasedSectionRender(field.id, field.ShouldNotBeRendered);
            }else{
              field.ShouldNotBeRendered = false;
              ruleBasedSectionRender(field.id, field.ShouldNotBeRendered);
            }
          }
            if((field.Dependency && field.Dependency[0].DependencyRuleName) 
              && ((field.Dependency[0].DependencyRuleName.includes("HasNoMinors"))
              &&  (field.Dependency[0].DependencyRuleName.includes("HasNoMember")))
              && field.Dependency[0].DependencyID === "")
            { 
                if(onlyHOH){          
                  field.ShouldNotBeRendered = true;
                  field.currentValue = "";
                  ruleBasedSectionRender(field.id, field.ShouldNotBeRendered);
                }else if(atleastOneMinor){
                  field.ShouldNotBeRendered = false;
                  ruleBasedSectionRender(field.id, field.ShouldNotBeRendered);

                }else{
                  field.ShouldNotBeRendered = true;
                  field.currentValue = "";
                  ruleBasedSectionRender(field.id, field.ShouldNotBeRendered);

                }
            }
            if((field.Dependency && field.Dependency[0].DependencyRuleName)
              &&  (field.Dependency[0].DependencyRuleName.includes("OnlyPregnant"))
              && field.Dependency[0].DependencyID === ""){
              if(atleastOneFemale){
                field.ShouldNotBeRendered = false;
                ruleBasedSectionRender(field.id, field.ShouldNotBeRendered);
              }else{
                field.ShouldNotBeRendered = true;
                field.currentValue = "";
                ruleBasedSectionRender(field.id, field.ShouldNotBeRendered);
              }
            }

            


          }
      })
    });


    // Below code is to extarct all dependency ids and keep it in array
    let depID = [];
    steps.forEach(step =>{
      step.sections.forEach(section=>{
        section.fields.forEach(field => {
          if(field.component === "checkBoxGroup" || field.component === "select"){
            depID.push(section.Dependency && section.Dependency.filter(d=>d.DependencyID)[0].DependencyID); 
            
          }

          if(field.subFields){
            field.subFields.forEach(sf => {
              if(sf.component === "checkBoxGroup" || sf.component === "select"){
                depID.push(section.Dependency && section.Dependency.filter(d=>d.DependencyID)[0].DependencyID);
              }
            })
          }
        })
      })
    })

    //Below code to find the fields with same id as dependency id and then check the dependency rule
    //of that field and perform action accordingly
    for(var i=0; i < depID.length; i++){
      steps.forEach(step => {
        step.sections.forEach(section => {
          section.fields.forEach(field => {
            let dependencyRule = field.Dependency && field.Dependency[0].DependencyRuleName;
            if((depID[i] === field.id && dependencyRule) 
                && (dependencyRule.includes("OnlyForMinors") 
                || dependencyRule.includes("OnlyPregnant")
                || dependencyRule.includes("ShowMembersOnly"))){
              let minorMem =  members.filter(mem => mem.age < 18);
              let onlyPregnant = members.filter(
                                  mem => (mem.age >= 11 && mem.age <= 59) && mem.gender.toLowerCase() == "female");
              let membersOnly =  members.filter(mem => !mem.isHead)
              steps.forEach(newStep => {
                newStep.sections.forEach( newSection => {
                  if(dependencyRule.includes("OnlyForMinors") && 
                  (newSection.Dependency && newSection.Dependency[0].DependencyID == field.id)){      
                    if(newSection.fields[0].subFields.length > 0 ){
                      newSection.fields[0].subFields.forEach(sf => {
                        //isMemDep check is added to check if its a memeber drop down or not
                        if(sf.component === "checkBoxGroup" || (sf.component === "select" && sf.isMemDep)){
                          sf.options = minorMem;                      
                        }
                      })
                    }else{
                      newSection.fields[0].options = minorMem;
                    }

                  }
                  if(dependencyRule.includes("OnlyPregnant") && 
                        (newSection.Dependency && newSection.Dependency[0].DependencyID == field.id)) {
                        if (newSection.fields.length > 0){
                            newSection.fields.forEach(field => {
                                if (field.subFields.length > 0) {
                                    field.subFields.forEach(sf => {                                      
                                        //isMemDep check is added to check if its a memeber drop down or not
                                        if (sf.component === "checkBoxGroup" || (sf.component === "select" && sf.isMemDep)) {
                                          sf.options = onlyPregnant; 
                                          let pregOptions = JSON.parse(JSON.stringify(onlyPregnant))
                                          this.setState({pregOptions:pregOptions})                                        
                                        }
                                    })
                                } else {
                                    field.options = onlyPregnant;
                                }
                            })
                        }
                }
                  if(dependencyRule.includes("ShowMembersOnly") && 
                  (newSection.Dependency && newSection.Dependency[0].DependencyID == field.id)){
                    
                    if(newSection.fields[0].subFields.length > 0 ){
                      newSection.fields[0].subFields.forEach(sf => {
                        //isMemDep check is added to check if its a memeber drop down or not
                        if(sf.component === "checkBoxGroup" || (sf.component === "select" && sf.isMemDep)){
                          sf.options = membersOnly;
                        }
                      })
                    }else{
                      newSection.fields[0].options = membersOnly;
                    }
                  }
                })
              })
            }
          })
        })
      })
    }

    //setting pregnant dropdown options on retieve case
  if(isRetrieve){
    let gqStep = steps.filter(s=>s.name===constants.gqStepName);
    if(gqStep && gqStep.length>0){
      gqStep[0].sections.forEach(sec=>{
        let fields = JSON.parse(JSON.stringify(sec.fields))
        let f = onRetreiveUpdateDropDownGQ(fields);
        sec.fields = f;
      })
    }
  }    
}

resetCurrentValue = (sections) =>{
  sections.forEach(section=>{
  section.fields.forEach(dField=>{
    dField.currentValue = dField.initialValue;
    dField.errorMessage = ""
    dField.errorType = "";
    dField.subFields && dField.subFields.forEach(sf=>{
      sf.currentValue = sf.initialValue
      sf.errorMessage = ""
      sf.errorType = "";
      if(sf.component === 'checkBoxList'){
        sf.options.forEach(opt => {
          opt.checked = false;
        })
      }  
      if(sf.ShouldNotBeRendered === false){
        sf.ShouldNotBeRendered = true;   
      }                     
    })
  })
   // for tax no need to remove extra fields
  if(!section.isLoop) section.fields.splice(1);
})
}
  clearTheEmtySteps = (steps,isErrOrSave) =>{
    
    steps.forEach((step, sIndex) => {
      step.sections.forEach(section => {
        section.fields.forEach(field => {
          if (field.component === "checkBoxGroup") {
            if (Array.isArray(field.currentValue) && field.currentValue.length > 0) {
              field.currentValue.forEach(f => {
                let stepExists = steps.filter(semp => semp.sections.filter(sEmp => sEmp.Dependency
                  && sEmp.Dependency.filter(dEmp => dEmp.DependencyID === field.id
                    && dEmp.DependsOn === constants.memDependsOn)[0])[0])
                let stepEnable = stepExists.filter(s => s.personNameIndex === f.personNameIndex);
                if (stepEnable.length > 0) {
                  stepEnable.filter(s => s.ShouldBeRendered = true);
                }
              })
              steps.forEach(depStep => {
                let depSections = depStep.sections.filter(sec => sec.Dependency &&
                  sec.Dependency.filter(d => d.DependencyID === field.id &&
                    d.DependsOn === constants.memDependsOn)[0]);
                if (depSections.length > 0) {
                  if(!isErrOrSave) depSections.filter(ss => ss.isNotCollapsed = false)
                  if (field.currentValue && field.currentValue.length > 0) {
                    let val = field.currentValue && field.currentValue.filter(v => v.personNameIndex === depStep.personNameIndex)
                    if (val.length > 0) {
                      depSections.filter(ss => ss.ShouldNotBeRendered = false)
                    } else {
                      if (depSections.length > 0) this.resetCurrentValue(depSections);
                      depSections.filter(ss => ss.ShouldNotBeRendered = true)
                    }
                  } else {
                    if (depSections.length > 0) this.resetCurrentValue(depSections);
                    depSections.filter(ss => ss.ShouldNotBeRendered = true)
                  }
                } else {
                  depSections.filter(ss => ss.ShouldNotBeRendered = true)
                }
              })
            }else{
              steps.forEach(depStep=>{
                let depSections = depStep.sections.filter(sec => sec.Dependency &&
                  sec.Dependency.filter(d => d.DependencyID === field.id &&
                    d.DependsOn === constants.memDependsOn)[0]);
                    if (depSections.length > 0) this.resetCurrentValue(depSections);
                    depSections.filter(ss => ss.ShouldNotBeRendered = true)
              })
            }
          }


        })
      })
    })    
    
      for(let m=0;m<steps.length;m++){  
        let pageEnable = true;  
        steps[m].sections.forEach(section=>{
          let enable = steps[m].sections.filter(sec=> sec.ShouldNotBeRendered===false && 
            sec.Dependency && sec.Dependency.filter(d=>d.DependsOn===constants.memDependsOn)[0])
           if(section.Dependency){
            let depM = section.Dependency.filter(dp=>dp.DependsOn===constants.memDependsOn);
            if(depM.length>0 && enable.length===0){
              pageEnable = false
            }else{
              if(enable.length > 0 && !isErrOrSave)
              if(!isErrOrSave) enable[0].isNotCollapsed = true;
              pageEnable = true
            }
           }
        })
        if (!pageEnable) {
          steps[m].ShouldBeRendered = false;
        }  
      } 
    return steps;
  }

  snapTanfChecboxes(steps,showVal){
    steps.forEach((step) => {
      step.sections.forEach((section) => {
        section.fields.forEach((f) => {
          if(f.Dependency && 
            f.Dependency[0].DependencyType === constants.DependancySNAP){
            f.ShouldNotBeRendered = showVal;
          }
        })
      })
    })
  }

  reportChangeAppCreation = (steps) =>{
    let modifiedInReport = steps.filter(s=>s.modifiedInReportChange===true);
    let modifiedRprt = false;
    let appType = Storage.getItem('retrievalType');
    let trackingId = Storage.getItem('trackingId')
    if(modifiedInReport && modifiedInReport.length>0 
      && appType === constants.appType_report && !trackingId){
      modifiedRprt = true;
    }
    return modifiedRprt;
  }

  goToStep = (stepIndex,isRetrive,isModule, sectionId,isSave,isAppSubmit) => (something) => {
	  
	var isGoBack = false;
	  
	var currIndex  = this.state.currentStepIndex;
	
	if(currIndex > stepIndex){
		isGoBack = true;
	}
  
  
    if (sectionId) {
      setImmediate(() => {        
        let checkId = document.getElementById(sectionId);

        if (!checkId) {
          let newId = Storage.getItem("secondaryLink")
          sectionId = newId;
          checkId = document.getElementById(sectionId);
        }
        if (checkId) {
          const top =
            this.documentOffsetTop(document.getElementById(sectionId)) - (window.innerHeight / 5);
          window.scrollTo(0, top);

        }
      });
    }
  
    //next buttton validation- start
    global.ids = [];
    var steps = null;

    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    else {
      steps = this.props.steps
    }
	  // for employement based on member hiding and showing the pages
    //steps = this.clearTheEmtySteps(steps)
    window.appInsights.trackEvent('New Page', { 'pageName': steps[stepIndex].name });
   
/* below line is for holding the default/initial value for dropdown on step change */
    steps.forEach(step => {
      step.sections.forEach(section => {
        section.fields.forEach (field => {
          if(field.component === "select" && !field.currentValue){
            field.currentValue = field.initialValue;
          }
          field.subFields && field.subFields.forEach (subField => {
            if(subField.component === "select" && !subField.currentValue){
              subField.currentValue = subField.initialValue;
            }
          });
          //Below code is to clear eSignature & Location field in application submit
          if(currIndex !== (stepIndex - 1)){
            if(field.type === 'input' || field.api_key === 'clearFields'){
              field.currentValue = '';
            }
         }
        });
      });
    });

    

	/* @Raju 
        below code is for validation - page validation and dependency
    */
   let obj = {};
   var count = 0;
   var scount = 0;
   var step = steps[stepIndex - 1];
  
   if(!isGoBack && !isRetrive && step && step.ShouldBeRendered){
     count = this.getValidation(step,count,steps, obj, (stepIndex - 1))  
     scount = this.getSubFieldValidation(step,scount,steps, obj, (stepIndex - 1))
   }  
   if(count===0 && scount===0){
      window.scrollTo(0, 0);
   }
   let appType = Storage.getItem('retrievalType');
   let trackingId = Storage.getItem('trackingId')

   let fcount = 0;
   let fstep=''
   if(currIndex === stepIndex){
    fstep = steps[stepIndex];
   }else{
    fstep = steps[stepIndex-1];
   }
   if(fstep && fstep.name === constants.hoh_step_name){
    fcount = this.validateHOHpage(fstep,fcount)
   }
  
   let saveComplt = false;
   let s, isErrOrSave = false;
   if (isRetrive) s = stepIndex
   else if(isGoBack) s = stepIndex + 1
   else s = stepIndex - 1

   let stepName = steps[s] && steps[s].name;

   if(fcount===0){     

    //making the step index -1 for next click - will be using that step index on save call as which step is saved

    /* @Mounika 
    in retrive case without clicking saveAsDraft or next if directly refresh taking correct index*/
   
    if (count !== 0 || scount !== 0) isErrOrSave = true
    obj = this.formingServerJSON(steps, obj, s, isErrOrSave,isRetrive,isSave,!isGoBack,isAppSubmit);
    
    let modifiedRprt = this.reportChangeAppCreation(steps);
   
    //added condition in summary page save is stoping 
    if ((!isSave && stepName!== "summary" && appType!== constants.appType_report) 
        || modifiedRprt ||(trackingId && appType === constants.appType_report)) {
            save(obj).then(res=>{
              if(res && res.success){
                Storage.removeItem("renewInProcess")
                this.resetAutoSaveCounter();
              }
            }).catch(err=>{
            //  console.log(err)
            })
            saveComplt = true;
            this.setState({isSaved:true});
    }
  }
    if(sectionId){
      let accId = sectionId + ".1";
      let secDetails = getSection(sectionId);
      if(secDetails && (secDetails.name != "housingExpenses" || secDetails.name != "utilityExpenses" || secDetails.name != "taxFillingStatus")){
        this.onAccordionChange(accId,stepIndex,true);
      }
    }

   var isErrors = [];
   let secIDs =[];
   let errSec =null;
   if(!isGoBack){
     var step = steps[stepIndex - 1];
     var val = false;
     var fn = (isError,errSecId) =>{
       val = isError;
       isErrors.push(isError);
       if(errSecId) {
         secIDs.push(errSecId);
         // scroll to error postion for custom component
         this.scrollToElement(secIDs[0],0)
        }
     }
    
     var renderarr = [];
       if(step && step.isCustomValidation) {
         step.sections.forEach((section) => {
         if(section.ShouldNotBeRendered === false || section.ShouldNotBeRendered === undefined){
           renderarr.push(section.name);
         }
       })
       }
       publish("on next", [ renderarr ,fn, errSec]);
   }

  if(count != 0 || scount != 0 || isErrors.includes(true)) {    
    return true;
  }
    let skipPage = steps[stepIndex] && steps[stepIndex].ShouldBeRendered;
    let originalStepIndex = stepIndex;
    if(!skipPage && !isRetrive){
     
      if(isGoBack){
        for(s=stepIndex-1;s<steps.length;s--){
          if(steps[s].ShouldBeRendered){
            stepIndex = s;
            break;
          }         
        }
       
      } else{
        for(s=stepIndex+1;s<steps.length;s++){
          if(steps[s].ShouldBeRendered){
            stepIndex = s;
            break;
          }       
        }
       
      }
    }
	
    //@Mounika added below logic for displaying member name on step level
    let depCountSteps;
    depCountSteps = steps.filter(s=>s.name.toLowerCase()!==constants.hh_step_name.toLowerCase() && s.Dependency && s.Dependency.filter(d=>d.DependencyType===constants.dep_type_count)[0])
   
    depCountSteps.forEach(st=>{
      st.sections.forEach(section=>{
        if(section.DisplayHHMemberName){
          section.consumerDisplayName = st.personFullName;
        }
      })
    });
  

    if(count===0 && scount===0){
     this.setState({isSaved:saveComplt},()=>{
       if(!steps[stepIndex].ShouldBeRendered){
        let allModules = this.state.moduleData; 
         let inCompleteMod = allModules.filter(m=>m.enable===true && m.progressBar && m.module!==constants.addInfoMod)
         if(inCompleteMod.length===0){
          let summaryStep = steps.filter(s=>s.module && s.module.value===constants.summaryMod)[0];
          summaryStep.ShouldBeRendered = true;
          stepIndex = steps.findIndex(s=>s.module && s.module.value===constants.summaryMod);
          let addInfoModInx = allModules.findIndex(m=>m.module===constants.addInfoMod)
          allModules[addInfoModInx].completed =true
          allModules[addInfoModInx].enable =false
          allModules[addInfoModInx].disabled =false
          this.setState({moduleObj:allModules},()=>{
            if(!isRetrive) {
              this.goToStep(stepIndex)();
              this.progressBarChanges(stepIndex,steps,[],isSave,false,false);
            }            
          })
         }else{
          stepIndex = originalStepIndex-1
          this.setState({ currentStepIndex: stepIndex });
          let incompletePopup = false;
          if(!isRetrive){
            incompletePopup = true;
          }
          this.progressBarChanges(stepIndex,steps,[],isSave,false,incompletePopup);
         }
        
       }
        else{
          this.progressBarChanges(stepIndex,steps,[],isSave,false,false);
        }
      });
     
      if(!isModule){
        if(isGoBack){
          if(steps[originalStepIndex+1].module && steps[originalStepIndex+1].module.value){
            let module = steps[originalStepIndex+1].module.value;
            for(let s=stepIndex-1;s<steps.length;s--){
              if(steps[s].module && steps[s].module.value){
                  module = steps[s].module.value;
                break;
              }         
            }
            this.setState({ currentModule: module });
            this.state.propData.history.push("/user/"+module);
          }         
        }else{
          if(steps[stepIndex] && steps[stepIndex].module && steps[stepIndex].module.value){
            this.setState({ currentModule: steps[stepIndex].module.value });
            this.state.propData.history.push("/user/"+steps[stepIndex].module.value)
        }        
      }
    }
    if(sectionId){
      for(let i=0;i< steps.length;i++){
        if(steps[i].module && steps[i].module.value && i<=stepIndex){
          module = steps[i].module.value
          this.state.propData.history.push("/user/"+module)
          // This will update the latest module into the state object for the first-time
          this.setState({ currentModule: module });
        }
      }
    }
    
    }
  
     /*@Mounika browser url change code */
   
    if(stepIndex >0 && steps[stepIndex-1] && steps[stepIndex-1].module && steps[stepIndex-1].module.value===constants.addInfoMod){
        let allMembers = this.updateMemberName(steps);
        let sec=steps[stepIndex].sections.filter(s=>s.isLoop===true);
        if(allMembers && allMembers.length>1){          
          if(sec && sec.length>0){
            //checking existing fields is less than member length if less only will be adding (add member case)
            if(sec[0].fields.length<allMembers.length){
              for(let m=1;m<allMembers.length;m++){
                let fId;
                if(sec[0].fields.length>0){
                  // always passing 0th id in addmore method considering last field id from section
                  fId = sec[0].fields[0].id
                }                
                if(fId) onAddMember(stepIndex,fId)
              }
            }else if(sec[0].fields.length>allMembers.length){
              sec[0].fields.length = allMembers.length;
            }
          
            sec[0].fields.forEach((f,i)=>{
              f.member = allMembers[i]
            })
          }
  
        }
        else if(sec && sec[0].fields.length>allMembers.length){
          sec[0].fields.length = allMembers.length;
        }
       
    }

    /* @Rahul 
        This code is to form a JSON for application summary
    */
   if (steps[stepIndex] && steps[stepIndex].name == "summary") {
      this.dynamicSummaryPage(stepIndex);
   }
    /* @Rahul 
        Above code is to form a JSON for application summary
    */
   this.setState({ steps: steps });
   Storage.setItem('stepIndex', stepIndex);
    this.setState({ currentStepIndex: stepIndex });

  };
  // @rahul
  //this function is for creating dynamic summary page
  dynamicSummaryPage = (stepIndex) => {
    var steps = null;
    if (JSONSteps.steps != null) { steps = JSONSteps.steps; }
    else { steps = this.props.steps }
    if (steps.length > 0) {
      let myObj = {};
      let addObj = {};
      let fTitle;
      let ffTitle;
      let summaryText = getSummaryTxtJson();
      let excludeList = ["memberreceivesmedicaidfromstateon18thbday", "selectstate", "lastmonthbenefitsreceivedstate", "dateleftunitedstatesofamerica", "datereturnedunitedstatesofamerica","electricitybillamt", "electricitybillpayfrequency", "realestatetype"];
      let summaryStep = {
        name: constants.summary_txt,
        sections: [],
        module: steps[stepIndex].module,
        ShouldBeRendered: true
      }
      let fObj,sfObj;
      if (steps[stepIndex].name == "summary") {
        steps.map((step, index) => {
          if(step.ShouldBeRendered && index < stepIndex && step.name != "SNAPInfo"){
          
            fObj = {};
            addObj = {};
            fTitle = '';
            let hasNoEdit = false;
            let fName = '';
            let mAddress = '';
            let fArray = [];
            let flag = 0;
            step.sections.map((section) => {
              let toRender = true;
              toRender = section.ShouldNotBeRendered == undefined ? toRender : !section.ShouldNotBeRendered;
              if (section.fields.length > 0 && toRender) {
                
                let fldObj = {};
                let contactThrough = '';
                fName = '';
                mAddress = '';
                let hAddress = '';
                let fAddress = '';
                let faddLine1 = '', faddLine2 = '', fcity = '', fcounty = '', fstate = '', fzipcode = '';
                let maddLine1 = '', maddLine2 = '', mcity = '', mcounty = '', mstate = '', mzipcode = '';
                let haddLine1 = '', haddLine2 = '', hcity = '', hcounty = '', hstate = '', hzipcode = '';
                let fieldName = '';
                let addMoreFlag = false;
                let sfArr = [];
                section.fields.map((field) => {
                  

                  if(field.subFields && field.subFields.length > 0){
                    let subAddLine1 = '', subAddLine2 = '', subCity = '', subCounty = '', subState = '', subZipcode = '';
                    let subfName = '', subAddress = '';
                    sfObj={};
                    
                    addMoreFlag = fieldName === field.name ? true : false;
                    fieldName = field.name;
                    if (!addMoreFlag && section.summaryHeader) {
                      fTitle = section.summaryHeader;
                      
                        if (fTitle != constants.empty_space)
                          ffTitle = fTitle;
                      if(flag==0){
                        addObj = {};
                        if (typeof ffTitle != "undefined") {
                          addObj['fieldTitle'] = ffTitle + '+' + index;
                          addObj['fields'] = [];
                          addObj["flds"] = [];
                          addObj["sectionId"] = section.id;
                        }
                        //summaryStep.sections.push(addObj);
                      }
                      else {
                        addObj["flds"] = fArray;
                        fArray = [];
                        summaryStep.sections.push(addObj);
                        addObj = {};
                        if (typeof ffTitle != "undefined") {
                         
                          addObj['fieldTitle'] = ffTitle + '+' + index;
                          addObj['fields'] = [];
                          addObj["flds"] = [];
                          addObj["sectionId"] = section.id;
                        }
                      }
                      flag++;
                    }
                    
                    field.subFields && field.subFields.map((subField) => {
                      let subApiKey = subField.api_key && subField.api_key.split(".");
                      let subKey = subApiKey && subApiKey.length ? subApiKey[subApiKey.length-1].toLowerCase() : null;
                      let subText = subField.placeholder ? subField.placeholder : subField.caption;
                      if(subField.summaryCaption){
                        subText = subField.summaryCaption;
                      }
                      if(section.name == "housingExpenses" || section.name == "utilityExpenses" || section.name == "taxFillingStatus" || section.name == "healthCoverageInformationDetailsSection"){
                        if(subField.subFieldHeader){
                          if(Object.keys(sfObj).length > 1){
                            sfArr.push(sfObj);
                            sfObj = {};
                          }
                          if(section.name == "taxFillingStatus"){
                            let memberName  = field.member ? field.member.personFullName : null;
                            memberName ? sfObj["sfHeader"] = subField.subFieldHeader + ' - ' + memberName : null;
                          }
                          else
                            sfObj["sfHeader"] = subField.subFieldHeader;
                        }
                        /* else{
                          if(subField.dollarSymbolRequired){
                            subField.currentValue ? sfObj[subText] = "$"+ subField.currentValue.toString() : null;
                          }else{
                            subField.currentValue ? sfObj[subText] = subField.currentValue.toString() : null;
                          }
                        } */
                      }

                      //else{
                        if (subField.currentValue != '' && subField.currentValue != 'undefined' && subField.currentValue != null) {
                          if (subKey && subKey == 'firstname' || subKey == 'middlename' || subKey == 'lastname' || subKey == 'suffix') {
                            if (subKey == 'suffix') {
                              subfName = subField.currentValue ?  subfName + ' ' + subField.currentValue : subfName;
                            }
                            else subfName = subfName ? subField.currentValue ? subfName + ' ' + subField.currentValue : subfName : subField.currentValue;
                            
                          }
                          else if ( subKey && !excludeList.includes(subKey) && (subKey.includes('addressline1') || subKey.includes('addressline2') || subKey.includes('city') || subKey.includes('state') || subKey.includes('zipcode') || subKey.includes('county'))) {
                            if(subKey.includes('addressline1')){
                              subAddLine1 = subField.currentValue;
                            } else if(subKey.includes('addressline2')){
                              subAddLine2 = subField.currentValue;
                            }else if(subKey.includes('city')){
                              subCity = subField.currentValue;
                            }else if(subKey.includes('state')){
                              subState = subField.currentValue;
                            }else if(subKey.includes('zipcode')){
                              subZipcode = subField.currentValue;
                            }else if(subKey.includes('county')){
                              subCounty = subField.currentValue;
                            }
                            //subAddress = subAddress ? subAddress + ' ' + subField.currentValue : subField.currentValue;
                          }
                          else {
                            if(subField.component === "checkBoxGroup" || (subField.component === "select" && subField.isMemDep) || subField.component === "checkBoxList"){
                              let finalVal = '';
                              subField.currentValue.length && subField.currentValue.forEach(val => {
                                if (subField.component === "checkBoxList"){
                                  finalVal = finalVal ? finalVal + ', '+ val : val;
                                }
                                else
                                finalVal = finalVal ? finalVal + ', '+ val.personFullName : val.personFullName
                              })
                              finalVal ? sfObj[subText] = finalVal : null;
                            } else if(subField.type == "date"){
                              if(subField.api_key === "vehicleDetails.year" && subField.currentValue){
                                sfObj[subText] = formatDate(subField.currentValue,'year')
                              }
                              else if(subField.currentValue){
                                sfObj[subText] = formatDate(subField.currentValue)
                              }
                            } else if (subField.component === "ownerInfo") {
                              if (subField.currentValue.length > 0) {
                                for (let k = 0; k < subField.currentValue.length; k++) {
                                  if (section.name === "burialReserveInfo") {
                                    sfObj[summaryText.ownerName + " - " + (k + 1)] = subField.currentValue[k].memberDetails.personFullName
                                    sfObj[summaryText.fundValue + " - " + (k + 1)] = "$" + subField.currentValue[k].fundValue;
                                  } else {
                                    sfObj[summaryText.ownerName + " - " + (k + 1)] = subField.currentValue[k].memberDetails.personFullName
                                    sfObj[summaryText.percentageofOwner + " - " + (k + 1)] = (subField.currentValue[k].percentageOfOwnership).toString()+"%";
                                  }
                                }
                              }
                            }
                            else
                            if(subField.dollarSymbolRequired){
                              sfObj[subText] = subField.currentValue ? "$"+ subField.currentValue : null;
                            }else{
                              sfObj[subText] = subField.currentValue ? subField.currentValue : null;
                            }
                            //subArr.push(sfObj)
                          }
                        }

                      //}
                    })
                    subAddress = (subAddLine1 + ' ' + subAddLine2 + ' ' + subCity + ' ' + subCounty + ' ' + subState + ' ' + subZipcode).trim();
                    subfName ? (sfObj[summaryText.memberName] = subfName) : null;
                    subAddress && subAddress.trim() != "IL"? (sfObj[summaryText.address] = subAddress ) : null;
                    if(Object.keys(sfObj).length >= 1 ) {
                      if(addMoreFlag){
                        sfArr.push(sfObj);
                        fldObj["subFields"] = sfArr;
                      }
                      else{
                        sfArr.push(sfObj);
                        fldObj["subFields"] = sfArr;
                        fldObj["sfTitle"] = field.header ? field.header : null;
                      }
                    }

                  }
                  else {
                    fObj = {};
                    let apiKey = field.api_key && field.api_key.split(".");
                    let aKey = apiKey ? apiKey[1].toLowerCase() : null;
                    let fText = field.placeholder ? field.placeholder : field.caption;
                    if(field.summaryCaption){
                      fText = field.summaryCaption;
                    }
                    if (field.currentValue != '' && field.currentValue != 'undefined' && field.currentValue != null) {
                      if (aKey == 'firstname' || aKey == 'middlename' || aKey == 'lastname' || aKey == 'suffix') {
                        if(fName){
                          if (aKey == 'suffix') {
                            fName = fName + ' ' + field.currentValue;
                          }
                          else fName += field.currentValue + ' ';
                          fArray.map(n => Object.entries(n).map(([key,val]) => {key == summaryText.name ? n[key] = fName : null}))
                        }else{
                          fObj[summaryText.name] = field.currentValue;
                          fName = field.currentValue + ' ';
                          fArray.push(fObj);
                        }
                      }
                      else if (aKey == 'addressline1' || aKey == 'addressline2' || aKey == 'city' || aKey == 'state' || aKey == 'zipcode' || aKey == 'county') {
                        if(apiKey[0] == 'homeAddress'){
                          switch (aKey) {
                            case "addressline1": haddLine1 = field.currentValue;break;
                            case "addressline2": haddLine2 = field.currentValue;break;
                            case "city": hcity = field.currentValue;break;
                            case "state": hstate = field.currentValue;break;
                            case "zipcode": hzipcode = field.currentValue;break;
                            case "county": hcounty = field.currentValue;break;
                          }
                        } else if(apiKey[0] == 'mailingAddress'){
                          switch (aKey) {
                            case "addressline1": maddLine1 = field.currentValue;break;
                            case "addressline2": maddLine2 = field.currentValue;break;
                            case "city": mcity = field.currentValue;break;
                            case "state": mstate = field.currentValue;break;
                            case "zipcode": mzipcode = field.currentValue;break;
                            case "county": mcounty = field.currentValue;break;
                          }
                        }
                        else{
                          switch (aKey) {
                            case "addressline1": faddLine1 = field.currentValue;break;
                            case "addressline2": faddLine2 = field.currentValue;break;
                            case "city": fcity = field.currentValue;break;
                            case "state": fstate = field.currentValue;break;
                            case "zipcode": fzipcode = field.currentValue;break;
                            case "county": fcounty = field.currentValue;break;
                          }
                        }
                      }
                      else if (aKey.includes('contactyouthrough')){
                        if(field.currentValue == "YES")
                          contactThrough = contactThrough ? contactThrough + ", " + field.caption : field.caption

                      }
                      else {
                        if(field.component === "checkBoxGroup" || (field.component === "select" && field.isMemDep)){
                          let finalVal = '';
                          field.currentValue.length && field.currentValue.forEach(val => {
                            finalVal = finalVal ? finalVal + ', '+ val.personFullName : val.personFullName
                          })
                          finalVal ? fObj[fText] = finalVal : null;
                        } else if(field.type == "date"){
                          if(field.currentValue){
                            fObj[fText] = formatDate(field.currentValue)
                          }
                        }else{
                          if (aKey == 'othernames')
                            fText = section.caption;
                            if(field.component === "radio"  || field.type === "checkbox"){
                              const uppercaseWords = string => string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
                              let convertedValue = uppercaseWords(field.currentValue);
                              field.currentValue = convertedValue;
                            }
                          fObj[fText] = field.currentValue;
                        }
                        
                          
                        fArray.push(fObj);
                      }
                    }
                    
                  }
                })
                /*adding Fields to summary  */
                /* Address Line 1 + Address Line 2 + City + County (If present) + State + ZipCode */
                fAddress = (faddLine1 + ' ' + faddLine2 + ' ' + fcity + ' ' + fcounty + ' ' + fstate + ' ' + fzipcode).trim();
                mAddress = (maddLine1 + ' ' + maddLine2 + ' ' + mcity + ' ' + mcounty + ' ' + mstate + ' ' + mzipcode).trim();
                hAddress = (haddLine1 + ' ' + haddLine2 + ' ' + hcity + ' ' + hcounty + ' ' + hstate + ' ' + hzipcode).trim();
                contactThrough ? (fldObj[section.caption] = contactThrough) : null;
                hAddress  && hAddress.trim() != "IL" ? (fldObj[summaryText.homeAddress] = hAddress) : null;
                mAddress  && mAddress.trim() != "IL" ? (fldObj[summaryText.mailingAddress] = mAddress) : null;
                fAddress  && fAddress.trim() != "IL" ? (fldObj[summaryText.address] = fAddress) : null;
                
                if(Object.keys(fldObj).length >= 1 ) 
                  fArray.push(fldObj);
                
              }
              else if (section.summaryHeader && toRender && section.fields.length===0) {
                /* adding section header to summary page */
                fTitle = section.summaryHeader;
                
                  if (fTitle != constants.empty_space)
                    ffTitle = fTitle;
                  if(section.DisplayHHMemberName){
                    ffTitle = ffTitle + " " + section.consumerDisplayName;
                    hasNoEdit = true;
                  }
                if(flag==0){
                  addObj = {};
                  if (typeof ffTitle != "undefined") {
                    addObj['fieldTitle'] = ffTitle + '+' + index;
                    addObj['fields'] = [];
                    addObj["flds"] = [];
                    addObj["sectionId"] = section.id;
                    hasNoEdit ? addObj["hasNoEdit"] = hasNoEdit : null;
                  }
                }
                else {
                  addObj["flds"] = fArray;
                  fArray = [];
                  summaryStep.sections.push(addObj);
                  addObj = {};
                  if (typeof ffTitle != "undefined") {
                   
                    addObj['fieldTitle'] = ffTitle + '+' + index;
                    addObj['fields'] = [];
                    addObj["flds"] = [];
                    addObj["sectionId"] = section.id;
                  }
                }
                flag++;
              } else if(section.name === "timeStampInfo" && section.fields.length===0){
                /**
                 * authorization represetative page date section fix
                 */
                if(section.currentValue){
                  let fldObj = {};
                    let fText = section.textHeader ? section.textHeader.replace(":", "") : null;
                    fObj[fText] = section.currentValue .toLocaleString("default",{month: '2-digit',day: '2-digit',year: 'numeric',minute: '2-digit',hour: '2-digit'})
                    fArray.push(fldObj);
                }
              }
            })
            /* adding fields to sections */
           if (Object.keys(addObj).length && addObj["flds"].length == 0){
              addObj["flds"] = fArray;
              summaryStep.sections.push(addObj);
            }
          }
        })

        steps.forEach((step) => {
          if (step.name == 'summary') {
            step.sections=summaryStep.sections;
            this.setState({ steps: steps });
          }
        })
      }

    }
  }

  validateHOHpage = (step, count) => {    
    let mandList = constants.hoh_save_mandotary;
    if (mandList && mandList.length > 0) {
      mandList.forEach(field => {
        step.sections.forEach(sec => {
          let fItem = sec.fields.filter(f => f.name === field);
          if (fItem && fItem.length > 0) {
            if (!fItem[0].currentValue) {
              count++;
              let rule = fItem[0].validations.filter(v=>v.validation===constants.is_mand)[0]
              fItem[0].errorMessage = rule.message;
              fItem[0].errorType = rule.validation;
              window.scrollTo(0, 0);
            }
          }
        })
      })
    }
    return count;
  }

  saveasDraft = (currentStepIndex) => {

    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    else {
      steps = this.props.steps
    }
    let appType = Storage.getItem('retrievalType');
    let trackingId = Storage.getItem('trackingId');

    let currentStep = steps[currentStepIndex];
    let count = 0;
    if(currentStep.name === constants.hoh_step_name){
      count = this.validateHOHpage(currentStep,count)
    }
    if(count===0){
      var obj = {}; 
      obj = this.formingServerJSON(steps, obj,currentStepIndex, true,null, false,false);
      let modifiedRprt = this.reportChangeAppCreation(steps);
      if(modifiedRprt || appType === constants.appType_report && trackingId || 
        appType !== constants.appType_report){
      save(obj).then(res=>{
        if(res && res.success){
          Storage.removeItem("renewInProcess")
          this.setState({isSaveSuccess:true,showDate:true},()=>{
            pageTemplateInstance.showDate(true);
            steps.filter(s=>s.modified=false)
          })          
          this.resetAutoSaveCounter();
        }else{
          this.setState({isSaveSuccess:false})
        }
      }).catch(err=>{
        if(err) this.setState({isSaveSuccess:false})
      })
      this.setState({isSaved:true,steps:steps});
    }
    }
      
  };

  autoSave = () => {		
    const {setIntervalPolyFill} = createSetIntervalPolyFill();
    this.timer = setIntervalPolyFill(async () => {
      let stepIndex = 0;
      if(this.state.currentStepIndex){
        stepIndex = this.state.currentStepIndex
      }
      let modifiedSteps = this.state.steps && this.state.steps.filter(s=>s.modified===true);
      let modified = false;
      if(modifiedSteps && modifiedSteps.length>0){
        modified = true;
      }
       
      //added condtion for report change link first save
      let trackingId = Storage.getItem("trackingId")
      if(JSONSteps.isSubmitted && modified && !trackingId){
        JSONSteps.isSubmitted = false
      }
      //added condtion after submit save should not happend
      if(!JSONSteps.isSubmitted && modified) {
        this.saveasDraft(stepIndex);
        this.state.steps.filter(s=>s.modified=false);
      }
      
    },CONFIG.api.autoSaveAttemptInterval);
  
}


resetAutoSaveCounter = () => {
  const {clearIntervalPolyFill} = createSetIntervalPolyFill();
if (this.timer) {
  clearIntervalPolyFill(this.timer);
}
this.autoSave(CONFIG.api.autoSaveAttemptInterval)
} 

clearAutoSaveCounter = () => {
  const {clearIntervalPolyFill} = createSetIntervalPolyFill();
  clearIntervalPolyFill(this.timer);
} 
	
  showPopup = () => {
    return true;
    //this.setState({ showAppUpdateStatus });
  };
  
  addSection = (currentStepIndex) => {
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    else {
      steps = this.props.steps
    }

    steps.push(steps[currentStepIndex]);

    this.setState({
      steps: steps,
    });
  };

  onRemoveMultiSelectedValues = (val, id, currentStepIndex, ftype) => {
    //const { steps } = this.props;
  };


  onsubfieldsblur  = (val, id, currentStepIndex, ftype,sfId,event , validations) => {

   var steps = getSteps();

   var error = null;
   var errorType = null;

   var field = getField(id , currentStepIndex);
   var subField = getSubField(id , sfId, currentStepIndex);
   /**
    * To prevent single dot when user entered and tabout need to display message dot should not accept.
    * decimal toFixed of current value.
    */
   if(subField && subField.dollarSymbolRequired){
    var dotIndex = event.currentTarget.value && event.currentTarget.value.indexOf('.');
    if(dotIndex === 0 && subField.currentValue !== 0){
      subField.currentValue="";
      event.currentTarget.value="";
    }
    subField.currentValue = parseFloat(subField.currentValue).toFixed(2);
    if(subField.currentValue === "NaN"){
      subField.currentValue = "";
    }
  }

    if (typeof id !== "undefined" && ftype == "input") {
	   if(validations != null)
		validations.forEach((validateRule) => {
      if(validateRule.toggleValidation && validateRule.toggleValidation === "disable"){
        errorType = '';
        error = '';
        return;
      }

		  if (validateRule.validation === 'minLength' && validateRule.minLength) {
			if(event.currentTarget.value.length < parseInt(validateRule.minLength) && event.currentTarget.value.length > 0){
			  error = validateRule.message;
			  errorType = validateRule.validation;
			}
      }
      if (validateRule.validation === constants.check_dateRange) {
        let flag = false;
        flag = checkDateValidation(validateRule, true, subField, currentStepIndex);
        if(flag){
          error = validateRule.message;
          errorType = validateRule.validation;
        }
      }

			if (validateRule.validation === 'IsMandatory') {
			if (event.currentTarget.type !== "checkbox") {
			  if (event.currentTarget.value === "" || typeof event.currentTarget.value === 'undefined') {
				error = validateRule.message;
				errorType = validateRule.validation;
			  }
			} else if(event.currentTarget.type === "checkbox") {
			  if (event.currentTarget.checked === false) {
				error = validateRule.message;
				errorType = validateRule.validation;
			  }
			}
		  }

          if (validateRule.validation === 'HasNoSpaces') {
            var filter = new RegExp(validateRule.validateRule);
            if (event.currentTarget.value.match(filter)) {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
          }
          if (validateRule.validation === 'CheckRegex') {
            if (event.currentTarget.value) {
              var filter = new RegExp(validateRule.validateRule);
                if (!filter.test(event.currentTarget.value)) {
                  let v = this.zipValidate(validateRule.validateRule, event.currentTarget.value, validateRule.message, validateRule.validation)
                  if(v){
                    error = v.message;
                    errorType = v.type;
                  }
              }
            }
          }
          if (validateRule.validation === constants.check_EIN) {
            if (event.currentTarget.value) {
                if(validateRule.validateRule === constants.regex_EIN){
                  let v = this.einValidate(validateRule.validateRule, event.currentTarget.value, validateRule.message, validateRule.validation)
                  if(v){
                    error = v.message;
                    errorType = v.type;
                  }
                }
            }
          }
          if (validateRule.validation === 'IsNumeric') {
            if (event.currentTarget.value && isNaN(event.currentTarget.value)) {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
            else if (event.currentTarget.value < 0) {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
          }

          if (validateRule.validation === constants.test_predefined) {

            validateRule.definedValues.forEach((value) => {
              if(event.currentTarget.value && event.currentTarget.value.toLowerCase().includes(value.toLowerCase())){
                error = validateRule.message;
                errorType = validateRule.validation;
              }
            })
          }
        });
    }

    else if (typeof id !== "undefined" && ftype == "radio") {
      if(validations !== null && typeof validations !== 'undefined')
        validations.forEach((validateRule) => {
          if (validateRule.validation === 'IsMandatory') {
              if (event.target.value === "" || typeof event.target.value === 'undefined') {
                error = validateRule.message;
                errorType = validateRule.validation;
              }
          }
        })

    }
    else if (typeof id !== "undefined" && ftype == "checkBoxGroup") {

      if(validations !== null && typeof validations !== 'undefined')
        validations.forEach((validateRule) => {
          if (validateRule.validation === 'IsMandatory') {
            if (val && val.length == 0) {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
          }
        })
   }
    else if (typeof id !== "undefined" && ftype == "select") {


       if(validations !== null && typeof validations !== 'undefined')
        validations.forEach((validateRule) => {
          if (validateRule.validation === 'IsMandatory') {
              if (!event.target.value || typeof event.target.value === 'undefined') {
                error = validateRule.message;
                errorType = validateRule.validation;
              }
          }
        })
    }

   
	  
    
      var obj =  subField.validations && subField.validations.filter(v=> v.validation === errorType)[0]

      subField.errorMessage = "";

      if(typeof obj !== 'undefined' && error != null)
        subField.errorMessage = obj.message; //current errorMessagehave to the empty on value change
     
      subField.errorType = errorType;
              
      
      this.setState({
        steps: steps,
      });

}
 
  updateSubFields = (val, id, currentStepIndex, ftype,sfId,event , validations) => {
	  
		var steps = getSteps();

		var field = getField(id , currentStepIndex);

    var subField = setSubField(id , sfId, val , currentStepIndex);
   
		  if(sfId) {
			
			if(isFieldType(val) == "Date") {
			// Date Validations
			  var {error , errorType} = validateDate(val,validations,true,subField,currentStepIndex);

			  var obj =  subField.validations && subField.validations.filter(v=> v.validation === errorType)[0]

			  if(typeof obj !== 'undefined')
				subField.errorMessage = obj.message; //current errorMessagehave to the empty on value change
			  else 
				subField.errorMessage = "";

			  subField.errorType = errorType;
			  
			  this.setState({
				steps: steps,
			  });
			
		   }
		
			else if (ftype == "input") {
		     // Input Validations 

        if (event && event.target) {

          var { error, errorType, stripval, stripvallen, currencyval } = validateInput(event.target, validations);

          if (stripval || stripval === "") {
            subField.currentValue = stripval;
            subField.value = stripval;
            error = stripval && stripval.length.toString() === stripvallen ? null : error
          }

          if (currencyval || currencyval === "") {
            subField.currentValue = currencyval;
            subField.value = currencyval;
          }

          if (event.currentTarget && event.currentTarget.type === "checkbox") {
            val = event.currentTarget.checked === true ? 'YES' : 'NO'
          }

          var obj = subField.validations && subField.validations.filter(v => v.validation === errorType)[0]


					  if(typeof obj !== 'undefined' && error != null){
						subField.errorMessage = obj.message; //current errorMessagehave to the empty on value change
						subField.errorType = errorType;
					  }
					  else {
						subField.errorMessage = "";
						subField.errorType = "";
					  }
						
					  this.setState({
						steps: steps,
					  });
				 }
		   }

			else if (ftype == "radio") {
			// Radio Validations
	
			  var {error , errorType} = validateRadio(val,validations);
			  
			  var obj = subField.validations && subField.validations.filter(v=> v.validation === errorType)[0];
			  
			  if(typeof obj !== 'undefined')
				subField.errorMessage = obj.message; //current errorMessagehave to the empty on value change
			  else 
				subField.errorMessage = "";
			  
			  subField.errorType = errorType;
			  this.setState({
				steps: steps,
			  });
			
		   }
      
			else if (ftype == "select"|| ftype == "checkBoxList") {
        // Select Validations
        let value;
        if(ftype == "checkBoxList"){
          value = val;
        }else{
          value = event.target.value;
        }
			  var {error , errorType} =  validateSelect(value,validations);
					
			  var obj = subField.validations && subField.validations.filter(v=> v.validation === errorType)[0];
			  
			  if(typeof obj !== 'undefined')
				subField.errorMessage = obj.message; //current errorMessagehave to the empty on value change
			  else 
				subField.errorMessage = "";
			
			  subField.errorType = errorType;
			  
			  this.setState({
				steps: steps,
			  });

			  
			}
		}
		if(steps[currentStepIndex].name.toLowerCase() === constants.hohOthrInfo_step_name.toLowerCase()){
      this.autoPopulateMember(steps,true,currentStepIndex)
    } 
    this.onDataChange(currentStepIndex,steps,id,sfId);
	  this.onSubFieldValueChangeHandleVisibilityandState(val, id, sfId, currentStepIndex);
	//this.onSubFieldDropDownValueChangeHandleSectionCount(val, id, sfId, currentStepIndex);
	//this.onSubFieldDropDownValueChangeHandleAddNewPage(val, id, sfId, currentStepIndex);
};

  onSubFieldValueChangeHandleVisibilityandState = (val, id, sfId, currentStepIndex) => {
    var steps = getSteps();
	
    // also check for the type
    // you cannot check for undefnied
    // all fields will have the sfId

    steps.forEach(s => {
      let sDepObj;
      if(s.Dependency && s.Dependency.length>0)
      {
        sDepObj = s.Dependency.filter(d=> d.DependencyID==sfId)[0];
      }
      if (sDepObj && sDepObj.DependencyID == sfId) {
        s.ShouldBeRendered = false;
      }
    });
	
    // Field dependecy Code
  // Updates the Fields Dependent on the subField - sfId
  steps.forEach(step=>{
    step.sections.forEach((f) => {
      f.fields.forEach((d) => {
        let dDepObj = d.Dependency && d.Dependency.filter(d=>d.DependencyID ==sfId)[0];
        if(dDepObj && dDepObj.DependencyType === "Visibility"){
          dDepObj.DependencyValue != '' ? 
				dDepObj.DependencyValue === val && dDepObj.DependencyID == sfId ? 
				d.ShouldNotBeRendered = false : dDepObj.DependencyValue != val && 
          dDepObj.DependencyID == sfId ? d.ShouldNotBeRendered = true : null : null
        }
        
      })
    })
  })    
	
	
	// SubField Dependency Code
    // Updates the Sub Fields Dependent on the subField - sfId
    steps.forEach(step=>{
	  step.sections.forEach((s) => {
      s.fields.forEach((f) => {
        f.subFields && f.subFields.forEach((sub) => {
       let sDepObj = sub.Dependency && sub.Dependency.filter(sb => sb.DependencyID ==sfId)[0];
       sub.Dependency && sub.Dependency.forEach((dDepObj) => {
          if(sDepObj){
            if(dDepObj.DependencyType && dDepObj.DependencyType === "Validation"){
              sub.validations && sub.validations.forEach((v) => {
                if(v.validation === "IsMandatory"){
                  let parseDepVal, parseCurrVal, depVal, currVal;
                  parseDepVal = parseFloat(dDepObj.DependencyValue);
                  parseCurrVal = parseFloat(val);
                    depVal = !Number.isNaN(parseDepVal) ? parseDepVal : dDepObj.DependencyValue;
                    currVal = !Number.isNaN(parseCurrVal) ? parseCurrVal : val;
                    if(v.toggleValidation){
                      if(currVal === depVal){
                        v.toggleValidation = "disable";
                        sub.required = false;
                      } else {
                        v.toggleValidation = "enable";
                        sub.required = true;
                      }
                    }
                }
              })
            }
            if(dDepObj.DependencyType === "Visibility") {
              dDepObj.DependencyValue != '' ? dDepObj.DependencyValue === val && 
              dDepObj.DependencyID == sfId ? sub.ShouldNotBeRendered = false : dDepObj.DependencyValue != val && 
              dDepObj.DependencyID == sfId ? sub.ShouldNotBeRendered = true  : null : null
              /* @Mounika
              Intrnal sub Fields value clearing and making subFields disabled */
              if(sub.ShouldNotBeRendered){
                  sub.currentValue = sub.initialValue
                  sub.errorMessage = '';
                  sub.errorType = '';
                  let subDep = f.subFields.filter(sf=>sf.Dependency && sf.Dependency.filter(d=>d.DependencyID===sub.id)[0]);
                  if(subDep.length>0){
                    subDep.forEach(subF=>{
                      subF.currentValue = subF.initialValue;
                      subF.ShouldNotBeRendered = true
                      subF.errorMessage = '';
                      subF.errorType = '';
                    })
                  }
              }
              if(dDepObj.DependencyValue === '' && val){
                sub.ShouldNotBeRendered = false;
              }
            }
            if(dDepObj.DependencyType === "Editable") {
              let parseDepVal, parseCurrVal, depVal, currVal;
              parseDepVal = parseFloat(dDepObj.DependencyValue);
              parseCurrVal = parseFloat(val);
              depVal = !Number.isNaN(parseDepVal) ? parseDepVal : dDepObj.DependencyValue;
              currVal = !Number.isNaN(parseCurrVal)  ? parseCurrVal : val;
              if(depVal === currVal && dDepObj.DependencyID == sfId){
                sub.currentValue = sub.initialValue;
                sub.errorMessage = '';
                sub.errorType = '';
                sub.disabled = true;
              }else if(currVal === ''){
                sub.currentValue = sub.initialValue;
                sub.errorMessage = '';
                sub.errorType = '';
                sub.disabled = false;
              }
              else if (depVal != currVal && dDepObj.DependencyID == sfId){
                sub.disabled = false
              }
            }
          }
       })
		  })
	   })
    })
    })

    // Get the sections which are dependent on the field id

    // This is currently only getting the current index   

    steps.forEach(step=>{
      var sectionsArray = step.sections.filter(
        s=>s.Dependency && s.Dependency.filter(d=>d.DependencyID==sfId)[0]
      );
      sectionsArray.forEach((section) => {
        let secDepObj;
        if(section.Dependency && section.Dependency.length>0){
          secDepObj = section.Dependency.filter(s=>s.DependencyID==sfId)[0];
        }
        if (val) {       
          if (secDepObj && secDepObj.DependencyType == "Visibility") {
            if (secDepObj.DependencyValue.toLowerCase() == val.toLowerCase() 
                && secDepObj.DependencyID == sfId) {
              section.ShouldNotBeRendered = false;
              steps[currentStepIndex].sections.forEach((d) => {
                if(d.Dependency && d.Dependency.length>0){
                  d.Dependency.forEach(dDepObj=>{
                  if (dDepObj.DependencyID == sfId) newFields = d.fields;
                if (typeof newFields != 'undefined') {
                  newFields.forEach((k) => {
                      if(dDepObj.DependencyType == 'Visibility' &&  k.sfId == dDepObj.DependencyID 
                      && k.currentValue.toLowerCase()===dDepObj.DependencyValue.toLowerCase()){
                        d.ShouldNotBeRendered = false;
                        }
                      
                  })
                }
              })
            }
          })
            }
            else if (secDepObj && secDepObj.DependencyValue.toLowerCase() != val.toLowerCase() 
            && secDepObj.DependencyID == sfId) {
              let newFields;            
              steps[currentStepIndex].sections.forEach((d) => {
                if(d.Dependency && d.Dependency.length>0){
                  d.Dependency.forEach(dDepObj=>{
                  if (dDepObj.DependencyID == sfId) newFields = d.fields;
                if (typeof newFields != 'undefined') {
                  newFields.forEach((k) => {
                      if(k.sfId == dDepObj.DependencyID){
                        if (dDepObj.DependencyType == 'Visibility')
                        d.ShouldNotBeRendered = true;
                        }                     
                  })
                }
              })
            }
          })
              section.ShouldNotBeRendered = true;
             /*  for (var i = 0; i < section.fields.length; i++) {
                section.fields[i].currentValue = section.fields[i].initialValue;
              } */
         
          // @Mahadesh
          // Get all the sections which are dependent on the dependent field of the current field
  
        var clonedsteps  = 	JSON.parse(JSON.stringify(steps));
        clonedsteps.forEach((clonedstep) => {
          clonedstep.sections.forEach((sec) => {
            let secDepObj = sec.Dependency && sec.Dependency.filter(d=>d.DependencyID === sfId)[0];
            if(secDepObj){
              sec.fields.forEach((field) => {
                steps.forEach((step,iIndex) =>{	
                  let stepDp = step.Dependency && step.Dependency.filter(d=>d.DependencyID === field.sfId)[0];					
                    if(stepDp){
                       steps.splice(iIndex,1);
                    }
                })
                
              })
            }
          });
        });
        
        
            }
          }
  
          if (secDepObj.DependencyType == "State") {
            var dependenStateSection = steps[currentStepIndex].sections.filter(
              (x) => x.sfId == secDepObj.DependencyStateID
            )[0];
            if (secDepObj.DependencyValue === val) { // added for onchange yes or no it home address is mapping to mailing address
              for (var i = 0; i < section.fields.length; i++) {
                section.fields[i].currentValue =
                  dependenStateSection.fields[i].currentValue; // Check this
          section.fields[i].errorMessage = "";
          section.fields[i].disabled = true;
              }
            } else {
              for (var i = 0; i < section.fields.length; i++) {
                section.fields[i].currentValue = "";
          section.fields[i].disabled = false;
              }
            }
          }
        } else if (secDepObj.DependencyType == "Visibility")
          section.ShouldNotBeRendered = true;
  
      /*  @Mounika
             removing the step if not matching with dependency value */
             steps.forEach((step,iIndex)=>{
               let sDepObj;
               if(step.Dependency && step.Dependency.length>0){
                 sDepObj = step.Dependency.filter(s=>s.DependencyType!==constants.empty_space)[0];
               }
              if(sDepObj && sDepObj.DependencyID && sDepObj.DependencyValue!==constants.empty_space){
                steps.forEach((sStep)=>{
                  sStep.sections.forEach(sSection=>{
                    sSection.fields.forEach(sField=>{
              sField.subFields.forEach(subField => {
              if(subField.currentValue){
                if(subField.id==sDepObj.DependencyID && subField.currentValue.toLowerCase()!==sDepObj.DependencyValue.toLowerCase()){
                steps.splice(iIndex,1);
                }
              }    
              })                                  
                    })
                })
              })
              }
            })
      });
    })
    
    this.setState({
      steps: steps,
    });
  };
  
  onSubFieldDropDownValueChangeHandleSectionCount = (val, id, sfId, currentStepIndex) => {

    var steps = getSteps();

    // Get the sections which are dependent on the field sfId
    // This is currently only getting the current index
   
   steps.forEach(step=>{
    var dependenctSectionsArray = step.sections.filter(
      s=>s.Dependency && s.Dependency.filter(d=>d.DependencyID == sfId)[0]
    );
    if(dependenctSectionsArray.length>0){
      var cc = dependenctSectionsArray[0];

      if (typeof cc === "undefined") return;
      let fIds= JSON.parse(JSON.stringify(cc.fields))
      var ccffCount = cc.fields.length;
     
      if(val==1){
        cc.ShouldNotBeRendered = true;
        var countToRemove = ccffCount - val
        if(ccffCount>1) cc.fields.splice(-countToRemove)
         // deleting particualr step not maching with cc field   	
         steps = removeStepOnChange(fIds,cc.fields,steps,true)
      }
      else if (val && val < ccffCount + 1) {
        var countToRemove = ccffCount + 1 - val;
        cc.fields.splice(-countToRemove);    
         // deleting particualr step not maching with cc field   	
         steps = removeStepOnChange(fIds,cc.fields,steps,false)  
      } else {
        // Get the count of items to be added.
        cc.ShouldNotBeRendered = false;
        var countToAdd = val - (ccffCount + 1);
  
        for (var k = 0; k < countToAdd; k++) {       
          let lastField = cc.fields[cc.fields.length-1];
          let elementCopy = copyField(lastField,cc);        
          cc.fields.push(elementCopy);
        }
      }
    }

   })

    this.setState({
      steps: steps,
    });
  };

  onSubFieldDropDownValueChangeHandleAddNewPage = (val, id, sfId, currentStepIndex) => {


    var steps = getSteps();
	
    // Since steps are filtered based on the ShouldBeRendered ,

    // Get the original steps and add the steps which have ShouldBeRendered as false.

    var osteps = JSONSteps.original()//origsteps;

    // Get the item which have ShouldBeRendered as false from the osteps.

    var filteredSteps = osteps.filter((x) => x.ShouldBeRendered == false && (x.Dependency && x.Dependency.filter(d=>d.DependencyID == id)[0]));
  /* @Mounika
     removing the step if already exists in steps matches with sfId not value */
      steps.forEach((step,i)=>{
        let sDepObj;
        if(step.Dependency && step.Dependency.length>0){
          sDepObj = step.Dependency.filter(s=>s.DependencyID===sfId)[0];
        }
        if(sDepObj && sDepObj.DependencyID && sDepObj.DependencyValue){
          if(sDepObj.DependencyID==sfId && sDepObj.DependencyValue.toLowerCase()!==val.toLowerCase()){
            steps.splice(i,1);
          }
        }
      })
    if (filteredSteps.length == 0) {
      return;
    }
    let indexArray = constants.empty_space;
    let stepNeedToAdd = filteredSteps.filter(x=>x.Dependency && x.Dependency.filter(d=>d.DependencyValue.toLowerCase()==val.toLowerCase())[0]);
    /* @Mounika
    inserting the selected step in particular index */
    if(stepNeedToAdd.length>0){
      indexArray =  parseInt(stepNeedToAdd[0].sfId);
      for(let s=0;s<steps.length;s++){
        if(parseInt(steps[s].sfId)>indexArray){
          stepNeedToAdd.filter(s=>ShouldBeRendered=true)
          steps.splice(s, 0,...stepNeedToAdd);
          break;
        }
      }
     
    }
 
    else{
      let stepIndex=JSONSteps.steps.findIndex(x=>x.Dependency && x.Dependency.filter(d=>d.DependencyID == sfId && d.DependencyValue && d.DependencyValue.toLowerCase()!=val.toLowerCase())[0]);
      if(stepIndex>0){steps.splice(stepIndex, 1)}
    }


    this.setState({
      steps: steps,
    });

  };


 onblur  = (val, id, currentStepIndex, ftype, validations,event) => {

   var steps = getSteps();
   var error = null;
   var errorType = null;


    if (typeof id !== "undefined" && ftype == "input") {
   if(validations != null)
    validations.forEach((validateRule) => {
     /* if (validateRule.validation === 'IsAddressValid') {
        this.addressValidation(event, id, currentStepIndex);
      }*/
      if(validateRule.toggleValidation && validateRule.toggleValidation === "disable"){
        errorType = '';
        error = '';
        return;
      }
      if (validateRule.validation === 'minLength' && validateRule.minLength) {
        if(event.currentTarget.value.length < parseInt(validateRule.minLength) && event.currentTarget.value.length > 0){
          error = validateRule.message;
          errorType = validateRule.validation;
        }
      }

        if (validateRule.validation === 'IsMandatory') {
        if (event.currentTarget.type !== "checkbox") {
          if (event.currentTarget.value === "" || typeof event.currentTarget.value === 'undefined') {
            error = validateRule.message;
            errorType = validateRule.validation;
          }
        } else if(event.currentTarget.type === "checkbox") {
          if (event.currentTarget.checked === false) {
            error = validateRule.message;
            errorType = validateRule.validation;
          }
        }
      }

          if (validateRule.validation === 'HasNoSpaces') {
            var filter = new RegExp(validateRule.validateRule);
            if (event.currentTarget.value.match(filter)) {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
          }
          if (validateRule.validation === 'CheckRegex') {
            if (event.currentTarget.value) {
              var filter = new RegExp(validateRule.validateRule);
              if (!filter.test(event.currentTarget.value)) {
                let v = this.zipValidate(validateRule.validateRule, event.currentTarget.value, validateRule.message, validateRule.validation)
                if(v){
                  error = v.message;
                  errorType = v.type;
                }
              }
            }
          }
          if (validateRule.validation === constants.check_EIN) {
            if (event.currentTarget.value) {
                if(validateRule.validateRule === constants.regex_EIN){
                  let v = this.einValidate(validateRule.validateRule, event.currentTarget.value, validateRule.message, validateRule.validation)
                  if(v){
                    error = v.message;
                    errorType = v.type;
                  }
                }
            }
          }

          if (validateRule.validation === 'IsNumeric') {
            if (event.currentTarget.value && isNaN(event.currentTarget.value)) {
              error = validateRule.message;
              errorType = validateRule.validation;
            } else if (event.currentTarget.value < 0) {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
          }

          if (validateRule.validation === constants.test_predefined) {

            validateRule.definedValues.forEach((value) => {
              if(event.currentTarget.value && event.currentTarget.value.toLowerCase().includes(value.toLowerCase())){
                error = validateRule.message;
                errorType = validateRule.validation;
              }
            })
          }
        });
    }


    if (typeof id !== "undefined" && ftype == "radio") {
      if(validations !== null && typeof validations !== 'undefined')
      validations.forEach((validateRule) => {
        if (validateRule.validation === 'IsMandatory') {
            if (event.target.value === "" || typeof event.target.value === 'undefined') {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
        }
      })

    }

    
    if (typeof id !== "undefined" && ftype == "checkBoxGroup") {


      if(validations !== null && typeof validations !== 'undefined')
       validations.forEach((validateRule) => {
         if (validateRule.validation === 'IsMandatory') {
             if (val && val.length == 0) {
               error = validateRule.message;
               errorType = validateRule.validation;
             }
         }
       })
   }
    if (typeof id !== "undefined" && ftype == "select") {


       if(validations !== null && typeof validations !== 'undefined')
        validations.forEach((validateRule) => {
          if (validateRule.validation === 'IsMandatory') {
              if (event.target.value === "" || typeof event.target.value === 'undefined') {
                error = validateRule.message;
                errorType = validateRule.validation;
              }
          }
        })
    }
	
	

	  var field = getField(id , currentStepIndex);


      var obj =  field.validations && field.validations.filter(v=> v.validation === errorType)[0]

      field.errorMessage = "";

    if(typeof obj !== 'undefined' && error != null)
        field.errorMessage = obj.message; //current errorMessagehave to the empty on value change
     
      field.errorType = errorType;
              
      
      this.setState({
        steps: steps,
      });

}


  update = (val, id, currentStepIndex, ftype, validations,event,confirmBeforeClear,unSelectMember,modalClose) => {
	  
	  if(!event)
		return;
     // @Mahadesh
     //  validate the field 

    global.count = 0; // Need to check this
    var steps = getSteps();
    var field = setField(id, val, currentStepIndex);
   
    if (id) {

      if (isFieldType(val) == "Date") {
        // Date Validations

        var { error, errorType } = validateDate(val, validations, false, field, currentStepIndex);
		    var obj =  field.validations && field.validations.filter(v=> v.validation === errorType)[0]

		 if(typeof obj !== 'undefined')
			field.errorMessage = obj.message; //current errorMessagehave to the empty on value change
		  else 
			field.errorMessage = "";

        field.errorType = errorType;

        this.setState({
          steps: steps,
        });

      }

      else if (ftype == "input") {
        // Validations for input 
        if (event && event.target) {
          if (validations)
          {
          var { error, errorType, stripval, stripvallen, currencyval } = validateInput(event.target, validations);

          if (stripval || stripval === "") {
            field.currentValue = stripval;
            field.value = stripval;
            val = stripval;
            error = val.length.toString() === stripvallen ? null : error
          }

          if (currencyval || currencyval === "") {
            field.currentValue = currencyval;
            field.value = currencyval;
            val = currencyval;
          }
        }
          var sid = id.split(".").slice(0, 2).join(".");

				  var section = steps[currentStepIndex].sections.filter(
					(x) => x.id == sid
				  )[0];

				  var field = section.fields.filter((x) => x.id == id)[0];

				  if (event.currentTarget && event.currentTarget.type === "checkbox") {     
					val = event.currentTarget.checked === true ? 'YES' : 'NO'
          let hasNoApiKey = field.api_key ? false : true;
          let splitSubmitApi = [];
          if(field.api_key){
            splitSubmitApi = field.api_key.split('.');
          }
          let submitApiKey = splitSubmitApi.length > 0 ? splitSubmitApi[0] : undefined;
          if(val.toLowerCase() === constants.no.toLowerCase() && 
            (hasNoApiKey ||submitApiKey === constants.submitAppData ||
             field.name == constants.snapCheck || field.name == constants.authRepCheck))
          {
            val = null;
          }
          }
          this.onValueChangeHandleVisibilityandState(val, id, currentStepIndex,"","","",sid);
				  field.currentValue = val; // currentValue -- Needs review Actually you are not using current Value
				  
				  
				  var obj =  field.validations && field.validations.filter(v=> v.validation === errorType)[0]


				  if(typeof obj !== 'undefined' && error != null){
					field.errorMessage = obj.message; //current errorMessagehave to the empty on value change
					field.errorType = errorType;
				  }
				  else {
					field.errorMessage = "";
					field.errorType = "";
				  }
					
				  this.setState({
					steps: steps,
				  });
		     }
       }

		else if (ftype == "radio") {
      
        var {error , errorType} = validateRadio(val,validations);
        var field = setField(id , val , currentStepIndex);
        var obj = field.validations && field.validations.filter(v=> v.validation === errorType)[0];
        
        if(typeof obj !== 'undefined')
        field.errorMessage = obj.message; //current errorMessagehave to the empty on value change
        else 
        field.errorMessage = "";
        
        field.errorType = errorType;
       
       if(modalClose) {
         field.memDepModal = false;
         val = "Yes"
         setField(id , val , currentStepIndex);
        }
          else{
          this.onValueChangeHandleVisibilityandState(val, id, currentStepIndex,confirmBeforeClear,unSelectMember,field,sid);
          this.onDropDownValueChangeHandleAddNewPage(val, id, currentStepIndex);
          }
		 
       }

        else if (ftype == "select") {
  
		  var {error , errorType} =  validateSelect(event.target.value,validations);
				
		  var field = setField(id , val , currentStepIndex);
			
		  var obj = field.validations && field.validations.filter(v=> v.validation === errorType)[0];
		  
		  if(typeof obj !== 'undefined')
			field.errorMessage = obj.message; //current errorMessagehave to the empty on value change
		  else 
			field.errorMessage = "";
		
		  field.errorType = errorType;
		  
		  this.setState({
			steps: steps,
		  });
      var sid = id.split(".").slice(0, 2).join(".");
		  this.onDropDownValueChangeHandleSectionCount(val, id, currentStepIndex);
		  this.onValueChangeHandleVisibilityandState(val, id, currentStepIndex,"","","",sid);
		  this.onDropDownValueChangeHandleAddNewPage(val, id, currentStepIndex);
		  this.onDropDownCountChangeHandleAddNewPage(val, id, currentStepIndex);
        }
    }
    
    if(steps[currentStepIndex].name.toLowerCase() === constants.hh_step_name.toLowerCase()){
      this.autoPopulateMember(steps,false,currentStepIndex)
    } 
    this.onDataChange(currentStepIndex,steps,id,"");
 };

  onValueChangeHandleVisibilityandState = (val, id, currentStepIndex,confirmBeforeClear,unSelectMember,field,sid) => {
    var steps = getSteps();
	
    // also check for the type
    // you cannot check for undefnied
    // all fields will have the id
	
	
	
    steps.forEach(s => {
      let sDepObj;
      if(s.Dependency && s.Dependency.length>0)
      {
        sDepObj = s.Dependency.filter(d=> d.DependencyID==id)[0];
      }
      if (sDepObj && sDepObj.DependencyID == id) {
        s.ShouldBeRendered = false;
      }
    });
	
	//setField(id , val , currentStepIndex);
    // Field dependecy Code
    steps.forEach(step=>{
      step.sections.forEach((f) => {
        f.fields.forEach((d) => {
          let dDepObj = d.Dependency && d.Dependency.filter(d=>d.DependencyID ==id)[0];
          d.Dependency && d.Dependency.forEach((df)=>{
            if(dDepObj){
              if(df.DependencyType && df.DependencyType === "Validation"){
                d.validations && d.validations.forEach((v) => {
                  if(v.validation === "IsMandatory"){
                    v.toggleValidation ? val === df.DependencyValue ? v.toggleValidation = "enable" : v.toggleValidation = "disable" : null;
                  }
                })
              }
              if (df.DependencyType === "Visibility"){
              dDepObj.DependencyValue != '' ? (dDepObj.DependencyValue === val && 
              dDepObj.DependencyID == id) ? d.ShouldNotBeRendered = false : dDepObj.DependencyValue != val && 
              dDepObj.DependencyID == id ? d.ShouldNotBeRendered = true : null : null;
              }
            }
          })
        })
      })
    })
   
	
    // Get the sections which are dependent on the field id

    // This is currently only getting the current index   
      steps.forEach(step=>{
        var sectionsArray = step.sections.filter(
          s=>s.Dependency && s.Dependency.filter(d=>d.DependencyID==id)[0]
        );
        var sectionsAddress = step.sections.filter(
          s=>s.Dependency && s.Dependency.filter(d=>d.DependencyStateID && d.DependencyStateID==sid)[0]
        );
        sectionsArray && sectionsArray.forEach((section) => {
          let secDepObj;
          if(section.Dependency && section.Dependency.length>0){
            secDepObj = section.Dependency.filter(s=>s.DependencyID==id)[0];
          }
          if (val) {               
            if (secDepObj && secDepObj.DependencyType == "Visibility") {
              if (secDepObj.DependencyValue.toLowerCase() == val.toLowerCase() 
                  && secDepObj.DependencyID == id) {
                section.ShouldNotBeRendered = false;
               
              }
              else if (secDepObj && secDepObj.DependencyValue.toLowerCase() != val.toLowerCase() 
              && secDepObj.DependencyID == id) {
                let newFields;  
                steps.forEach(step=>{          
                step.sections.forEach((d) => {
                  if(d.Dependency && d.Dependency.length>0){
                    d.Dependency.forEach(dDepObj=>{
                    if (dDepObj.DependencyID == id) newFields = d.fields;
                  if (typeof newFields != 'undefined') {
                    newFields.forEach((k) => {
                        if(k.id == dDepObj.DependencyID){
                          if (dDepObj.DependencyType == 'Visibility')
                          d.ShouldNotBeRendered = true;
                          }
                    })
                  }
                })
              }
            })
          })
          if(!confirmBeforeClear && !unSelectMember){   
            for (var i = 0; i < section.fields.length; i++) {
                field.memDepModal = false;
              section.fields[i].currentValue = section.fields[i].initialValue;
              section.fields[i].errorMessage = ""
              section.fields[i].errorType = "";
              section.isNotCollapsed = true;
              if(section.fields[i].subFields && section.fields[i].subFields.length > 0){
                section.fields[i].subFields.forEach(sf => {
                    sf.currentValue = sf.initialValue;
                    sf.errorMessage = ""
                    sf.errorType = "";
                    let depFields = section.fields[i].subFields.filter(
                      s=>s.Dependency && s.Dependency.filter(d=>d.DependencyID==sf.id && d.DependencyType == 'Visibility')[0]
                    );
                    depFields.forEach((dsf)=>{
                      dsf.ShouldNotBeRendered = true;
                    })
                    if(sf.isRestrictMembers){
                      sf.options = JSON.parse(JSON.stringify(this.state.pregOptions))
                  }
                })
                // for tax no need to remove extra fields
                if(!section.isLoop) section.fields.splice(1);
              } 

            }
            this.clearTheEmtySteps(steps)
            if(section.fields.length>0){
              section.isNotCollapsed =true;
            }
            section.ShouldNotBeRendered = true; 
          }else {     
            let modalStatus = false; 
            let breakCheck = false;      
            for (var i = 0; i < section.fields.length; i++) {
              if(section.fields[i].currentValue && section.fields[i].currentValue.length>0){
                val = "Yes"
                setField(id , val , currentStepIndex);
                field.memDepModal = true;
                modalStatus = true
              }else if(section.fields && section.fields[i].subFields && !section.ShouldNotBeRendered){
                for(let j = 0; j < section.fields[i].subFields.length; j++){
                  let sField = section.fields[i].subFields[j];
                  if(sField.currentValue && !field.memDepModal){
                   if(Array.isArray(sField.currentValue) && sField.currentValue.length===0){
                    field.memDepModal = false;
                    modalStatus = false
                    sField.errorMessage = "";
                   }else{
                    val = "Yes"
                    setField(id , val , currentStepIndex);
                    field.memDepModal = true;
                    modalStatus = true
                    breakCheck=true
                    break;
                   }
                   
                  } else {
                    field.memDepModal = false;
                    modalStatus = false
                    sField.errorMessage = "";
                  }
                  
                }
                if(breakCheck) break;
              }
              else{ 
                this.clearTheEmtySteps(steps)
                section.ShouldNotBeRendered = true;
                section && section.fields && section.fields.forEach(fd=>{
                  fd.errorType = "";
                  fd.errorMessage = "";
                  fd.subFields && fd.subFields.forEach(sf=>{
                    sf.currentValue = sf.initialValue;
                    sf.errorType = "";
                    sf.errorMessage = "";
                  })
                })
                //section.fields[i].memDepModal = false;
                field.memDepModal = false;
                modalStatus = false
                 }
            }
            if(!modalStatus){
            if(!section.isLoop) section.fields.splice(1);
            if(section.fields.length>0){
              section.isNotCollapsed =true;
            }
              section.ShouldNotBeRendered = true;
            }
          }
           
            // @Mahadesh
            // Get all the sections which are dependent on the dependent fielf of the current field
    
          var clonedsteps  = 	JSON.parse(JSON.stringify(steps));
          clonedsteps.forEach((clonedstep) => {
            clonedstep.sections.forEach((sec) => {
              let secDepObj = sec.Dependency && sec.Dependency.filter(d=>d.DependencyID === id)[0];
              if(secDepObj){
                sec.fields.forEach((field) => {
                  steps.forEach((step,iIndex) =>{	
                    let stepDp = step.Dependency && step.Dependency.filter(d=>d.DependencyID === field.id)[0];					
                      if(stepDp){
                         steps.splice(iIndex,1);
                      }
                  })
                  
                })
              }
            });
          });
          
          
              }
            }
    
            if (secDepObj.DependencyType == "State") {
              var dependenStateSection = steps[currentStepIndex].sections.filter(
                (x) => x.id == secDepObj.DependencyStateID
              )[0];
              if (secDepObj.DependencyValue === val) { // added for onchange yes or no it home address is mapping to mailing address
                for (var i = 0; i < section.fields.length; i++) {
                  section.fields[i].currentValue =
                    dependenStateSection.fields[i].currentValue; // Check this
            section.fields[i].errorMessage = "";
            section.fields[i].disabled = true;
                }
              } else {
                for (var i = 0; i < section.fields.length; i++) {
                  section.fields[i].currentValue = "";
            section.fields[i].disabled = false;
                }
              }
            }
          } else if (secDepObj.DependencyType == "Visibility")
            section.ShouldNotBeRendered = true;
    
        /*  @Mounika
               removing the step if not matching with dependency value */
               steps.forEach((step,iIndex)=>{
                 let sDepObj;
                 if(step.Dependency && step.Dependency.length>0){
                   sDepObj = step.Dependency.filter(s=>s.DependencyType!==constants.empty_space)[0];
                 }
                if(sDepObj && sDepObj.DependencyID && sDepObj.DependencyValue!==constants.empty_space){
                  steps.forEach((sStep)=>{
                    sStep.sections.forEach(sSection=>{
                      sSection.fields.forEach(sField=>{
                        if(sField.currentValue){
                          if(sField.id==sDepObj.DependencyID && sField.currentValue.toLowerCase()!==sDepObj.DependencyValue.toLowerCase()){
                            steps.splice(iIndex,1);
                          }
                        }                    
                      })
                  })
                })
                }
              })
        });

        if(sectionsAddress && sectionsAddress.length>0){
          let addrObj = sectionsAddress.filter(secAddr=>secAddr.Dependency && secAddr.Dependency.filter(s=>s.DependencyType==="State")[0])
         
          let addrSection =[]
          let sameRnot = "";
          if(addrObj && addrObj.length>0){
            addrSection = steps[currentStepIndex].sections.filter(s=>s.id === sid)
            if(addrSection && addrSection.length>0){
              let addVal = sectionsAddress[0].Dependency[0].DependencyID
              sameRnot = steps[currentStepIndex].sections.filter(s=>s.fields && s.fields.filter(f=>f.id=== addVal)[0])
              if(sameRnot && sameRnot.length>0){
                if(sameRnot[0].fields && sameRnot[0].fields.length>0 && sameRnot[0].fields && 
                  sameRnot[0].fields[0].currentValue && sameRnot[0].fields[0].currentValue.toLowerCase() === addrObj[0].Dependency[0].DependencyValue.toLowerCase()){
                for (var i = 0; i < addrSection[0].fields.length; i++) {
                  sectionsAddress[0].fields[i].currentValue =
                  addrSection[0].fields[i].currentValue; // Check this
                }
               
                }
              }
            }            
          }         
                
        }
    
      })
   

  };

  onDropDownValueChangeHandleSectionCount = (val, id, currentStepIndex) => {
	  
   
   var steps = getSteps();

    // Get the section

    var sid = id.split(".").slice(0, 2).join(".");;

    var section = steps[currentStepIndex].sections.filter(
      (x) => x.id == sid
    )[0];

    var field = section.fields.filter((x) => x.id == id)[0];

    field.currentValue = val;

    // Get the sections which are dependent on the field id
    // This is currently only getting the current index
    

    steps.forEach(step=>{
      var dependenctSectionsArray = step.sections.filter(
        s=>s.Dependency && s.Dependency.filter(d=>d.DependencyID == id)[0]
      );
      if(dependenctSectionsArray.length>0){
        var cc = dependenctSectionsArray[0];
  
        if (typeof cc === "undefined") return;
        let fIds= JSON.parse(JSON.stringify(cc.fields))
        var ccffCount = cc.fields.length;
       
        if(val==1){
          cc.ShouldNotBeRendered = true;
          var countToRemove = ccffCount - val
          if(ccffCount>1) cc.fields.splice(-countToRemove)
           // deleting particualr step not maching with cc field   	
           steps = removeStepOnChange(fIds,cc.fields,steps,true)
        }
        else if (val && val < ccffCount + 1) {
          var countToRemove = ccffCount + 1 - val;
          cc.fields.splice(-countToRemove);    
           // deleting particualr step not maching with cc field   	
           steps = removeStepOnChange(fIds,cc.fields,steps,false)  
        } else {
          // Get the count of items to be added.
          cc.ShouldNotBeRendered = false;
          var countToAdd = val - (ccffCount + 1);
    
          for (var k = 0; k < countToAdd; k++) {       
            let lastField = cc.fields[cc.fields.length-1];
            let elementCopy = copyField(lastField,cc);        
            cc.fields.push(elementCopy);
          }
        }
      }
  
     })
 

    this.setState({
      steps: steps,
    });
  };

  onDropDownValueChangeHandleAddNewPage = (val, id, currentStepIndex) => {
    var steps = getSteps();

    // Since steps are filtered based on the ShouldBeRendered ,
    // Get the original steps and add the steps which have ShouldBeRendered as false.

    var osteps = JSONSteps.original()//origsteps;

    // Get the item which have ShouldBeRendered as false from the osteps.

    var filteredSteps = osteps.filter((x) => x.ShouldBeRendered == false && (x.Dependency && x.Dependency.filter(d=>d.DependencyID == id)[0]));

     
    if (filteredSteps.length == 0) {
      return;
    }
	

	filteredSteps.forEach((step) => {
		
		var anyone = false;
		// If the step.Relation is undefined then set the step as Or because Or logic will work for Single case also.
		
		if(typeof step.Relation === 'undefined')
			step.Relation = "Or"

		if(step.Relation == "Or")
		{
			 anyone = false;
		
			// get all ids apart from the id which is currently under inspection
			
			let sDepObjArray;
			if(step.Dependency && step.Dependency.length>0){
			  sDepObjArray = step.Dependency;
			}
			
			// Now loop the ids so that we are able to find out the current value 
			// see if they match with the 
			
			for(var i = 0 ;i < sDepObjArray.length ; i++){
				
				  var sDepObj = sDepObjArray[i];
				
				  if(sDepObj && sDepObj.DependencyID && sDepObj.DependencyValue) {					  
					  
					  // Get the fields value with the id as sDepObj.DependencyID
					 
					  if(sDepObj.DependencyValue == getFieldValue(sDepObj.DependencyID)){
						  anyone = true;
						  break;
					  }

				}
				
			}
			
		}
		
		
		else if(step.Relation == "And") {			
			
			 anyone = true;
		
			// get all ids apart from the id which is currently under inspection
			
			let sDepObjArray;
			if(step.Dependency && step.Dependency.length>0){
			  sDepObjArray = step.Dependency;
			}
			
			// Now loop the ids so that we are able to find out the current value 
			// see if they match with the 
			
			for(var i = 0 ;i < sDepObjArray.length ; i++){
				
				  var sDepObj = sDepObjArray[i];
				
				  if(sDepObj && sDepObj.DependencyID && sDepObj.DependencyValue) {					  
					  
					  // Get the fields value with the id as sDepObj.DependencyID
					 
					  if(sDepObj.DependencyValue !== getFieldValue(sDepObj.DependencyID)){
						  anyone = false;
						  break;
					  }

				}
				
			}
			
		}
		
		
			
			// If any one is true then simply execute the condition.
			if(anyone) {
				
				// if the step  is already add do not add again.
				
				    let indexArray = constants.empty_space;
					let stepNeedToAdd = filteredSteps.filter(x=>x.Dependency && x.Dependency.filter(d=>d.DependencyValue.toLowerCase()==val.toLowerCase())[0]);
					
					 var itemAlreadyAdded = false;
					
					steps.forEach((step) => {						
						if(stepNeedToAdd  &&  stepNeedToAdd.length > 0 && step.id == stepNeedToAdd[0].id)
						  itemAlreadyAdded = true
						
					});					
					
					if(!itemAlreadyAdded) {
						
						/* @Mounika
						inserting the selected step in particular index */
						if(stepNeedToAdd.length>0) {
						  indexArray =  parseInt(stepNeedToAdd[0].id);
						  for(let s=0;s<steps.length;s++){
							if(parseInt(steps[s].id)>indexArray){
                stepNeedToAdd.filter(s=>s.ShouldBeRendered =true)
							  steps.splice(s, 0,...stepNeedToAdd);
							  break;
							}
						  }
						 
						}
					}
				
			}
			else{
				  /* @Mounika
					removing the step if already exists in steps matches with id not value */
				
				 steps.forEach((step,i)=>{
					let sDepObj;
					if(step.Dependency && step.Dependency.length>0){
					  sDepObj = step.Dependency.filter(s=>s.DependencyID===id)[0];
					}
					if(sDepObj && sDepObj.DependencyID && sDepObj.DependencyValue){
					  if(sDepObj.DependencyID==id && sDepObj.DependencyValue.toLowerCase()!==val.toLowerCase()){
						steps.splice(i,1);
					  }
					}
				  })
				
				/*  let stepIndex=JSONSteps.steps.findIndex(x=>x.Dependency && x.Dependency.filter(d=>d.DependencyID == id)[0]);
				  if(stepIndex>0)
					{
						steps.splice(stepIndex, 1)
					}*/
			}
			
	
		
	});
	
	

	
    // let indexArray = constants.empty_space;
    // let stepNeedToAdd = filteredSteps.filter(x=>x.Dependency && x.Dependency.filter(d=>d.DependencyValue.toLowerCase()==val.toLowerCase())[0]);
    // /* @Mounika
    // inserting the selected step in particular index */
    // if(stepNeedToAdd.length>0){
      // indexArray =  parseInt(stepNeedToAdd[0].id);
      // for(let s=0;s<steps.length;s++){
        // if(parseInt(steps[s].id)>indexArray){
          // steps.splice(s, 0,...stepNeedToAdd);
          // break;
        // }
      // }
     
    // }
 
    // else{
      // let stepIndex=JSONSteps.steps.findIndex(x=>x.Dependency && x.Dependency.filter(d=>d.DependencyID == id && d.DependencyValue && d.DependencyValue.toLowerCase()!=val.toLowerCase())[0]);
      // if(stepIndex>0)
		// {
			// steps.splice(stepIndex, 1)
		// }
    // }


    var field = setField(id , val , currentStepIndex);

   

  };

  onDropDownCountChangeHandleAddNewPage = (val, id, currentStepIndex) => {
	 
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    else {
      steps = this.props.steps
    }

    // Now we have the full steps from the previous step	
    // Now get the step which depends on the field id and the DependencyType is constants.dep_type_count	
    var dependentSteps = steps.filter(x => x.name.toLowerCase()===constants.hh_step_name.toLowerCase() && x.Dependency && x.Dependency.filter(d=>
      d.DependencyType == constants.dep_type_count)[0]
     );
      
      /* @Mounika
      Added below logic on reselection of drop down value for adding member */
      if(dependentSteps.length==0){
        // getting the member step  from original step initial it won't be exists
        let memSteps = JSONSteps.original().filter(x => x.Dependency && 
          x.Dependency.filter(d=> d.DependencyID == id &&
          d.DependencyType == constants.dep_type_count)[0]);
        // getting the postion where to add new step from original
         let hhCountStep = steps.filter(s=>s.Dependency && s.Dependency.filter(d=>d.DependencyType===constants.dep_type_count)[0]);
         hhCountStep && hhCountStep.forEach(memDep=>{
          memDep.personNameIndex=1;
         })
        memSteps.forEach(memStep=>{
          let personIndex =2;
          let extraStep = false;
          let indexArray = memStep && parseInt(memStep.id);
          let sIndex = steps.findIndex(s=>parseInt(s.id)===indexArray)  
          let intialSteps=[]; 
          memStep.personNameIndex = personIndex;   
          if(parseInt(val)>2){
            for (let c = 0; c < parseInt(val)-1; c++) {
              intialSteps.push(memStep);
            }
            let changeIDSteps = JSON.parse(JSON.stringify(intialSteps));            
              intialSteps[0] = changingExistingStepDependencyId(intialSteps[0],steps,0) 
              let modificationSteps = []  
            if(intialSteps[0].name.toLowerCase()===constants.hh_step_name.toLowerCase()){ 
              intialSteps[0].ShouldBeRendered = true;
              if(sIndex>0) steps.splice(sIndex+1, 0,intialSteps[0]);
              else{
                for(let s=0;s<steps.length;s++){            
                  if(parseInt(steps[s].id)>indexArray){
                    steps.splice(s, 0,intialSteps[0]);
                    break;
                  }else if(parseInt(steps[steps.length-1].id)<indexArray){
                    steps.push(intialSteps[0]);
                    break;
                  }                  
                }}
              }
              personIndex++;

              let sIndex = steps.findIndex(m=>parseInt(m.id)===indexArray)  
            if(intialSteps[0].name.toLowerCase()===constants.hh_step_name.toLowerCase()){
             modificationSteps= changeIDSteps.slice(1);
            }else{
              extraStep = true;
              personIndex--;
              modificationSteps= changeIDSteps;
            }
            let intialNewSteps = changeStepIDs(modificationSteps, true,steps,extraStep,personIndex);
            if(intialNewSteps){                               
                if(sIndex>0) steps.splice(sIndex+1, 0,...intialNewSteps);
            }                       

          } else{
            if(memStep && parseInt(val) !== 1){
              if(memStep.name.toLowerCase()===constants.hh_step_name.toLowerCase()){
                for(let s=0;s<steps.length;s++){
                  memStep = changingExistingStepDependencyId(memStep,steps,0)
                  memStep.ShouldBeRendered = true
                  if(parseInt(steps[s].id)>indexArray){
                    steps.splice(s, 0,memStep);
                    break;
                  }else if(parseInt(steps[steps.length-1].id)<indexArray){
                    steps.push(memStep);
                    break;
                  }
                }
              }else{
                let newSteps=[];
                newSteps.push(memStep);
                let intialNewSteps = changeStepIDs(newSteps, true,steps,true,personIndex);
                let sIndex = steps.findIndex(s=>parseInt(s.id)===indexArray)                    
                if(sIndex>0) steps.splice(sIndex+1, 0,...intialNewSteps);
              }
              
            } 
          }
        })
       
      }
    // Get the index of the step .	
    // This is important because from the same index we need add more steps	
    if (typeof dependentSteps !== 'undefined' && dependentSteps.length > 0) {
         //adding new steps in after retrive 
    steps.forEach(step=>{
      step.sections.forEach(section=>{
        if(section.Dependency){
          //getting the no.of sections (cc compnent) to add the steps
          let sec = section.Dependency && section.Dependency.filter(d=>d.DependencyType===constants.dep_type_count)
          if(sec.length>0){                
            section.fields.forEach((field,fIndx)=>{
              //checking the step already exists or not with cc component field id
              let mStep = steps.filter(step=>step.Dependency && step.Dependency.filter(d=>d.DependencyID===field.id)[0]);
              if(mStep.length>0){}
              //if step not exists adding the step
                  else {                
                    let depSteps = JSONSteps.original().filter(s=>s.Dependency && s.Dependency.filter(d=>d.DependencyType===constants.dep_type_count)[0])        
                    depSteps.forEach(addStep=>{                          
                      if(fIndx>0){
                        //getting field id to check step Index
                        let lastFieldId = section.fields[fIndx-1].id;
                        //to find step index where to add new step
                        let sIndex = steps.findIndex(s=>s.name.toLowerCase()===addStep.name.toLowerCase() && s.Dependency && s.Dependency.filter(d=>d.DependencyID==lastFieldId)[0])
                        //changing the step dependency id wrt cc component field id
                        let newStep = changingExistingStepDependencyId(addStep,steps,fIndx);
                        let tobeModified =[];
                        tobeModified.push(newStep);
                        //getting personIndex of last member
                        let person = steps.filter(s=>s.name.toLowerCase()===addStep.name.toLowerCase() && s.Dependency && s.Dependency.filter(d=>d.DependencyID==lastFieldId)[0])[0];
                        let personIndex = person.personNameIndex+1;
                        //changing the step id's dynamically 
                        let modifiedStep = changeStepIDs(tobeModified, true,steps,false,personIndex);
                        //updating to the existing step
                        if(sIndex>0) steps.splice(sIndex+1,0,modifiedStep[0])
                      }                         
                      
                    })                       
                  }               
            })
          }
        }
      })
    })
      }
   

    this.setState({
      steps: steps
    });
  }

  onSelectedValue = (val, id, currentStepIndex, ftype, sfid,confirmBeforeClear,unSelectMember,modalClose,isDep,isAuto) => {
    var steps = null;
    var sections = null;

    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    else {
      steps = this.props.steps
    }
    if(!isAuto) this.onDataChange(currentStepIndex,steps,id,sfid,isDep)
    //var datalist = steps[currentStepIndex].sections[1].fields[0].options;
    //get the index from the id.
    if (typeof id !== "undefined") {
      var sid = id.split(".").slice(0, 2).join(".");;
      var section = steps[currentStepIndex].sections.filter(
        (x) => x.id == sid
      )[0];
      var field = section.fields.filter((x) => x.id == id)[0];
      var subfield = field.subFields && field.subFields && field.subFields.filter((x) => x.id == sfid)[0];

	   // Empty the error message
	   if(field){field.errorMessage = constants.empty_space;}
     if(subfield){subfield.errorMessage = constants.empty_space;}
	   
      if (val && val.currentTarget && val.currentTarget.type == "select-one") {
        if(field){field.currentValue = val.currentTarget.value;}
        if(subfield){subfield.currentValue = val.currentTarget.value;}
      } else {
        if (ftype == "checkBoxGroup" || ftype == "select") {
          let newArray = [];
          for (let i = 0; i < val.length; i++) {
            let obj = {
              personFullName: val[i].label,
              personNameIndex: val[i].personNameIndex
            }
            newArray.push(obj)
          }
          if(modalClose){
            field.memDepModal = false
            //Below setTimeout is added for react-select component
            createSetTimeoutPolyFill(() => {
              document.activeElement.blur();
            }, 0)
          }
          else{if(field.currentValue && field.currentValue.length>newArray.length && confirmBeforeClear){
            if(confirmBeforeClear && unSelectMember){
              field.memDepModal = true
            }else{
              if(field){
                field.currentValue = newArray;
                field.message = constants.empty_space;
              }
            }
          }else{  
            if(field.currentValue && field.currentValue.length<newArray.length){
              field.memDepModal = false
            }else{
              field.memDepModal = false;
              //Below setTimeout is added for react-select component
              createSetTimeoutPolyFill(() => {
                document.activeElement.blur();
              }, 0)
            }  
            if(field){
              field.currentValue = newArray;
              field.message = constants.empty_space;
            }       
            if(subfield){
                subfield.currentValue = newArray;
                subfield.message = constants.empty_space;
            }
          }
        }

        }
        else {
          if(field){
            field.currentValue = val;
            }
            if(subfield){
            subfield.currentValue = val;
            }        
        }

      }

      if(subfield && subfield.isRestrictMembers && section.fields.length>1) dropDownChangeGQ(section.fields,field)

      this.setState({
        steps: steps,
      });
      this.clearTheEmtySteps(steps)
            
    }
  };


  render() {
    if(this.state.error)throw this.state.error;
    const {
      goToStep,
      addSection,
      addDynamicSection,
      update,
      change,
      onblur,
	    onsubfieldsblur,
      saveasDraft,
      showPopup,
      onRemoveMultiSelectedValues,
      onSelectedValue,
      addressValidation,
      onAccordionChange,
      setSnapStep,
      setSnapSubmit,
      onChangeSelectedMelissaData,
      onCustomModalClose,
      onChangedDataMap,
      formingServerJSON,
      updateSnap,
      getValidation,
      getSubFieldValidation,
      updateSubFields,
      progressBarChanges,
      setURLprops,
      onAccordionCompChange,
      formingMembers,
      autoSave,
      clearAutoSaveCounter
    } = this;
    const { currentStepIndex, members, moduleData, currentModule } = this.state;
    const { children, steps } = this.props;

    return (
      <WizardContext.Provider
        value={{
          currentStepIndex,
          steps,
          members,
          goToStep,
          addSection,
          addDynamicSection,
          update,
          onblur,
		      onsubfieldsblur,
          removebuttonCC,
          change,
          saveasDraft,
          onAccordionChange,
          showPopup,
          onRemoveMultiSelectedValues,
          onAddMember,
          onSelectedValue,
          customControlOnChange,
          addressValidation,
          setSnapStep,
          setSnapSubmit,
          onChangeSelectedMelissaData,
          onCustomModalClose,
          onChangedDataMap,
          formingServerJSON,
          updateSnap,
          getValidation,
          getSubFieldValidation,
          updateSubFields,
          moduleData,
          progressBarChanges,
          setURLprops,  
          onAccordionCompChange,
          currentModule,
          formingMembers,
          autoSave,
          clearAutoSaveCounter
        }}
      >
        {children}
      </WizardContext.Provider>
    );
  }
}

WizardProvider.propTypes = {
  steps: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};

WizardProvider.defaultProps = {
  steps: [],
};

export default WizardProvider;


