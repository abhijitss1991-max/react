import React, { Component } from "react";
import WizardContextProvider, { WizardContext, WizardProviderInstance } from "./contextProvider";
import { NavBar } from "../../components";
import PageTemplate from "./pageTemplate";
import Storage from '../../utils/storage';
import { appSummaryAPIService } from '../../actions/appSummary/appSummaryService';
import JSONSteps from './jsonSteps';
import { changeStepIDs, copyField, changingExistingStepDependencyId } from "./customControl";
import * as constants from "./commonConstant";
import CONFIG from "../../config/index";
import moment from 'moment';
import axios from "axios";
import https from "https";
import Loader from '../../components/loader/loader';
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'


class NewWizard extends Component {
  constructor(props) {
    super(props);
    this.trackingId = Storage.getItem('trackingId')
    this.authToken = Storage.getItem('token')
    this.consumerAccountId = Storage.getItem('consumerAccountId')
    this.isSnapRemoved = false;
    Storage.setItem('newWizard', true);
    this.state = {
      isDataLoaded: false, isRegisteredVoter: false, error: null,
      reportChangeModuleName: props.location.pathname,
      reportChangeId: props.location.state && props.location.state.reportLink,
      isReportChangeLink: (props.location.state && props.location.state.reportLink) ? true : false,
      error: null
    };
    window.scrollTo(0, 0);
    if (!(!Storage.getItem('retrievalType') && !this.trackingId)) {
      this.appSummaryAPIService();
    } else {
      this.state.isDataLoaded = true;
      WizardProviderInstance.progressBarChanges(0, JSONSteps.steps, [], false, true);
      let newApp = Storage.getItem('retrievalType')
      if (!WizardProviderInstance.state.currentModule && !newApp) WizardProviderInstance.setState({ currentModule: constants.meAndMyHHMod });

    }
    this.getVotersRegistrationStatus();
  }
  //the below method call can be used if we use json property to findout the id for a section
  /* getTargetSection = (steps) => {
    steps.forEach(step=> {
      step.sections && step.sections.forEach(s => {
        let target = s.summaryLink;
        let toRender = true;
        toRender = s.ShouldNotBeRendered == undefined ? toRender : !s.ShouldNotBeRendered;
        if(toRender && target == this.state.reportChangeId)
        {
          return s.id
        }
      })
    });
  } */

