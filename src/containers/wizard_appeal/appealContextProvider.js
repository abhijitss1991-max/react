import React, { Component } from "react";
import PropTypes from "prop-types";
import { save } from "../../actions/meMyHousehold/meMyHouseholdService";
import { addressSuggestionsService } from "../../actions/meMyHousehold/addressSuggestionsService"
import moment from 'moment';
import * as constants from "../wizard/commonConstant";
import "../wizard/utilities";
import Storage from '../../utils/storage';

import { getSteps, isFieldType, getField, setField, getSubField, setSubField, getFieldValue } from "./appeal_helper"
import { validateDate, validateInput, validateRadio, validateSelect, checkDateValidation } from "../wizard/validations"

export const WizardContext = React.createContext();

export let ApealWizardProviderInstance = null;
export let errorsCount = 0;

import {
  removebuttonCC,
  onAddMember,
  customControlOnChange,
  dropDownChangeGQ
} from "./appealCustomControl";
import { calculateAge } from "./workFlowUtil";
import JSONSteps from './appealJSONSteps';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';


class WizardProvider extends Component {
  constructor(props) {
    super(props);
    ApealWizardProviderInstance = this;
    
    this.state = {
      currentStepIndex: 0, showAppUpdateStatus: false, members: [], currentModule: "",
      snapStep: true, esnapSubmit: false, moduleData: [], isRegisteredVoter: false, propData: "",
      isCompleteApp: false, isSaved: true, modIndex: "", submitInfo: false, submitCompleted: false, programs: [],
      error: null
    };
  }


  setURLprops = (propData) => {
    this.setState({ propData: propData })
  }


  /* @author Mounika
     for custom components  mab be multiple components 
    may load forming the array based no.of fields*/
  formCustomFields = (field, obj, propertyArr, fIndex, section, allMembers) => {
    let JSON = [];

    if (field.subFields && field.subFields.length > 0) {
      let subObj = {}
      field.subFields.forEach(sf => {
        if (sf.api_key) {
          let key = sf.api_key;
          if (key.match(/\./g).length === 2) {
            let arr = sf.api_key.split(".")
            let addr = {}
            addr[arr[2]] = sf.currentValue ? sf.currentValue : sf.initialValue;
            if (subObj[arr[1]]) {
              subObj[arr[1]] = Object.assign(subObj[arr[1]], addr)
            } else {
              subObj[arr[1]] = addr;
            }
          } else {
            let propertyArr = key && key.split(".");
            subObj[propertyArr[1]] = sf.currentValue ? sf.currentValue : sf.initialValue;
          }
        }
      })

      field.currentValue = subObj;
      if (field.member) {
        let person = {
          memberDetails: field.member
        }
        field.currentValue = Object.assign(field.currentValue, person)
      }
      else if (section.isLoop) {
        let person = {
          memberDetails: allMembers[fIndex]
        }
        field.currentValue = Object.assign(field.currentValue, person)
      }
    }

    if (obj[propertyArr[0]]) {
      if (field.currentValue) {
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
    else {
      let tempArray = [];
      let tempObj = {};

      tempArray.push(field.currentValue);
      tempObj[propertyArr[1]] = tempArray;
      obj[propertyArr[0]] = tempObj;
    }
  }

  memberData = (hhSteps, hoh) => {
    let memberData = [];
    hhSteps && hhSteps.forEach(mm => {
      let fname, lname, suffix, dob;
      mm.sections.forEach(ms => {
        ms.fields.forEach(field => {
          if (field.name === "firstName") {
            fname = field.currentValue
          }
          if (field.name === "lastName") {
            lname = field.currentValue
          }
          if (field.name === "suffix") {
            suffix = field.currentValue
          }
          if (field.name === "dateOfBirth") {
            dob = field.currentValue
          }
        })

      })
      let hhMember = {
        personFullName: fname + ' ' + lname + ' ' + (suffix ? suffix : ''),
        personFullNameSignature: fname + ' ' + lname,
        personNameIndex: hoh ? 1 : mm.personNameIndex,
        dob: dob
      }
      memberData.push(hhMember)
    })
    return memberData
  }
  updateMemberName = (steps) => {
    let allMembers = [];
    let hStep = steps.filter(s => s.name === constants.hoh_step_name);
    let memObj = this.memberData(hStep, true);
    if (memObj) {
      memObj.forEach(obj => {
        allMembers.push(obj)
      })
    }
    let hhSteps = steps.filter(s => s.name.toLowerCase() === constants.hh_step_name.toLowerCase());
    let memObjs = this.memberData(hhSteps, false);
    if (memObjs) {
      memObjs.forEach(obj => {
        allMembers.push(obj)
      })
    }
    return allMembers;
  }
  combinedItems = (arr, arrayKeys, obj) => {
    arrayKeys.forEach(key => {
      let eachMem = [];
      arr.forEach((item) => {
        if (item[key]) {
          eachMem.push(item[key])
        }
      })
      let newArr = [];
      eachMem && eachMem.forEach(mem => {
        let exists = newArr.findIndex(m => m.personNameIndex === mem.personNameIndex);
        if (exists >= 0) {
          newArr[exists] = Object.assign(newArr[exists], mem)
        } else {
          newArr.push(mem)
        }
      })
      obj[key] = newArr;

    })

    return obj;
  }

  getAgeBasedOnAppStartDate = (dob, appDate) => {
    const newdob = moment(dob);
    return moment(appDate).diff(newdob, 'years');
  }


  formingMembers = (members, headOfhouseholdInfo, hhMembersInfo) => {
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
        dob: headOfhouseholdInfo.dateOfBirth,
        appDate: headOfhouseholdInfo.applicationStartDate
      };
    }

    //members.push(headOfHouseHold);

    if (hhMembersInfo && hhMembersInfo.length > 0) {
      for (let i = 0; i < hhMembersInfo.length; i++) {
        if (hhMembersInfo[i]) {
          let hhMember = {
            label: hhMembersInfo[i].firstName + ' ' + hhMembersInfo[i].lastName + ' ' + (hhMembersInfo[i].suffix ? hhMembersInfo[i].suffix : ''),
            value: hhMembersInfo[i].personNameIndex,
            personNameIndex: hhMembersInfo[i].personNameIndex,
            age: calculateAge(hhMembersInfo[i].dateOfBirth),
            gender: hhMembersInfo[i].gender,
            isHead: false,
            dob: hhMembersInfo[i].dateOfBirth
          }
          //members.push(hhMember);
        }
      }
    }
    this.setState({ members: members })
    return members
  }