  appSummaryAPIService = (isFromSidePanel, modIndex) => {
    this.trackingId = Storage.getItem('trackingId')
    this.authToken = Storage.getItem('token')
    this.consumerAccountId = Storage.getItem('consumerAccountId')
    var self = this;
    let retrievalType = Storage.getItem('retrievalType') ? Storage.getItem('retrievalType') : "In Process"; // will update once report change and renew gets completes

    if (retrievalType === "Application") {
      retrievalType = "In Process";
    }
    let userId = Storage.getItem('userId')
    // added below condition for refresh sceario after new token get update only service call will trigger
    const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
    var interval = setIntervalPolyFill(() => {
      if (Storage.getItem('isFirstTime') === "false") {
        appSummaryAPIService(this.authToken, this.consumerAccountId, this.trackingId, userId, retrievalType)
          .then(resData => {
            self.setState({ isDataLoaded: false });
            let apllicationStateID = 0;
            let modules = [];
            if (resData && resData.success) {
              let JSONObj = resData && resData.data;
              let appData = resData && resData.applicationData;
              apllicationStateID = JSON.parse(
                resData && resData.data.applicationState
              );
              modules = resData.data.modules
              let newsteps = JSONObj && this.formingStepsFromJSON(JSONObj, self, apllicationStateID, appData);
              if (newsteps) {
                JSONSteps.steps = newsteps;
                if (self.isSnapRemoved && apllicationStateID) {
                  apllicationStateID.pageId = apllicationStateID.pageId - 1;
                  if (apllicationStateID.pageId < 0) apllicationStateID.pageId = 0;
                }
              }
              self.setState({ steps: JSONSteps.steps });
            }

            if (apllicationStateID && apllicationStateID.pageId >= 0) {
              let stepIndex = apllicationStateID.pageId
              if (apllicationStateID.pageId > JSONSteps.steps.length) {
                stepIndex = JSONSteps.steps.length - 1;
              }
              if (WizardProviderInstance.state.modIndex || WizardProviderInstance.state.modIndex === 0) {
                stepIndex = WizardProviderInstance.state.modIndex;
              }
              if (isFromSidePanel) {
                modules = [];;
              }
              this.progressBarChanges(apllicationStateID.pageId, JSONSteps.steps, modules, false, true);
              let module;
              for (let i = 0; i < JSONSteps.steps.length; i++) {
                if (JSONSteps.steps[i].module && JSONSteps.steps[i].module.value && i <= stepIndex) {
                  module = JSONSteps.steps[i].module.value
                  this.props.history.push("/user/" + module)
                  // This will update the latest module into the state object for the first-time
                  WizardProviderInstance.setState({ currentModule: module });
                }
              }
              if (stepIndex < 0) {
                stepIndex = 0;
              }
              if (this.state.reportChangeModuleName && this.state.reportChangeId) {
                let targetType;
                let targetSection;
                let steps = JSONSteps.steps;
                let checkTargetType = this.state.reportChangeId.split(".");
                checkTargetType.length === 1 ? targetType = "string" : targetType = "id";
                if (targetType == "id") {
                  targetSection = this.state.reportChangeId
                }
                else if (targetType == "string") {
                }
                let modIndexArr = this.state.reportChangeModuleName.split("/");
                let modIndex = modIndexArr && modIndexArr.length - 1;
                for (let i = 0; i < steps.length; i++) {
                  if (JSONSteps.steps[i].module && JSONSteps.steps[i].module.value == modIndexArr[modIndex]) {
                    stepIndex = i;
                  }
                }

                self.goToStep(stepIndex, true, null, targetSection, true)();
              } else {
                if (this.trackingId || Storage.getItem("renewInProcess") === "true") {
                  //added below condition for refresh at submit place - in dashboard selected snap and grouping selected healthcare/tanf not snap - it landed on what next
                  let steps = JSONSteps.steps;
                  let submitIndex = steps.findIndex(s => s.module && s.module.value === constants.submitApp)
                  if (stepIndex > submitIndex) {
                    stepIndex = submitIndex;
                  }
                  self.goToStep(stepIndex, true, "", "", true)();
                } else {
                  self.goToStep(0, true, "", "", true)();
                }
              }

              self.setState({ isDataLoaded: true });
            }
            if (!this.trackingId) {
              self.setState({ isDataLoaded: true });
              if (this.currentStepIndex < 0) {
                this.currentStepIndex = 0;
              }
              let steps = null;
              if (JSONSteps.steps && JSONSteps.steps.length > 0) {
                steps = JSONSteps.steps
              } else {
                steps = this.steps
              }
              if (isFromSidePanel) {
                self.goToStep(modIndex, true)();
              } else {
                if (retrievalType.toLowerCase() === constants.appType_report.toLowerCase() && apllicationStateID === null) {
                  let summaryIndex = steps.findIndex(sm => sm.module && sm.module.value === constants.summaryMod)
                  if (summaryIndex > 0) self.goToStep(summaryIndex, true, "", "", true)();
                } else {
                  this.progressBarChanges(this.currentStepIndex, steps, [], false, true)
                }
              }

              // Below line to add module name for App-Insight
              let newApp = Storage.getItem('retrievalType')
              if (!WizardProviderInstance.state.currentModule && !newApp) WizardProviderInstance.setState({ currentModule: constants.meAndMyHHMod });
            }
          })
          .catch(e => {
            self.setState({ error: e });
          })
        clearIntervalPolyFill(interval);
      }
    }, 1000);

  }

  getVotersRegistrationStatus = () => {
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }
    const agent = new https.Agent({
      rejectUnauthorized: false
    });
    const headers = {
      // token: CONFIG.fakeToken
    };
    var self = this;
    const endPoint = `${CONFIG.api.baseUrl}nodebackend/user/voterRegistration`;

    const params = {
      userId: Storage.getItem('userId'),
      authToken: this.authToken,
      consumerAccountId: this.consumerAccountId
    };
    axios
      .post(endPoint, params, { httpsAgent: agent, headers })
      .then(result => {
        if (
          result &&
          result.data &&
          result.data.statusCode == 200 &&
          result.data.data
        ) {
          if (result.data.data.eligibleIndicator == "No") {
            WizardProviderInstance.setState({ isRegisteredVoter: true })
            steps.forEach(step => {
              if (step.Dependency && step.Dependency.length > 0) {
                step.Dependency.forEach((depObj, i) => {
                  if (step.Dependency[i].DependencyID) {
                    steps.forEach(stepName => {
                      stepName.sections.forEach(section => {
                        section.fields.forEach(field => {
                          if (step.Dependency[i].DependencyID == field.id) {
                            if (
                              step.Dependency[i].DependencyValue &&
                              step.Dependency[i].DependencyValue.toLowerCase() ==
                              result.data.data.eligibleIndicator.toLowerCase()
                            ) {
                              step.ShouldBeRendered = false;
                            }
                          }
                        });
                      });
                    });
                  }
                });
              }
            });
          }
        }
      })
      .catch(e => {
        self.setState({ error: e });
      })
  }

  updateSubFields = (elementCopy, subObj) => {
    elementCopy.subFields && elementCopy.subFields.forEach(subfd => {
      if (subfd.api_key) {
        let key = subfd.api_key;
        if (key && key.match(/\./g).length === 2) {
          let arr = subfd.api_key.split(".");
          let addObj = subObj[arr[1]]
          subfd.currentValue = addObj && addObj[arr[2]]
        } else {
          let subfKey = key && key.split(".");
          subfd.currentValue = typeof subObj[[subfKey[1]]] === "number" ? subObj[[subfKey[1]]].toString() : subObj[[subfKey[1]]]
          //Below variable is to change 0 to string value
          let stringCurrVal = parseFloat(subfd.currentValue).toString();
          if (subfd.dollarSymbolRequired && subfd.currentValue) {
            subfd.currentValue = parseFloat(subfd.currentValue).toFixed(2);
          } else if (subfd.dollarSymbolRequired && stringCurrVal === '0') {
            subfd.currentValue = subfd.currentValue.toFixed(2);
          }
          //for number of babies expected case default from service coming zero
          if (subfd.component === "select" && subfd.currentValue === "0") {
            subfd.currentValue = "";
          }
        }
      }
    })

    return elementCopy.subFields;
  }
  /* @author Mounika
    for custom components  mab be multiple components
    may load forming the array based no.of array objects*/
  formCustomFields = (obj, field, propertyArr, section, fieldIndex) => {
    let arr = obj[propertyArr[1]];
    if (arr) {
      let subObj1 = arr[0];
      field.currentValue = arr[0];
      field.subFields = this.updateSubFields(field, subObj1)
      for (let i = 1; i < arr.length; i++) {
        let subObj2 = arr[i];
        let elementCopy = copyField(JSON.parse(JSON.stringify(section.fields[section.fields.length - 1])), section);
        elementCopy.subFields = this.updateSubFields(elementCopy, subObj2)
        elementCopy.currentValue = arr[i];
        section.fields.push(elementCopy);
      }
    }
  }

  updateMemDepData = (copyStep, memArry, i) => {
    copyStep.personNameIndex = memArry[i].personNameIndex && memArry[i].personNameIndex > 0 ? memArry[i].personNameIndex : i + 1;
    copyStep.sections.forEach((section) => {
      if (section.fields.length > 0) {
        section.fields.forEach((field, fieldIndex) => {
          if (field.api_key) {
            let key = field.api_key;
            let propertyArr = key && key.split(".");
            let member = memArry[i];
            if (field.isCustom) {
              this.formCustomFields(member, field, propertyArr, section, fieldIndex);
            }
            else if (member) {
              if (member[propertyArr[1]]) {
                //for select number dropdown default value is coming from service as zero
                if (field.component === "select" && field.currentValue === "0") {
                  field.currentValue = "";
                }
                field.currentValue = typeof member[propertyArr[1]] === "number" ? member[propertyArr[1]].toString() : member[propertyArr[1]]
              }
              if (field.subFields && field.subFields.length > 0) {
                field.subFields = this.updateSubFields(field, member)
              }
            }
          }
        })
      }
    })
    return copyStep
  }
  getStepKey = (step) => {
    for (let s = 0; s < step.sections.length; s++) {
      for (let f = 0; f < step.sections[s].fields.length; f++) {
        if (step.sections[s].fields[f].api_key) {
          let key = step.sections[s].fields[f].api_key;
          let propertyArr = key && key.split(".");
          return propertyArr[0];
        }
      }
    }

  }
  /* @author Mounika
       updating steps from JSON object*/
  formingStepsFromJSON = (JSONObj, self, apllicationStateID, appData) => {
    let dependentSteps = [];
    var steps = JSONSteps.original();
    let memberArray = JSONObj["householdMemberInfo"] ? JSONObj["householdMemberInfo"] : [];

    steps.forEach((step, stepIndex) => {
      let memberSteps = [];
      let depTypeObj = constants.empty_space
      if (step.Dependency && step.Dependency.length > 0) {
        depTypeObj = step.Dependency.filter(d => d.DependencyType == constants.dep_type_count)[0];
      }
      if (depTypeObj && depTypeObj.DependencyType == constants.dep_type_count) {
        let val = this.getStepKey(step);
        if (JSONObj[val] === null && step.name.toLowerCase() !== constants.hh_step_name.toLowerCase()) {
          JSONObj[val] = [{ personNameIndex: 1 }]
        }
        let memArry = JSONObj[val];
        if (memArry && memArry.length > 0) {
          let nStep = this.updateMemDepData(step, memArry, 0)
          nStep.personNameIndex = memArry[0].personNameIndex
          if (step.name.toLowerCase() !== constants.hh_step_name.toLowerCase()) {
            nStep.personNameIndex = memArry[0].personNameIndex > 0 ? memArry[0].personNameIndex : 1;
            step = nStep;
          } else {
            let modifiedStep = changingExistingStepDependencyId(nStep, steps, 0)
            modifiedStep.ShouldBeRendered = true;
            step = modifiedStep;
          }
          if (memArry.length > 1) {
            memberArray.forEach((m, i) => {
              if (memArry[i]) { }
              else {
                memArry[i] = { personNameIndex: m.personNameIndex }
              }
            })
            for (let i = 1; i < memArry.length; i++) {
              let dStep = JSONSteps.original().filter(s => s.Dependency && s.Dependency.filter(d => d.DependencyType == constants.dep_type_count
                && s.name.toLowerCase() === step.name.toLowerCase())[0])[0];
              dStep.ShouldBeRendered = true
              let stepToModify = this.updateMemDepData(dStep, memArry, i)
              memberSteps.push(stepToModify);
            }

          } else {
            let members = memberArray;
            if (memArry && members.length !== memArry.length - 1 && step.name.toLowerCase() !== constants.hh_step_name.toLowerCase()) {
              for (let i = 0; i < members.length; i++) {
                let dStep = JSONSteps.original().filter(s => s.Dependency && s.Dependency.filter(d => d.DependencyType == constants.dep_type_count
                  && s.name.toLowerCase() === step.name.toLowerCase())[0])[0];
                dStep.ShouldBeRendered = true
                dStep.personNameIndex = members[i].personNameIndex
                memberSteps.push(dStep);
              }
            }
          }
        }
        let page = {
          index: step.name,
          memSteps: memberSteps
        }
        dependentSteps.push(page)

      } else {
        step.sections.forEach((section) => {

          if (section.fields.length > 0) {
            section.fields.forEach((field, fieldIndex) => {
              if (field.api_key) {
                let key = field.api_key;
                let propertyArr = key && key.split(".");
                let JsonObj = JSONObj[propertyArr[0]];
                if (propertyArr[1]) {

                  if (field.isCustom && JsonObj) {
                    this.formCustomFields(JsonObj, field, propertyArr, section, fieldIndex);
                  }
                  else {
                    if (JsonObj) {
                      if (field.subFields && field.subFields.length > 0) {
                        field.subFields.forEach(sf => {
                          if (sf.api_key) {
                            let key = sf.api_key;
                            let propertyArr = key && key.split(".");
                            sf.currentValue = JsonObj[propertyArr[1]];
                            //Below variable is to change 0 to string value
                            let stringCurrVal = parseFloat(sf.currentValue).toString();
                            if (sf.dollarSymbolRequired && sf.currentValue) {
                              sf.currentValue = parseFloat(sf.currentValue).toFixed(2);
                            } else if (sf.dollarSymbolRequired && stringCurrVal === '0') {
                              sf.currentValue = sf.currentValue.toFixed(2);
                            }
                          }
                        })
                        field.currentValue = JsonObj;
                      } else {
                        field.currentValue = typeof JsonObj[propertyArr[1]] === "number" ? JsonObj[propertyArr[1]].toString() : JsonObj[propertyArr[1]]
                        //for select number dropdown default value is coming from service as zero
                        if (field.component === "select" && field.currentValue === "0") {
                          field.currentValue = "";
                        }
                      }
                    }
                  }
                }
                else {
                  field.currentValue = JSONObj[propertyArr[0]];
                }
              }
              else {
                field.currentValue = JSONObj && JSONObj[field.name];
              }

            })
          }
          if (section.api_key && steps[stepIndex].name === "Authorization") {
            let key = section.api_key;
            let propertyArr = key && key.split(".");
            let authData = JSONObj[propertyArr[0]];
            let date = authData && authData[propertyArr[1]];
            date = date ? date : new Date();
            section.currentValue = date;
          }
        })
      }
    })




    let headOfhouseholdInfo = JSONObj["headOfhouseholdInfo"];
    let hhMembersInfo = memberArray;
    let headOfHouseHold = {}
    if (headOfhouseholdInfo) {
      headOfHouseHold = {
        value: headOfhouseholdInfo.firstName + ' ' + headOfhouseholdInfo.lastName + ' ' + (headOfhouseholdInfo.suffix ? headOfhouseholdInfo.suffix : ''),
        personNameIndex: headOfhouseholdInfo.personNameIndex
      };
    }

    let members = []
    members.push(headOfHouseHold);
    if (hhMembersInfo && hhMembersInfo.length > 0) {
      for (let i = 0; i < hhMembersInfo.length; i++) {
        let hhMember = {
          value: hhMembersInfo[i].firstName + ' ' + hhMembersInfo[i].lastName + ' ' + (hhMembersInfo[i].suffix ? hhMembersInfo[i].suffix : ''),
          personNameIndex: hhMembersInfo[i].personNameIndex
        }
        members.push(hhMember);
      }
    }

    this.setState({ members: members });
    let ccMember = [];
    if (hhMembersInfo && hhMembersInfo.length > 0) {
      for (let i = 0; i < hhMembersInfo.length; i++) {
        let hhMember = {
          firstName: hhMembersInfo[i].firstName,
          lastName: hhMembersInfo[i].lastName,
          middleName: hhMembersInfo[i].middleName,
          suffix: hhMembersInfo[i].suffix,
          personNameIndex: hhMembersInfo[i].personNameIndex
        }
        ccMember.push(hhMember);
      }
    }
    steps.forEach(step => {
      step.sections && step.sections.forEach(section => {
        if (section.fields.length > 0) {
          section.fields.forEach((field, fIndex) => {
            if (field.api_key && field.api_key == constants.customComponents && hhMembersInfo.length > 0) {
              field.currentValue = ccMember[0];
              field.subFields = this.updateSubFields(field, ccMember[0])
              section.ShouldNotBeRendered = false;
              /*  let memDepSteps = steps.filter(step=>step.Dependency && step.Dependency.filter(
                 d=>d.DependencyType===constants.dep_type_count)[0])
                 memDepSteps.forEach(dep=>{
                   dep.Dependency.forEach(d=>{
                     if(d.DependencyType===constants.dep_type_count){
                       d.DependencyID=field.id
                     }
                   })
                 }) */
              for (let i = 1; i < ccMember.length; i++) {
                let elementCopy = copyField(JSON.parse(JSON.stringify(section.fields[section.fields.length - 1])), section);
                elementCopy.currentValue = ccMember[i];
                elementCopy.subFields = this.updateSubFields(elementCopy, ccMember[i])
                section.fields.push(elementCopy);
              }
            }
          })
        }
      })
    });

    if (dependentSteps && dependentSteps.length) {
      dependentSteps.forEach((member) => {
        if (member.memSteps.length > 0) {
          let extraStep = true;
          if (member.index.toLowerCase() === constants.hh_step_name.toLowerCase()) {
            extraStep = false;
          }
          let nSteps = changeStepIDs(member.memSteps, false, steps, extraStep);
          let sIndex = steps.findIndex(s => s.name.toLowerCase() === member.index.toLowerCase())
          steps.splice(sIndex + 1, 0, ...nSteps)
        }
      })

    }
    /* @author Mounika
         checking the dependency value in step level and changing
         ShouldBeRendered value as true or false*/

    steps.forEach((step) => {
      if (step.Dependency && step.Dependency.length > 0) {
        step.Dependency.forEach((depObj, i) => {
          if (step.Dependency[i].DependencyID) {
            steps.forEach((stepName) => {
              stepName.sections.forEach((section) => {
                section.fields.forEach((field) => {
                  if (step.Dependency[i].DependencyID == field.id && field.currentValue
                    && typeof field.currentValue == 'string') {
                    if (step.Dependency[i].DependencyValue && step.Dependency[i].DependencyValue.toLowerCase() == field.currentValue.toLowerCase()) {
                      step.ShouldBeRendered = true;
                    }
                  }
                })
              })
            })
          }
        })
      }
    })

    /* @author Mounika
        checking the dependency value in section level and changing
        ShouldNotBeRendered value as true or false*/

    steps.forEach((step) => {
      step.sections.forEach(section => {
        if (section.Dependency && section.Dependency.length > 0) {
          section.Dependency.forEach((sDepObj, i) => {
            if (section.Dependency[i].DependencyID) {
              steps.forEach((step) => {
                step.sections.forEach(sec => {
                  sec.fields.forEach((field) => {
                    if (section.Dependency[i].DependencyID == field.id && field.currentValue && typeof field.currentValue == 'string') {
                      if (section.Dependency[i].DependencyValue && section.Dependency[i].DependencyValue.toLowerCase() == field.currentValue.toLowerCase()) {
                        section.ShouldNotBeRendered = false;
                      }
                    } if (section.Dependency[i].DependencyType === "State") {
                      let sList = step.sections.filter(s => s.fields && s.fields.filter(d => d.id === section.Dependency[i].DependencyID)[0])
                      if (sList && sList.length > 0 && sList[0].fields && sList[0].fields.length > 0 && sList[0].fields[0].currentValue
                        && sList[0].fields[0].currentValue.toLowerCase() === section.Dependency[i].DependencyValue.toLowerCase()) {
                        section.fields.forEach((f, i) => {
                          f.disabled = true;
                        })
                      }
                    }
                  })
                })
              });
            }
            if (section.isLoop) {
              let allMembers = WizardProviderInstance.updateMemberName(steps);
              section.fields.forEach((f, i) => {
                f.member = allMembers[i]
              })
            }
          })
        }
      })
    });


    /* @author Mounika
        checking the dependency value in field level and changing
        ShouldNotBeRendered value as true or false*/
    steps.forEach((step) => {
      step.sections.forEach(section => {
        section.fields.forEach(mainfield => {
          if (mainfield.Dependency && mainfield.Dependency.length > 0) {
            mainfield.Dependency.forEach((mDepObj, i) => {
              if (mainfield.Dependency[i].DependencyID) {
                steps.forEach((dstep) => {
                  dstep.sections.forEach(sec => {
                    sec.fields.forEach((dfield) => {
                      if (mDepObj.DependencyID == dfield.id && mDepObj.DependencyType === "Validation") {
                        mainfield.validations && mainfield.validations.forEach((v) => {
                          if (v.validation === "IsMandatory") {
                            v.toggleValidation ? dfield.currentValue === mDepObj.DependencyValue ? v.toggleValidation = "enable" : v.toggleValidation = "disable" : null;
                          }
                        })
                      }
                      if (mainfield.Dependency[i].DependencyID == dfield.id && mDepObj.DependencyType === "Visibility" && dfield.currentValue && typeof dfield.currentValue == 'string') {
                        if (dfield.currentValue.toLowerCase() == mainfield.Dependency[i].DependencyValue.toLowerCase()) {
                          mainfield.ShouldNotBeRendered = false;
                        }
                      }
                    })
                  })
                });
              }
            })

          }

        })
      })
    });

    //checking the dependency value in subField level
    steps.forEach((step) => {
      step.sections.forEach(section => {
        section.fields.forEach(mainfield => {
          mainfield.subFields && mainfield.subFields.forEach((sub) => {

            if (sub.Dependency && sub.Dependency.length > 0) {
              sub.Dependency.forEach((mDepObj, i) => {
                if (sub.Dependency[i].DependencyID) {
                  steps.forEach((dstep) => {
                    dstep.sections.forEach(sec => {
                      sec.fields.forEach((dfield) => {
                        dfield.subFields && dfield.subFields.forEach((sbfield) => {
                          if (mDepObj.DependencyID == sbfield.id) {
                            if (mDepObj.DependencyType === "Validation") {
                              sub.validations && sub.validations.forEach((v) => {
                                if (v.validation === "IsMandatory") {
                                  let parseDepVal, parseCurrVal, depVal, currVal;
                                  parseDepVal = parseFloat(mDepObj.DependencyValue);
                                  parseCurrVal = parseFloat(sbfield.currentValue);
                                  depVal = !Number.isNaN(parseDepVal) ? parseDepVal : mDepObj.DependencyValue;
                                  currVal = !Number.isNaN(parseCurrVal) ? parseCurrVal : sbfield.currentValue;
                                  if (v.toggleValidation) {
                                    if (currVal === depVal) {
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
                            if (mDepObj.DependencyType === "Compare") {
                              sub.validations && sub.validations.forEach((v) => {
                                if (v.validation === "CheckDateRange") {
                                  if (sub.currentValue && sbfield.currentValue) {
                                    let startDate, endDate;
                                    let depValue = mDepObj.DependencyValue.toLowerCase();
                                    let start = (depValue === "islesser") ? true : false;
                                    if (start) {
                                      startDate = sbfield.currentValue;
                                      endDate = sub.currentValue;
                                    } else {
                                      startDate = sub.currentValue;
                                      endDate = sbfield.currentValue;
                                    }
                                    let sfValidation = sbfield.validations.filter(sb => sb.validation === v.validation)[0];

                                    let checkDate = moment(endDate).isAfter(startDate);
                                    if (sfValidation) {
                                      if (checkDate) {
                                        sub.errorMessage = "";
                                        sub.errorType = "";
                                      } else {
                                        sub.errorMessage = sfValidation.message;
                                        sub.errorType = sfValidation.validation;
                                      }
                                    }
                                  }
                                }
                              })
                            }
                            if (mDepObj.DependencyType === "Visibility" && sbfield.currentValue && typeof sbfield.currentValue == 'string') {
                              if (sbfield.currentValue.toLowerCase() == sub.Dependency[i].DependencyValue.toLowerCase()) {
                                sub.ShouldNotBeRendered = false;
                              }
                              if (sub.Dependency[i].DependencyValue == '' && sbfield.currentValue) {
                                sub.ShouldNotBeRendered = false;
                              }
                            }
                            if (mDepObj.DependencyType === "Editable" && sbfield.currentValue && typeof sbfield.currentValue == 'string') {
                              let parseDepVal, parseCurrVal, depVal, currVal;
                              parseDepVal = parseFloat(mDepObj.DependencyValue);
                              parseCurrVal = parseFloat(sbfield.currentValue);
                              depVal = !Number.isNaN(parseDepVal) ? parseDepVal : mDepObj.DependencyValue.toLowerCase();
                              currVal = !Number.isNaN(parseCurrVal) ? parseCurrVal : sbfield.currentValue.toLowerCase();
                              if (currVal == depVal) {
                                sub.disabled = true;
                              }
                              else {
                                sub.disabled = false;
                              }
                            }
                          }
                        })
                      })
                    })
                  });
                }
              })
            }

          })
        })
      })
    })

    // setting retrieve data programs to context provider to use in next save  before GQ
    let programs = {
      snap: appData.snapInd,
      tanf: appData.tanfInd,
      healcare: appData.healthCoverageInd
    }
    WizardProviderInstance.setState({ programs: programs })
    /* @author Mounika
         snap step updaing based on previous submission*/
    if (JSONObj.esnapSubmit || (appData && appData.esnapSubmitted)) {
      self.setSnapSubmit();
    }
    if (JSONObj.snapProgram.toLowerCase() == constants.yes.toLowerCase()) {
      let snapStep = steps.filter(x => x.ProgramType == constants.prg_type);
      let appType = Storage.getItem('retrievalType');
      if (snapStep && snapStep.length > 0 && Storage.getItem('trackingId')) {
        self.setSnapStep();
        steps.forEach(s => {
          if (s.ProgramType === constants.prg_type) s.ShouldBeRendered = true;
        })
        if (!JSONObj.esnapSubmit && !(appData && appData.esnapSubmitted)) {
          let pageIndex = apllicationStateID && apllicationStateID.pageId;
          let snapIndex = steps.findIndex(x => x.ProgramType == constants.prg_type);
          let postionChange = false;
          if (pageIndex > snapIndex) {
            snapStep[0].sections.forEach(section => {
              section.fields.forEach(field => {
                if (field.required || field.type === "checkbox") {
                  if (!field.currentValue) {
                    postionChange = true;
                  }
                }
              })
            })
          }
          if (appType === constants.appType_report || appType === constants.appType_renew) {
            postionChange = true;
          }
          if (postionChange) {
            steps.splice(snapIndex, 1);
            let insertSnapIndex = steps.findIndex(s => s.name.toLowerCase() === constants.gq_step_name.toLowerCase())
            steps.splice(insertSnapIndex + 1, 0, snapStep[0])
          }
        }
        else {
          self.setSnapSubmit();
          snapStep[0].ShouldBeRendered = false;
        }

      }
    }

    self.formingMembers([], headOfhouseholdInfo, memberArray)
    //removing snap step from steps if it is submitted
    self.isSnapRemoved = false;
    let snapStepInd = steps.findIndex(s => s.ProgramType == constants.prg_type);
    if (snapStepInd > 0 && JSONObj.esnapSubmit) {
      steps.splice(snapStepInd, 1)
      if (JSONObj["expeditedSnapAppInfo"]) self.isSnapRemoved = true;
    }

    steps = steps.filter(x => x.ShouldBeRendered == true);
    return steps;
  }


  /* @author Rakshit 
        voter's registration call*/



  constructInitialValues = data => {
    const root = {};
    data.sections.forEach(s => {
      root[s.name] = {};

      s.fields && s.fields.forEach(f => {
        root[s.name][f.name] = f.initialValue;
      });
    });

    return root;
  };

  renderApplicationDataSavedSuccessfulModal = () => {
    return (
      <CustomModal
        {...props.applicationDataSavedSuccessfulModal}
        show={
          props.meMyHouseholdFormData.showApplicationDataSavedSuccessfulModal
        }
        onHide={props.closeAllModals}
        onModalButtonClick={() => props.closeAllModals()}
        secondaryButton={null}
      />
    );
  };

  handleSubmit = () => { };

  componentDidMount() {
    this.setURLprops(this.props)
    Storage.removeItem('appealWizard');
    this.autoSave()
  }
  componentWillUnmount() {
    Storage.removeItem('newWizard');
    this.clearAutoSaveCounter();
  }

  render() {
    if (this.state.error)
      throw this.state.error;

    return (
      <WizardContext.Consumer>
        {({ currentStepIndex, steps, goToStep, saveasDraft, setSnapStep, formingServerJSON,
          updateSnap, getValidation, setSnapSubmit, moduleData, progressBarChanges, setURLprops,
          getSubFieldValidation, formingMembers, autoSave, clearAutoSaveCounter }) => {
          const initialValues = {};
          this.goToStep = goToStep;
          this.setSnapStep = setSnapStep;
          this.setSnapSubmit = setSnapSubmit;
          this.progressBarChanges = progressBarChanges;
          this.setURLprops = setURLprops;
          this.steps = steps;
          this.currentStepIndex = currentStepIndex;
          this.formingMembers = formingMembers;
          this.autoSave = autoSave;
          this.clearAutoSaveCounter = clearAutoSaveCounter;

          if (JSONSteps.steps != null)
            steps = JSONSteps.steps;
          steps.forEach(s => {
            initialValues[s && s.name] = this.constructInitialValues(s);
          });
          return (
            <div>
              {!this.state.isDataLoaded ? <Loader /> :
                <React.Fragment>
                  {steps.length > 0 ? <NavBar
                    stepIndex={currentStepIndex}
                    steps={steps}
                    goToStep={goToStep}
                  /> : <Loader />}
                  {steps.map((step, index) => (
                    <PageTemplate
                      {...this.props}
                      key={`wizardStep_${index + 1}`}
                      initialValues={initialValues}
                      stepName={step.name}
                      steps={steps}
                      documentsTypes={step.documentsTypes}
                      isShown={currentStepIndex === index}
                      onSubmit={goToStep(index + 1)}
                      goToStep={goToStep}
                      stepIndex={currentStepIndex}
                      saveasDraft={() => saveasDraft(currentStepIndex)}
                      formingServerJSON={formingServerJSON}
                      updateSnap={updateSnap}
                      getValidation={getValidation}
                      getSubFieldValidation={getSubFieldValidation}
                      setSnapSubmit={setSnapSubmit}
                      moduleData={moduleData}
                      appSummaryAPIService={this.appSummaryAPIService}
                      isReportChangeLink={this.state.isReportChangeLink}
                    />
                  ))}
                </React.Fragment>
              }
            </div>
          );
        }}
      </WizardContext.Consumer>
    );
  }
}



export default (props) => (
  !JSONSteps.isStepsUpdated ? <Loader /> : <WizardContextProvider steps={JSONSteps.steps.filter(x => x.ShouldBeRendered == true)}>
    <NewWizard {...props} />
  </WizardContextProvider>
);