  /* @author Mounika
    forming JSON object to Node API  */
  formingServerJSON = (steps, obj, stepIndex, isErrOrSave, isRetrive, isSave, isNxt, isAppSubmit) => {
    let memberJSON = [];
    let arrayKeys = [];
    
    let stepName = steps[stepIndex] && steps[stepIndex].name
    if (!isSave && stepName !== "summary") {
      steps = this.clearSubmitPageData(steps);
    }
    /* @author Mounika
      below code is for auto populating the household custom component fields in next member pages*/
    let ccFields = [];
    steps.forEach(mainStep => {
      mainStep.sections.forEach(mainSection => {
        let depTypeObj;
        if (mainSection.Dependency && mainSection.Dependency.length > 0) {
          depTypeObj = mainSection.Dependency.filter(d => d.DependencyType == constants.dep_type_count)[0];
        }
        if (depTypeObj && depTypeObj.DependencyType == constants.dep_type_count) {
          ccFields = mainSection.fields;
        }
      })
    });

    /* @author Mounika
    Auto populating fields in member page ends*/
    let allMembers = this.updateMemberName(steps);
    this.clearTheEmtySteps(steps, isErrOrSave);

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
            section.fields.forEach((field, fIndex) => {
              if (field.api_key) {
                let key = field.api_key;
                let propertyArr = key && key.split(".");
                let memberData = allMembers.filter(am => am.personNameIndex === step.personNameIndex)[0];
                step.personFullName = memberData && memberData.personFullName;
                if (step.name !== constants.hh_step_name && allMembers.length === 1) {
                  step.personNameIndex = 1;
                }
                let person = {
                  memberDetails: {
                    personFullName: memberData && memberData.personFullName,
                    personNameIndex: step.personNameIndex
                  },
                  personNameIndex: step.personNameIndex,
                  employmentMemberName: memberData && memberData.personFullName
                }
                if (membJSONobj[propertyArr[0]]) {
                  membJSONobj[propertyArr[0]] = Object.assign(membJSONobj[propertyArr[0]], person)
                } else {
                  membJSONobj[propertyArr[0]] = person
                }
                /* @author Mounika
                  for custom components  mab be multiple components may load forming the array based no.of fields*/
                if (field.isCustom) {
                  this.formCustomFields(field, membJSONobj, propertyArr, fIndex, section, allMembers);
                } else {
                  /* @author Mounika
                    for other components or fields forming the json*/
                  let fieldObj = {}
                  if (field.subFields && field.subFields.length > 0) {
                    let subObj = {}
                    field.subFields.forEach(sf => {
                      if (sf.api_key) {
                        let key = sf.api_key;
                        let propertyArr = key && key.split(".");
                        subObj[propertyArr[1]] = sf.currentValue;
                      }
                    })
                    field.currentValue = subObj;
                    fieldObj = field.currentValue ? field.currentValue : field.initialValue
                  }
                  else fieldObj[propertyArr[1]] = field.currentValue ? field.currentValue : field.initialValue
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
            section.fields.forEach((field, fIndex) => {
              if (field.api_key) {
                let key = field.api_key;
                let propertyArr = key && key.split(".");
                if (propertyArr && propertyArr.length) {
                  if (propertyArr[1]) {

                    if (field.isCustom) {
                      this.formCustomFields(field, obj, propertyArr, fIndex, section, allMembers);
                    }
                    else {
                      if (field.subFields && field.subFields.length > 0) {
                        let subObj = {}
                        field.subFields.forEach(sf => {
                          if (sf.api_key) {
                            let key = sf.api_key;
                            let propertyArr = key && key.split(".");
                            subObj[propertyArr[1]] = sf.currentValue;
                          }
                        })
                        field.currentValue = subObj;
                        JSONobj = subObj;
                      }
                      else
                        JSONobj[propertyArr[1]] = field.currentValue ? field.currentValue : field.initialValue;
                      if (obj[propertyArr[0]]) {
                        obj[propertyArr[0]] = Object.assign(
                          obj[propertyArr[0]],
                          JSONobj
                        );
                      } else obj[propertyArr[0]] = JSONobj;
                    }
                  } else {
                    obj[propertyArr[0]] = field.currentValue ? field.currentValue : field.initialValue;
                  }

                }
              }
            });
          }
        }


      });
      if (depTypeObj && depTypeObj.DependencyType == constants.dep_type_count) {
        memberJSON.push(membJSONobj);
        let key = Object.keys(membJSONobj)
        if (!arrayKeys.includes(key[0])) {
          arrayKeys.push(key[0])
        }
      }
    });

    obj = this.combinedItems(memberJSON, arrayKeys, obj);




    /* @author Mounika
     esnap step updating based on previous submission*/
    /* let snapStep = steps.filter(s => s.ProgramType === constants.prg_type);
    if (snapStep && snapStep.length > 0) {
      obj["expeditedSnapProgram"] = constants.yes;
    } else {
      obj["expeditedSnapProgram"] = constants.no;
    } */
    

    //obj["personNames"] = [];
    obj["applicationState"] = JSON.stringify({ pageId: stepIndex });
    
    if(obj["appealInfo"]["houseHoldMemberName"].length === 0) {
      obj["appealInfo"]["houseHoldMemberName"] = "";
    }
    let mobileContactInd='', emailContactInd='';
    obj["appealInfo"]["dateOfBirth"] = moment(obj["appealInfo"]["dateOfBirth"]).format('YYYY-MM-DD');
    obj["applicationSubmitDate"] = moment(obj["applicationSubmitDate"]).format('YYYY-MM-DD');
    
    if(obj["contactPreferenceInd"] && obj["contactPreferenceInd"]["emailContactInd"].indexOf("mobileContactInd") > -1) {
      mobileContactInd = 'YES';
    } 
    if(obj["contactPreferenceInd"] && obj["contactPreferenceInd"]["emailContactInd"].indexOf("emailContactInd") > -1) {
      emailContactInd = 'YES';
    }
    obj["contactPreference"]["mobileContactInd"] = mobileContactInd;
    obj["contactPreference"]["emailContactInd"] = emailContactInd;
    /* obj["contactPreference"].hasOwnProperty("mobileContactInd") ? obj["contactPreference"]["mobileContactInd"] = "YES" : obj["contactPreference"]["mobileContactInd"] ="";
    obj["contactPreference"].hasOwnProperty("emailContactInd") ? obj["contactPreference"]["emailContactInd"] = "YES" : obj["contactPreference"]["emailContactInd"] =""; */
        
    /**Show/hide end */
    let headOfhouseholdInfo = obj["headOfhouseholdInfo"];

    if (headOfhouseholdInfo) {
      headOfhouseholdInfo.personNameIndex = 1;
      /**
    * personName mapping for onretreive data (Applications, Changes and Renewals) 
    */
      //obj["personName"] = headOfhouseholdInfo.firstName + " " + headOfhouseholdInfo.lastName;
      
    }
    //let hhMembersInfo = ccFields//obj["householdMemberInfo"];
    /* @author Mounika
       forming member array for showing the selected members in upcoming pages*/
   
    //obj["personNames"] = memList;
    
    //obj["resDisable"] = fectchModuleData ? fectchModuleData.isResDisable : false;
    //obj["language"] = Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : "en"
    //obj.modules = this.state.moduleData
    //obj["applicationType"] = Storage.getItem('retrievalType') ? Storage.getItem('retrievalType') : "Application" // will update once report change and renew gets completes
    obj.authToken = Storage.getItem('token')
        obj.consumerAccountId = Storage.getItem('consumerAccountId')
        obj.userId = Storage.getItem('userId')
    return obj;
  }

  setErrorMessage = (sfield, rule, count, isPrg) => {
    
    if (isPrg) {
      count++
    } else {
      sfield.errorMessage = rule.message;
      sfield.errorType = rule.validation;
      count++
    }
    return count;
  }

  onDataChange = (currentStepIndex, steps, id, sfId, isDep) => {
    let s = steps[currentStepIndex];
    s.modified = true;
    let field = id && getField(id, currentStepIndex)
    let subfield = sfId && getSubField(id, sfId, currentStepIndex)
    let isDependent = false;
    if ((field && field.isDependent) || isDep) {
      isDependent = isDep ? isDep : field.isDependent
    }
    if (subfield && subfield.isDependent) {
      isDependent = subfield.isDependent
    }
    this.setState({ isSaved: false }, () => {
    });
    s.modifiedInReportChange = true;
    Storage.setItem('appealSteps', JSON.stringify(steps));
  }
  
  //zip code validation
  zipValidate = (validateRule, currentValue, errorMessage, errorType) => {
    var filter = new RegExp(validateRule);
    if (validateRule === "^\\d{5}(?:[-]\\d{4})?$") {
      if (currentValue.includes("-")) {
        if (!filter.test(currentValue)) {
          return {
            message: errorMessage,
            type: errorType
          }
        }
      } else {
        if (!(currentValue.length === 9)) {
          return {
            message: errorMessage,
            type: errorType
          }
        }
        var reg = new RegExp('^[0-9]*$');
        if (!(reg.test(currentValue))) {
          return {
            message: errorMessage,
            type: errorType
          }
        }
      }
    }
    else {
      return {
        message: errorMessage,
        type: errorType
      }
    }
  }

  einValidate = (validateRule, currentValue, errorMessage, errorType) => {
    var filter = new RegExp(validateRule);
    if (currentValue.includes("-")) {
      let arr = currentValue.split("-");
      let checkZero = /^0*$/.test(arr[1]);
      if (checkZero) {
        return {
          message: errorMessage,
          type: errorType
        }
      } else if (!filter.test(currentValue)) {
        return {
          message: errorMessage,
          type: errorType
        }
      }
    } else {
      if (!(currentValue.length === 9)) {
        return {
          message: errorMessage,
          type: errorType
        }
      }
    }
  }

  documentOffsetTop = (element) => {
    return element.offsetTop +
      (element.offsetParent ? this.documentOffsetTop(element.offsetParent) : 0);
  };

  // added below code for scroll to first error field/subField
  scrollToElement = (id, sheight) => {
    let top = 0;
    let checkId = document.getElementById(id)
    if (checkId) {
      top = this.documentOffsetTop(document.getElementById(id)) - (window.innerHeight / 5) - sheight;
    }
    window.scrollTo(0, top);
    if (id) {
      /* createSetTimeoutPolyFill(() => {
        scrollToElement(id,0)
        document.getElementById(id) && document.getElementById(id).focus();
      },100)  */
      createSetTimeoutPolyFill(() => {
        document.getElementById(id) && document.getElementById(id).focus();
      }, 500)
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
                this.scrollToElement(field.id, 0)
                isErr = true;
                break;
              }
              if (isErr) break;
            }
          }
          if (isErr) break;
        }
      }
    });
  };

  /* added below code to get sections height which are before error sections and
  doing minus of that height while scrolling to error field */
  getSectionsHeight = (secs, isArr) => {
    let sheight = 0;
    if (secs && secs.length > 1) {
      if (!isArr) {
        secs.pop();
        secs.shift();
      }
      secs.forEach(s => {
        sheight = document.getElementById(s.id) && document.getElementById(s.id).offsetHeight + sheight;
      })
    }
    return sheight;
  }
  /* @author Raju
     step level validation*/
  getValidation = (step, count, steps, obj, currentStepIndex, isPrg) => {
    let allMembers = this.updateMemberName(steps);
    step && step.sections && step.sections.forEach(section => {
      if (section.fields.length > 0) {
        if (section.ShouldNotBeRendered === undefined || section.ShouldNotBeRendered === false) {
          section.fields.forEach((sfield) => {
            var fieldDependencyFlag = false;
            if (sfield.ShouldNotBeRendered) {
              fieldDependencyFlag = true;
              //const currentVal = this.getFieldDependencyValue(section, step);
              var fDepId = sfield.Dependency && sfield.Dependency.length > 0 && sfield.Dependency[0].DependencyID;
              if (!fDepId) {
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

              let sectionDepValue = sfield.Dependency && sfield.Dependency.filter(d => d.DependencyValue.toLowerCase())[0];
              if (sectionDepValue === currentVal) {
                if (!sfield.disabled) {
                  sfield && sfield.validations && sfield.validations.forEach(rule => {
                    if (rule.toggleValidation && rule.toggleValidation === "disable") {
                      sfield.errorMessage = '';
                      sfield.errorType = '';
                      return;
                    }
                    if (rule.validation == constants.is_mand) {
                      if (sfield.currentValue === undefined || sfield.currentValue === constants.empty_space || sfield.currentValue.length == 0) {
                        count = this.setErrorMessage(sfield, rule, count, isPrg)
                      }
                    }

                    if (rule.validation === constants.has_spaces) {
                      var filter = new RegExp(rule.validateRule);
                      if (sfield && sfield.currentValue && sfield.currentValue.match(filter)) {
                        count = this.setErrorMessage(sfield, rule, count, isPrg)
                      }
                    }
                    if (rule.validation === constants.check_regex) {
                      if (sfield.currentValue) {
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(sfield.currentValue)) {
                          let v = this.zipValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                          if (v) {
                            count = this.setErrorMessage(sfield, rule, count, isPrg)
                          }
                        }
                      }

                    }

                    if (rule.validation === constants.check_EIN) {
                      if (sfield.currentValue) {
                        if (rule.validateRule === constants.regex_EIN) {
                          let v = this.einValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                          if (v) {
                            count = this.setErrorMessage(sfield, rule, count, isPrg)
                          }
                        }
                      }
                    }

                    if (rule.validation === constants.is_numeric) {
                      if (sfield.currentValue) {
                        var filter = new RegExp(rule.validateRule);
                        if (!filter.test(sfield.currentValue)) {
                          count = this.setErrorMessage(sfield, rule, count, isPrg)
                        }
                      }

                    }
                  });
                }

              }

            }
            if (!fieldDependencyFlag) {
              if (!sfield.disabled) {
                sfield && sfield.validations && sfield.validations.forEach(rule => {
                  if (rule.toggleValidation && rule.toggleValidation === "disable") {
                    sfield.errorMessage = '';
                    sfield.errorType = '';
                    return;
                  }
                  if (rule.validation == constants.is_mand) {
                    
                    if (sfield.currentValue === null || sfield.currentValue === undefined || sfield.currentValue === constants.empty_space || (sfield.currentValue && sfield.currentValue.length == 0)) {
                      count = this.setErrorMessage(sfield, rule, count, isPrg)
                    }
                  }
                  if (rule.validation === constants.has_spaces) {
                    var filter = new RegExp(rule.validateRule);
                    if (sfield && sfield.currentValue && sfield.currentValue.match(filter)) {
                      count = this.setErrorMessage(sfield, rule, count, isPrg)
                    }
                  }

                  if (rule.validation === constants.check_regex) {
                    if (sfield.currentValue) {
                      var filter = new RegExp(rule.validateRule);
                      if (!filter.test(sfield.currentValue)) {
                        let v = this.zipValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                        if (v) {
                          count = this.setErrorMessage(sfield, rule, count, isPrg)
                        }
                      }

                    }
                  }

                  if (rule.validation === constants.check_EIN) {
                    if (sfield.currentValue) {
                      if (rule.validateRule === constants.regex_EIN) {
                        let v = this.einValidate(rule.validateRule, sfield.currentValue, rule.message, rule.validation)
                        if (v) {
                          count = this.setErrorMessage(sfield, rule, count, isPrg)
                        }
                      }
                    }
                  }

                  if (rule.validation === constants.is_numeric) {
                    if (sfield.currentValue) {
                      var filter = new RegExp(rule.validateRule);
                      if (!filter.test(sfield.currentValue)) {
                        count = this.setErrorMessage(sfield, rule, count, isPrg)
                      }
                    }
                  }

                  if (rule.validation === constants.test_predefined) {
                    rule.definedValues.forEach((val) => {
                      // let lowerfCurrentVal = sfield.currentValue && (sfield.currentValue).toLowerCase();
                      if (sfield.currentValue && sfield.currentValue.toLowerCase().includes(val.toLowerCase())) {
                        count = this.setErrorMessage(sfield, rule, count, isPrg)
                      }
                    })
                  }

                  if (rule.validation === 'minLength' && rule.minLength) {
                    if (sfield.currentValue && sfield.currentValue.length < parseInt(rule.minLength, 10) && sfield.currentValue.length > 0) {
                      count = this.setErrorMessage(sfield, rule, count, isPrg)
                    }
                  }

                  if (rule.validation == constants.vad_type_name) {
                    var headOfhouseholdSignature = constants.empty_space;
                    if (allMembers && allMembers.length > 0) {
                      headOfhouseholdSignature = allMembers[0].personFullNameSignature
                    }

                    if (sfield.currentValue && sfield.currentValue !== headOfhouseholdSignature) {
                      count = this.setErrorMessage(sfield, rule, count, isPrg)
                    }
                  }
                });
              }
            }
          })
        }

        else if (section.ShouldNotBeRendered === true) {
          const currentVal = this.getSectionDependencyValue(section, step);
          let sectionDepValue = section.Dependency && section.Dependency.filter(d => d.DependencyValue && d.DependencyValue.toLowerCase())[0];
          if (currentVal !== undefined) {
            if (sectionDepValue === currentVal) {
              if (section.fields.length > 0) {
                section.fields.forEach((dfield) => {
                  if (!dfield.disabled) {
                    dfield && dfield.validations && dfield.validations.forEach(rule => {
                      if (rule.toggleValidation && rule.toggleValidation === "disable") {
                        dfield.errorMessage = '';
                        dfield.errorType = '';
                        return;
                      }
                      if (rule.validation == constants.is_mand) {
                        if (dfield.currentValue === undefined || dfield.currentValue === constants.empty_space || dfield.currentValue.length == 0) {
                          count = this.setErrorMessage(dfield, rule, count, isPrg)
                        }
                      }
                      if (rule.validation === constants.has_spaces) {
                        var filter = new RegExp(rule.validateRule);
                        if (dfield.currentValue.match(filter)) {
                          count = this.setErrorMessage(dfield, rule, count, isPrg)
                        }
                      }
                      if (rule.validation === constants.check_regex) {
                        if (dfield.currentValue) {
                          var filter = new RegExp(rule.validateRule);
                          if (!filter.test(dfield.currentValue)) {
                            let v = this.zipValidate(rule.validateRule, dfield.currentValue, rule.message, rule.validation)
                            if (v) {
                              count = this.setErrorMessage(dfield, rule, count, isPrg)
                            }
                          }
                        }
                      }

                      if (rule.validation === constants.check_EIN) {
                        if (dfield.currentValue) {
                          if (rule.validateRule === constants.regex_EIN) {
                            let v = this.einValidate(rule.validateRule, dfield.currentValue, rule.message, rule.validation)
                            if (v) {
                              count = this.setErrorMessage(dfield, rule, count, isPrg)
                            }
                          }
                        }
                      }

                      if (rule.validation === constants.is_numeric) {
                        if (sfield.currentValue) {
                          var filter = new RegExp(rule.validateRule);
                          if (!filter.test(sfield.currentValue)) {
                            count = this.setErrorMessage(dfield, rule, count, isPrg)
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
    if (!isPrg) this.scrollToErrorField(step, currentStepIndex);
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
    return addressSuggestionsService(addressObj)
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

      if (fieldObj && fieldObj.subFields && fieldObj.subFields.length > 0 && fieldObj.id === sfid) {
        for (let subId = 0; subId < fieldObj.subFields.length; subId++) {
          if (fieldObj.subFields[subId].name === "addressLine1") {
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if (fieldObj.subFields[subId].name === "addressLine2") {
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if (fieldObj.subFields[subId].name === "city") {
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if (fieldObj.subFields[subId].name === "state") {
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if (fieldObj.subFields[subId].name === "zipCode") {
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
          if (fieldObj.subFields[subId].name === "county") {
            addressObj[fieldObj.subFields[subId].name] = fieldObj.subFields[subId].currentValue || fieldObj.subFields[subId].initialValue
          }
        }
      } else if (!fieldObj.subFields) {
        if (fieldObj.api_key) {
          let key = fieldObj.api_key;
          let propertyArr = key && key.split(".");
          if (fieldObj.currentValue)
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
      if (response.statusCode === 200) {
        var sid = id.split(".").slice(0, 2).join(".");;
        var section = JSONSteps.steps[currentStepIndex].sections.filter(
          (x) => x.id == sid
        )[0];
        var field = section.fields.filter((x) => x.id == id)[0];
        if (field === undefined) {
          if (section.fields.length > 1) {
            var sfid = id.split(".").slice(0, 3).join(".");
            var newField = section.fields.filter((x) => x.id == sfid)[0];
            field = newField.subFields.filter(x => x.id == id)[0];
          } else {
            field = section.fields[0].subFields.filter((x) => x.id == id)[0];
          }
        }
        field.addressValidData = [];
        field.addressValidData.push(response.data);
        this.setState({ steps: steps });
      }
    }).catch(e => {
      this.setState({ error: e });
    })
  }

  onChangedDataMap = (id, currentStepIndex) => {
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    var sid = id && id.split(".").slice(0, 2).join(".");
    var section = JSONSteps.steps[currentStepIndex].sections.filter((x) => x.id == sid)[0];
    if (section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.length > 0) {
      if (section.fields.length > 1) {
        var sfid = id.split(".").slice(0, 3).join(".");
        var newField = section.fields.filter((x) => x.id == sfid)[0];
        var field = newField.subFields.filter(x => x.id == id)[0];
      } else {
        var field = section && section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.filter((x) => x.id == id)[0];
      }
    } else {
      var field = section && section.fields && section.fields.filter((x) => x.id == id)[0];
    }
    var dataTarget = field.targetValue;
    if (dataTarget) {
      //var fields = section.fields.filter((x) => x.id == sfid)[0];

      section && section.fields && section.fields.forEach(fieldObj => {
        var sfid = id.split(".").slice(0, 3).join(".");

        if (fieldObj && fieldObj.subFields && fieldObj.subFields.length > 0 && fieldObj.id === sfid) {
          for (let subId = 0; subId < fieldObj.subFields.length; subId++) {
            if (dataTarget === constants.outpt_data) {
              if (fieldObj.subFields[subId].name === "addressLine1") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["addressLine1"];
              }
              if (fieldObj.subFields[subId].name === "addressLine2") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["addressLine2"];
              }
              if (fieldObj.subFields[subId].name === "city") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["city"];
              }
              if (fieldObj.subFields[subId].name === "state") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["state"];
              }
              if (fieldObj.subFields[subId].name === "zipCode") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["zipCode"];
              }
              if (fieldObj.subFields[subId].name === "county") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].outputData["county"];
              }
            }
            if (dataTarget === constants.input_data) {
              if (fieldObj.subFields[subId].name === "addressLine1") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["addressLine1"];
              }
              if (fieldObj.subFields[subId].name === "addressLine2") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["addressLine2"];
              }
              if (fieldObj.subFields[subId].name === "city") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["city"];
              }
              if (fieldObj.subFields[subId].name === "state") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["state"];
              }
              if (fieldObj.subFields[subId].name === "zipCode") {
                fieldObj.subFields[subId].currentValue = field && field.addressValidData[0] && field.addressValidData[0].inputData["zipCode"];
              }
              if (fieldObj.subFields[subId].name === "county") {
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
        if (section.fields.length > 1) {
          var sfid = id.split(".").slice(0, 3).join(".");
          var newField = section.fields.filter((x) => x.id == sfid)[0];
          var field = newField.subFields.filter(x => x.id == id)[0];
        } else {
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

    if (currentTrackingId == null && (applicationType == "ReportAChange" || applicationType == "Renew")) {
      /* below line is to enabling submit button for report a change and renew flow */
      JSONSteps.isSubmitted = false;
      steps && steps.forEach(s => {
        if (s.name == constants.submitStepName) {
          s.sections && s.sections.forEach(sec => {
            if (sec.name == "submitAppData") {
              sec.fields.forEach(f => {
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
    if (section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.length > 0) {
      if (section.fields.length > 1) {
        var sfid = id.split(".").slice(0, 3).join(".");
        var newField = section.fields.filter((x) => x.id == sfid)[0];
        var field = newField.subFields.filter(x => x.id == id)[0];
      } else {
        var field = section && section.fields[0] && section.fields[0].subFields && section.fields[0].subFields.filter((x) => x.id == id)[0];
      }
    } else {
      var field = section.fields.filter((x) => x.id == id)[0];
    }
    field.addressValidData = [];
    this.setState({ steps: steps });
  }



  resetCurrentValue = (sections) => {
    sections.forEach(section => {
      section.fields.forEach(dField => {
        dField.currentValue = dField.initialValue;
        dField.errorMessage = ""
        dField.errorType = "";
        dField.subFields && dField.subFields.forEach(sf => {
          sf.currentValue = sf.initialValue
          sf.errorMessage = ""
          sf.errorType = "";
          if (sf.component === 'checkBoxList') {
            sf.options.forEach(opt => {
              opt.checked = false;
            })
          }
          if (sf.ShouldNotBeRendered === false) {
            sf.ShouldNotBeRendered = true;
          }
        })
      })
      // for tax no need to remove extra fields
      if (!section.isLoop) section.fields.splice(1);
    })
  }
  clearTheEmtySteps = (steps, isErrOrSave) => {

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
                  if (!isErrOrSave) depSections.filter(ss => ss.isNotCollapsed = false)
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
            } else {
              steps.forEach(depStep => {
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

    for (let m = 0; m < steps.length; m++) {
      let pageEnable = true;
      steps[m].sections.forEach(section => {
        let enable = steps[m].sections.filter(sec => sec.ShouldNotBeRendered === false &&
          sec.Dependency && sec.Dependency.filter(d => d.DependsOn === constants.memDependsOn)[0])
        if (section.Dependency) {
          let depM = section.Dependency.filter(dp => dp.DependsOn === constants.memDependsOn);
          if (depM.length > 0 && enable.length === 0) {
            pageEnable = false
          } else {
            if (enable.length > 0 && !isErrOrSave)
              if (!isErrOrSave) enable[0].isNotCollapsed = true;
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


  reportChangeAppCreation = (steps) => {
    let modifiedInReport = steps.filter(s => s.modifiedInReportChange === true);
    let modifiedRprt = false;
    let appType = Storage.getItem('retrievalType');
    let trackingId = Storage.getItem('trackingId')
    if (modifiedInReport && modifiedInReport.length > 0
      && appType === constants.appType_report && !trackingId) {
      modifiedRprt = true;
    }
    return modifiedRprt;
  }

  goToStep = (stepIndex, isRetrive, isModule, sectionId, isSave, isAppSubmit) => (something) => {
console.log("stepIndex",stepIndex)
    var isGoBack = false;

    var currIndex = this.state.currentStepIndex;

    if (currIndex > stepIndex) {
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
        section.fields.forEach(field => {
          if (field.component === "select" && !field.currentValue) {
            field.currentValue = field.initialValue;
          }
          field.subFields && field.subFields.forEach(subField => {
            if (subField.component === "select" && !subField.currentValue) {
              subField.currentValue = subField.initialValue;
            }
          });
          //Below code is to clear eSignature & Location field in application submit
          if (currIndex !== (stepIndex - 1)) {
            if (field.type === 'input' || field.api_key === 'clearFields') {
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

    if (!isGoBack && !isRetrive && step && step.ShouldBeRendered) {
      count = this.getValidation(step, count, steps, obj, (stepIndex - 1))
    }
    if (count === 0 && scount === 0) {
      window.scrollTo(0, 0);
    }
    let appType = Storage.getItem('retrievalType');
    let trackingId = Storage.getItem('trackingId')

    let saveComplt = false;
    let s, isErrOrSave = false;
    if (isRetrive) s = stepIndex
    else if (isGoBack) s = stepIndex + 1
    else s = stepIndex - 1

    let stepName = steps[s] && steps[s].name;


    //making the step index -1 for next click - will be using that step index on save call as which step is saved

    /* @Mounika 
    in retrive case without clicking saveAsDraft or next if directly refresh taking correct index*/

    if (count !== 0 || scount !== 0) isErrOrSave = true
    obj = this.formingServerJSON(steps, obj, s, isErrOrSave, isRetrive, isSave, !isGoBack, isAppSubmit);

       
    if (count != 0 || scount != 0) {
      return true;
    }
    let skipPage = steps[stepIndex] && steps[stepIndex].ShouldBeRendered;
    let originalStepIndex = stepIndex;
    if (!skipPage && !isRetrive) {

      if (isGoBack) {
        for (s = stepIndex - 1; s < steps.length; s--) {
          if (steps[s].ShouldBeRendered) {
            stepIndex = s;
            break;
          }
        }

      } else {
        for (s = stepIndex + 1; s < steps.length; s++) {
          if (steps[s].ShouldBeRendered) {
            stepIndex = s;
            break;
          }
        }

      }
    }

    //@Mounika added below logic for displaying member name on step level
    let depCountSteps;
    depCountSteps = steps.filter(s => s.name.toLowerCase() !== constants.hh_step_name.toLowerCase() && s.Dependency && s.Dependency.filter(d => d.DependencyType === constants.dep_type_count)[0])

    depCountSteps.forEach(st => {
      st.sections.forEach(section => {
        if (section.DisplayHHMemberName) {
          section.consumerDisplayName = st.personFullName;
        }
      })
    });


    if (count === 0 && scount === 0) {
      this.setState({ isSaved: saveComplt }, () => {
        this.setState({ currentStepIndex: stepIndex });
      });

      if (sectionId) {
        for (let i = 0; i < steps.length; i++) {
          if (steps[i].module && steps[i].module.value && i <= stepIndex) {
            module = steps[i].module.value
            this.state.propData.history.push("/user/" + module)
            // This will update the latest module into the state object for the first-time
            this.setState({ currentModule: module });
          }
        }
      }

    }

    /*@Mounika browser url change code */

    this.setState({ steps: steps });
    Storage.setItem('appealStepIndex', stepIndex);
    Storage.setItem('appealSteps', JSON.stringify(steps));
    this.setState({ currentStepIndex: stepIndex });

  };


  showPopup = () => {
    return true;
    //this.setState({ showAppUpdateStatus });
  };




  onblur = (val, id, currentStepIndex, ftype, validations, event) => {

    var steps = getSteps();
    var error = null;
    var errorType = null;


    if (typeof id !== "undefined" && ftype == "input") {
      if (validations != null)
        validations.forEach((validateRule) => {
          /* if (validateRule.validation === 'IsAddressValid') {
             this.addressValidation(event, id, currentStepIndex);
           }*/
          if (validateRule.toggleValidation && validateRule.toggleValidation === "disable") {
            errorType = '';
            error = '';
            return;
          }
          if (validateRule.validation === 'minLength' && validateRule.minLength) {
            if (event.currentTarget.value.length < parseInt(validateRule.minLength) && event.currentTarget.value.length > 0) {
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
            } else if (event.currentTarget.type === "checkbox") {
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
                if (v) {
                  error = v.message;
                  errorType = v.type;
                }
              }
            }
          }
          if (validateRule.validation === constants.check_EIN) {
            if (event.currentTarget.value) {
              if (validateRule.validateRule === constants.regex_EIN) {
                let v = this.einValidate(validateRule.validateRule, event.currentTarget.value, validateRule.message, validateRule.validation)
                if (v) {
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
              if (event.currentTarget.value && event.currentTarget.value.toLowerCase().includes(value.toLowerCase())) {
                error = validateRule.message;
                errorType = validateRule.validation;
              }
            })
          }
        });
    }


    if (typeof id !== "undefined" && ftype == "radio") {
      if (validations !== null && typeof validations !== 'undefined')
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


      if (validations !== null && typeof validations !== 'undefined')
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


      if (validations !== null && typeof validations !== 'undefined')
        validations.forEach((validateRule) => {
          if (validateRule.validation === 'IsMandatory') {
            if (event.target.value === "" || typeof event.target.value === 'undefined') {
              error = validateRule.message;
              errorType = validateRule.validation;
            }
          }
        })
    }



    var field = getField(id, currentStepIndex);


    var obj = field.validations && field.validations.filter(v => v.validation === errorType)[0]

    field.errorMessage = "";

    if (typeof obj !== 'undefined' && error != null)
      field.errorMessage = obj.message; //current errorMessagehave to the empty on value change

    field.errorType = errorType;


    this.setState({
      steps: steps,
    });

  }


  update = (val, id, currentStepIndex, ftype, validations, event, confirmBeforeClear, unSelectMember, modalClose) => {

    if (!event)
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
        var obj = field.validations && field.validations.filter(v => v.validation === errorType)[0]

        if (typeof obj !== 'undefined')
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
          if (validations) {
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
            if (field.api_key) {
              splitSubmitApi = field.api_key.split('.');
            }
            let submitApiKey = splitSubmitApi.length > 0 ? splitSubmitApi[0] : undefined;
            if (val.toLowerCase() === constants.no.toLowerCase() &&
              (hasNoApiKey || submitApiKey === constants.submitAppData ||
                field.name == constants.snapCheck || field.name == constants.authRepCheck)) {
              val = null;
            }
          }
          this.onValueChangeHandleVisibilityandState(val, id, currentStepIndex, "", "", "", sid);
          field.currentValue = val; // currentValue -- Needs review Actually you are not using current Value


          var obj = field.validations && field.validations.filter(v => v.validation === errorType)[0]


          if (typeof obj !== 'undefined' && error != null) {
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
        var { error, errorType } = validateRadio(val, validations);
        var field = setField(id, val, currentStepIndex);
        var obj = field.validations && field.validations.filter(v => v.validation === errorType)[0];

        if (typeof obj !== 'undefined')
          field.errorMessage = obj.message; //current errorMessagehave to the empty on value change
        else
          field.errorMessage = "";

        field.errorType = errorType;
        field.currentValue = val;
        this.onValueChangeHandleVisibilityandState(val, id, currentStepIndex, confirmBeforeClear, unSelectMember, field, sid);
        this.setState({ steps: steps });

      }

      else if (ftype == "select" || ftype == "checkBoxList") {
        let value;
        if(ftype == "checkBoxList"){
          value = val;
        }else{
          value = event.target.value;
        }

        var { error, errorType } = validateSelect(value, validations);

        var field = setField(id, value, currentStepIndex);

        var obj = field.validations && field.validations.filter(v => v.validation === errorType)[0];

        if (typeof obj !== 'undefined')
          field.errorMessage = obj.message; //current errorMessagehave to the empty on value change
        else
          field.errorMessage = "";

        field.errorType = errorType;

        this.setState({
          steps: steps,
        });
        var sid = id.split(".").slice(0, 2).join(".");
        this.onValueChangeHandleVisibilityandState(val, id, currentStepIndex, "", "", "", sid);
      }
    }
    this.onDataChange(currentStepIndex,steps,id,"");
  };

  onValueChangeHandleVisibilityandState = (val, id, currentStepIndex, confirmBeforeClear, unSelectMember, field, sid) => {
    var steps = getSteps();

    // also check for the type
    // you cannot check for undefnied
    // all fields will have the id



    steps.forEach(s => {
      let sDepObj;
      if (s.Dependency && s.Dependency.length > 0) {
        sDepObj = s.Dependency.filter(d => d.DependencyID == id)[0];
      }
      if (sDepObj && sDepObj.DependencyID == id) {
        s.ShouldBeRendered = false;
      }
    });

    //setField(id , val , currentStepIndex);
    // Field dependecy Code
    steps.forEach(step => {
      step.sections.forEach((f) => {
        f.fields.forEach((d) => {
          let dDepObj = d.Dependency && d.Dependency.filter(d => d.DependencyID == id)[0];
          d.Dependency && d.Dependency.forEach((df) => {
            if (dDepObj) {
              if (df.DependencyType && df.DependencyType === "Validation") {
                d.validations && d.validations.forEach((v) => {
                  if (v.validation === "IsMandatory") {
                    v.toggleValidation ? val === df.DependencyValue ? v.toggleValidation = "enable" : v.toggleValidation = "disable" : null;
                  }
                })
              }
              if (df.DependencyType === "Visibility") {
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
    steps.forEach(step => {
      var sectionsArray = step.sections.filter(
        s => s.Dependency && s.Dependency.filter(d => d.DependencyID == id)[0]
      );
      var sectionsAddress = step.sections.filter(
        s => s.Dependency && s.Dependency.filter(d => d.DependencyStateID && d.DependencyStateID == sid)[0]
      );
      sectionsArray && sectionsArray.forEach((section) => {
        let secDepObj;
        if (section.Dependency && section.Dependency.length > 0) {
          secDepObj = section.Dependency.filter(s => s.DependencyID == id)[0];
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
              steps.forEach(step => {
                step.sections.forEach((d) => {
                  if (d.Dependency && d.Dependency.length > 0) {
                    d.Dependency.forEach(dDepObj => {
                      if (dDepObj.DependencyID == id) newFields = d.fields;
                      if (typeof newFields != 'undefined') {
                        newFields.forEach((k) => {
                          if (k.id == dDepObj.DependencyID) {
                            if (dDepObj.DependencyType == 'Visibility')
                              d.ShouldNotBeRendered = true;
                          }
                        })
                      }
                    })
                  }
                })
              })
              if (!confirmBeforeClear && !unSelectMember) {
                for (var i = 0; i < section.fields.length; i++) {
                  // field.memDepModal = false;
                  section.fields[i].currentValue = section.fields[i].initialValue;
                  section.fields[i].errorMessage = ""
                  section.fields[i].errorType = "";
                  section.isNotCollapsed = true;
                  if (section.fields[i].subFields && section.fields[i].subFields.length > 0) {
                    section.fields[i].subFields.forEach(sf => {
                      sf.currentValue = sf.initialValue;
                      sf.errorMessage = ""
                      sf.errorType = "";
                      let depFields = section.fields[i].subFields.filter(
                        s => s.Dependency && s.Dependency.filter(d => d.DependencyID == sf.id && d.DependencyType == 'Visibility')[0]
                      );
                      depFields.forEach((dsf) => {
                        dsf.ShouldNotBeRendered = true;
                      })
                      if (sf.isRestrictMembers) {
                        sf.options = JSON.parse(JSON.stringify(this.state.pregOptions))
                      }
                    })
                    // for tax no need to remove extra fields
                    if (!section.isLoop) section.fields.splice(1);
                  }

                }
                this.clearTheEmtySteps(steps)
                if (section.fields.length > 0) {
                  section.isNotCollapsed = true;
                }
                section.ShouldNotBeRendered = true;
              } else {
                let modalStatus = false;
                let breakCheck = false;
                for (var i = 0; i < section.fields.length; i++) {
                  if (section.fields[i].currentValue && section.fields[i].currentValue.length > 0) {
                    val = "Yes"
                    setField(id, val, currentStepIndex);
                    field.memDepModal = true;
                    modalStatus = true
                  } else if (section.fields && section.fields[i].subFields && !section.ShouldNotBeRendered) {
                    for (let j = 0; j < section.fields[i].subFields.length; j++) {
                      let sField = section.fields[i].subFields[j];
                      if (sField.currentValue && !field.memDepModal) {
                        if (Array.isArray(sField.currentValue) && sField.currentValue.length === 0) {
                          field.memDepModal = false;
                          modalStatus = false
                          sField.errorMessage = "";
                        } else {
                          val = "Yes"
                          setField(id, val, currentStepIndex);
                          field.memDepModal = true;
                          modalStatus = true
                          breakCheck = true
                          break;
                        }

                      } else {
                        field.memDepModal = false;
                        modalStatus = false
                        sField.errorMessage = "";
                      }

                    }
                    if (breakCheck) break;
                  }
                  else {
                    this.clearTheEmtySteps(steps)
                    section.ShouldNotBeRendered = true;
                    section && section.fields && section.fields.forEach(fd => {
                      fd.errorType = "";
                      fd.errorMessage = "";
                      fd.subFields && fd.subFields.forEach(sf => {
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
                if (!modalStatus) {
                  if (!section.isLoop) section.fields.splice(1);
                  if (section.fields.length > 0) {
                    section.isNotCollapsed = true;
                  }
                  section.ShouldNotBeRendered = true;
                }
              }

              // @Mahadesh
              // Get all the sections which are dependent on the dependent fielf of the current field

              var clonedsteps = JSON.parse(JSON.stringify(steps));
              clonedsteps.forEach((clonedstep) => {
                clonedstep.sections.forEach((sec) => {
                  let secDepObj = sec.Dependency && sec.Dependency.filter(d => d.DependencyID === id)[0];
                  if (secDepObj) {
                    sec.fields.forEach((field) => {
                      steps.forEach((step, iIndex) => {
                        let stepDp = step.Dependency && step.Dependency.filter(d => d.DependencyID === field.id)[0];
                        if (stepDp) {
                          steps.splice(iIndex, 1);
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
        steps.forEach((step, iIndex) => {
          let sDepObj;
          if (step.Dependency && step.Dependency.length > 0) {
            sDepObj = step.Dependency.filter(s => s.DependencyType !== constants.empty_space)[0];
          }
          if (sDepObj && sDepObj.DependencyID && sDepObj.DependencyValue !== constants.empty_space) {
            steps.forEach((sStep) => {
              sStep.sections.forEach(sSection => {
                sSection.fields.forEach(sField => {
                  if (sField.currentValue) {
                    if (sField.id == sDepObj.DependencyID && sField.currentValue.toLowerCase() !== sDepObj.DependencyValue.toLowerCase()) {
                      steps.splice(iIndex, 1);
                    }
                  }
                })
              })
            })
          }
        })
      });

      if (sectionsAddress && sectionsAddress.length > 0) {
        let addrObj = sectionsAddress.filter(secAddr => secAddr.Dependency && secAddr.Dependency.filter(s => s.DependencyType === "State")[0])

        let addrSection = []
        let sameRnot = "";
        if (addrObj && addrObj.length > 0) {
          addrSection = steps[currentStepIndex].sections.filter(s => s.id === sid)
          if (addrSection && addrSection.length > 0) {
            let addVal = sectionsAddress[0].Dependency[0].DependencyID
            sameRnot = steps[currentStepIndex].sections.filter(s => s.fields && s.fields.filter(f => f.id === addVal)[0])
            if (sameRnot && sameRnot.length > 0) {
              if (sameRnot[0].fields && sameRnot[0].fields.length > 0 && sameRnot[0].fields &&
                sameRnot[0].fields[0].currentValue && sameRnot[0].fields[0].currentValue.toLowerCase() === addrObj[0].Dependency[0].DependencyValue.toLowerCase()) {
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



  onSelectedValue = (val, id, currentStepIndex, ftype, sfid, confirmBeforeClear, unSelectMember, modalClose, isDep, isAuto) => {
    var steps = null;
    var sections = null;

    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    else {
      steps = this.props.steps
    }
    if (!isAuto) this.onDataChange(currentStepIndex, steps, id, sfid, isDep)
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
      if (field) { field.errorMessage = constants.empty_space; }
      if (subfield) { subfield.errorMessage = constants.empty_space; }

      if (val && val.currentTarget && val.currentTarget.type == "select-one") {
        if (field) { field.currentValue = val.currentTarget.value; }
        if (subfield) { subfield.currentValue = val.currentTarget.value; }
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
          if (modalClose) {
            field.memDepModal = false
            //Below setTimeout is added for react-select component
            createSetTimeoutPolyFill(() => {
              document.activeElement.blur();
            }, 0)
          }
          else {
            if (field.currentValue && field.currentValue.length > newArray.length && confirmBeforeClear) {
              if (confirmBeforeClear && unSelectMember) {
                field.memDepModal = true
              } else {
                if (field) {
                  field.currentValue = newArray;
                  field.message = constants.empty_space;
                }
              }
            } else {
              if (field.currentValue && field.currentValue.length < newArray.length) {
                field.memDepModal = false
              } else {
                field.memDepModal = false;
                //Below setTimeout is added for react-select component
                createSetTimeoutPolyFill(() => {
                  document.activeElement.blur();
                }, 0)
              }
              if (field) {
                field.currentValue = newArray;
                field.message = constants.empty_space;
              }
              if (subfield) {
                subfield.currentValue = newArray;
                subfield.message = constants.empty_space;
              }
            }
          }

        }
        else {
          if (field) {
            field.currentValue = val;
          }
          if (subfield) {
            subfield.currentValue = val;
          }
        }

      }

      if (subfield && subfield.isRestrictMembers && section.fields.length > 1) dropDownChangeGQ(section.fields, field)

      this.setState({
        steps: steps,
      });
      this.clearTheEmtySteps(steps)

    }
  };


  render() {
    if (this.state.error) throw this.state.error;
    const {
      goToStep,
      update,
      change,
      onblur,
      showPopup,
      onSelectedValue,
      addressValidation,
      onChangeSelectedMelissaData,
      onCustomModalClose,
      onChangedDataMap,
      formingServerJSON,
      getValidation,
      updateSubFields,
      setURLprops,
      formingMembers,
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
          update,
          onblur,
          change,
          showPopup,
          onAddMember,
          removebuttonCC,
          onSelectedValue,
          customControlOnChange,
          addressValidation,
          onChangeSelectedMelissaData,
          onCustomModalClose,
          onChangedDataMap,
          formingServerJSON,
          getValidation,
          moduleData,
          setURLprops,
          currentModule,
          formingMembers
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


