import React from "react";
import { ApealWizardProviderInstance } from "./appealContextProvider";
import JSONSteps from './appealJSONSteps';
import * as constants from "./commonConstant";
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';
import ReactHtmlParser, { processNodes } from 'react-html-parser';

//Changes for tooltip styling
const useStylesBootstrap = makeStyles((theme) => ({
  arrow: {
    color: theme.palette.common.white,
    "&::before": {
      border: "1px solid rgba(0,0,0,.2)",
      backgroundColor: "#fff",
      boxSizing: "border-box"
    }
  },
  tooltip: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    fontSize: 14,
    border: '1px solid rgba(0,0,0,.2)',
    padding:'10px'
  },
}));

function BootstrapTooltip(props) {
  const classes = useStylesBootstrap();

  return <Tooltip arrow style={{ cursor: "pointer" }} classes={classes} {...props} />;
}

export const updateRemoveField = (id,currentStepIndex,isRemove) =>{
  var steps;

  if (JSONSteps.steps != null) {
    steps = JSONSteps.steps;
  }
  else {
    steps = this.props.steps
  }
  var sid = id.split(".").slice(0, 2).join(".");;

  var section = steps[currentStepIndex].sections.filter((x) => x.id == sid)[0];
  if (section.fields.length > 0) {
    var field = section.fields.filter((x) => x.id === id)[0];
    field.isRemove = isRemove;
  }
  ApealWizardProviderInstance.setState({
    steps: steps,
  });
}
export const removebuttonCC = (val, id, currentStepIndex, ftype, fIndex,sfId) => {
  //const { steps } = WizardProviderInstance.props;
  var steps;

  if (JSONSteps.steps != null) {
    steps = JSONSteps.steps;
  }
  else {
    steps = this.props.steps
  }
  ApealWizardProviderInstance.onDataChange(currentStepIndex,steps,id,sfId)
  var sid = id.split(".").slice(0, 2).join(".");;

  var section = steps[currentStepIndex].sections.filter((x) => x.id == sid)[0];
  let secDepObj = section && section.Dependency && section.Dependency[0];
  var dID = secDepObj && secDepObj.DependencyID.split(".").slice(0, 2).join(".");;
  var dSection = steps[currentStepIndex].sections.filter((x) => x.id == dID)[0];
  var dependencyIDField = dSection && dSection.fields.filter(f => section.Dependency && section.Dependency.filter(d => d.DependencyID == f.id)[0])[0];
  var field = section.fields.filter((x) => x.id === id)[0];

  onRemoveDropDownChangeGQ(section.fields,field)
  
  if (section.fields.length > 1) {    
    section.fields.remove(field);
    if (field && field.api_key === constants.customComponents) {
      dependencyIDField.currentValue = parseInt((dependencyIDField.currentValue - 1), 10).toString();// no of people count update

      /* @author Mounika
       Added below logic while click on remove member removing page  */
      for (let s = 0; s < steps.length; s++) {
        if (steps[s].Dependency) {
          let arr = steps[s].Dependency.filter(d => d.DependencyID === field.id && d.DependencyType === constants.dep_type_count)
          if (arr.length > 0) {
            steps.splice(s, 1)
            //last member index will be same if we re add the member witout click on saveasDraft and next so while removing updatig the steps
            ApealWizardProviderInstance.saveasDraft(ApealWizardProviderInstance.state.currentStepIndex);
          }
        }
      }
      /*  @Mounika end Remove member hh page logic*/
    }
  } else if (section.fields && section.fields[0] && section.fields[0].api_key == constants.customComponents) {
    section.ShouldNotBeRendered = true;
    section.fields[0].currentValue = section.fields[0].initialValue;
    section.fields[0].subFields && section.fields[0].subFields.forEach(sf => {
      sf.currentValue = sf.initialValue
    })
    dependencyIDField.currentValue = parseInt((dependencyIDField.currentValue - 1), 10).toString();
    /* @author Mounika
       Added below logic while click on remove member removing page  */
       for (let s = 0; s < steps.length; s++) {
        if (steps[s].Dependency) {
          let arr = steps[s].Dependency.filter(d => d.DependencyID === section.fields[0].id && d.DependencyType === constants.dep_type_count)
          if (arr.length > 0) {
            steps.splice(s, 1)
            ApealWizardProviderInstance.saveasDraft(ApealWizardProviderInstance.state.currentStepIndex);
          }
        }
      }
  }
 

  ApealWizardProviderInstance.setState({
    steps: steps,
  });
};


export const onAddMember = (currentStepIndex, fieldid, ftype) => {

  var id = fieldid.split(".").slice(0, 2).join(".");
  var steps;

  if (JSONSteps.steps != null) {
    steps = JSONSteps.steps;
  }
  else {
    steps = this.props.steps
  }
  ApealWizardProviderInstance.onDataChange(currentStepIndex,steps,fieldid)
  var section = steps[currentStepIndex].sections.filter((x) => x.id === id)[0];
  if (typeof section !== constants.undefinedVal) {
    var fields = section.fields;
    let flag = true;
    if(fields && fields[0].restrictAddMore)
    {
      let restrictedValue = parseInt(fields[0].restrictAddMore,10);
      flag = fields.length >= restrictedValue ? false : true;
    }

    let secCount;
    let isPregField = false
    if(fields[0].subFields && fields[0].subFields.length>0){
      if(fields[0].subFields[0].component==="checkBoxGroup" || 
      (fields[0].subFields[0].component==="select" && fields[0].subFields[0].isMemDep)){
         let secCountData = fields[0].subFields[0] && fields[0].subFields[0].isRestrictMembers ? 
         JSON.parse(JSON.stringify(ApealWizardProviderInstance.state.pregOptions)) : fields[0].subFields[0].options &&  fields[0].subFields[0].options.length>0 ? 
         fields[0].subFields[0].options : ApealWizardProviderInstance.state.members;
         secCount = secCountData.length;
         flag = fields.length >= secCount ? false : true;
      }
      if(fields[0].subFields[0].isRestrictMembers){
        isPregField = true;
      }
    }

    let selectedMem =[];
    if(fields.length>0){
      fields.forEach(f=>{
        f.subFields && f.subFields.forEach(sf=>{
          if(sf.component==="checkBoxGroup" || (sf.component==="select" && sf.isMemDep)){
            let currentCount = sf.currentValue ? sf.currentValue :[];
            if(currentCount.length>0){
              currentCount.forEach(val=>{
                selectedMem.push(val)
              })                
              let secChCt = fields.length; 
              if(secCount){
                flag = secChCt >= secCount ? false : true;
              }                   
            }
          }
        })
      })
    }

    let lastField = fields[fields.length - 1];
    let isValid = true;
    if(isPregField){
      isValid = validateBeforeAddMore(lastField);;
    }
    
    if (fields && flag && isValid) {     
      let elementCopy = copyField(lastField, section);
      section.fields.push(elementCopy);
      if(fields.currentValue){
        fields.options.memberList = fields.options.memberList.map(m => m.personNameIndex != fields.currentValue.personNameIndex);
      }
    }

    ApealWizardProviderInstance.setState({
      steps: steps,
    });
  }
};



export const customControlOnChange = (val, id, currentStepIndex, ctype,sfId,sfComp,isAuto) => {
  //const { steps } = WizardProviderInstance.props;
  var steps;

  if (JSONSteps.steps != null) {
    steps = JSONSteps.steps;
  }
  else {
    steps = this.props.steps
  }
  if(!isAuto) ApealWizardProviderInstance.onDataChange(currentStepIndex,steps,id)
  steps.forEach((step) => {
    step.sections.forEach((section) => {
      if (section.fields.length > 0) {
        section.fields.forEach((field) => {
          if (field.component === ctype && field.id === id) {
            field.currentValue = val;
          }
          field.subFields && field.subFields.forEach(sf=>{
            if(sf.id===sfId && sf.component === sfComp){
              sf.currentValue = val
            }
            if(sf.component==="ownerInfo" && val && val.length>0){
              sf.errorMessage="";
              sf.errorType="";
            }
          })
        });
      }
    });
  });
  ApealWizardProviderInstance.setState({
    steps: steps,
  });
};

export const changeStepIDs = (additionstepsCopy, newStep, steps, extraStep,personIndex) => {
  var oSteps = JSONSteps.original();
  let stepIds = [];
  oSteps.forEach((step) => {
    stepIds.push(parseInt(step.id))
  })
  steps.forEach((step) => {
    stepIds.push(parseInt(step.id))
  })

  let stepId = Math.max.apply(null, stepIds);
  let newSteps = [];
  stepId = parseInt(stepId, 10) + 1;

  for (let s = 0; s < additionstepsCopy.length; s++) {
    let secId = 1;
    additionstepsCopy[s].id = stepId.toString();
    additionstepsCopy[s].sections.forEach((section,sIndex) => {
      let fieldId = 1;
      //updating the section id for new step
      section.id = parseInt(stepId, 10) + "." + secId;
      //updating the dependency id for new step in all occurances before field update
      section.fields.forEach((field,fIndex) => {
        let sfId = 1;
        additionstepsCopy[s].sections.forEach((sectn) => {
          if (sectn.Dependency && sectn.Dependency.length > 0) {
            sectn.Dependency.forEach((d, i) => {
              if (d.DependencyID == field.id) {
                sectn.Dependency[i].DependencyID = section.id + "." + fieldId;
              }
            })
          }
        })
        //updating the field id for new step
        field.id = section.id + "." + fieldId;
        //updating the sub field id for new step    
        field.subFields && field.subFields.forEach(sf => {
           //updating the dependency id for sub field in new step in all occurances before sub field update
           field.subFields.forEach(sdf=>{
           if(sdf.Dependency && sdf.Dependency.length>0){
            sdf.Dependency.forEach((d,i)=>{
              if(d.DependencyID===sf.id){
                d.DependencyID = field.id + "." + sfId;
              }
              if(d.DependencyID===sf.id){
                d.DependencyID =field.id + "." + sfId;
                if(d.DependencyType==="Visibility") sdf.ShouldNotBeRendered = true;
              }  
            })
           }
         })
          sf.id = field.id + "." + sfId;
          sfId++;
        })
        fieldId++;
        if (newStep) {
          field.currentValue = field.initialValue;
        }
      });
      secId++;
    })
    additionstepsCopy[s].ShouldBeRendered = true;
    if(personIndex) additionstepsCopy[s].personNameIndex = personIndex; 
    let ccIndex = 0;
    if (extraStep) {ccIndex = s} 
    else { ccIndex = s + 1 }
    let s = changingExistingStepDependencyId(additionstepsCopy[s], steps, ccIndex)
    newSteps.push(s);
    stepId++;
    personIndex++;
  }
  return newSteps;
}

export const copyField = (lastField, section) => {
  let fieldID = lastField.id;
  let fid = fieldID.replace(section.id, "")
  fid = fid.replace(".", "")
 
  section.fields.forEach(f=>{
    f.isNotCollapsed =false;
  })
  lastField.isAccordion ? lastField.isNotCollapsed = false:null;
  var elementCopy = JSON.parse(JSON.stringify(lastField));;
  elementCopy.id = section.id + "." + (parseInt(fid, 10) + 1).toString();
  elementCopy.key = section.id + "." + (parseInt(fid, 10) + 1).toString();
  elementCopy.name = elementCopy.name;
  elementCopy.currentValue = elementCopy.initialValue;
  if(elementCopy.isAccordion) {
    elementCopy.isNotCollapsed = true
  }
  if (elementCopy.subFields && elementCopy.subFields.length > 0) {
    let sfId = 1;
    elementCopy.subFields.forEach(sf => {

      elementCopy.subFields.forEach(sdf=>{
        if(sdf.Dependency && sdf.Dependency.length>0){
         sdf.Dependency.forEach((d,i)=>{
           if(d.DependencyID===sf.id){
             d.DependencyID = elementCopy.id + "." + parseInt(sfId, 10).toString();
             if(d.DependencyType==="Visibility") sdf.ShouldNotBeRendered = true;
           }          
         })
        }        
      })
      sf.id = elementCopy.id + "." + parseInt(sfId, 10).toString();
      sf.currentValue = sf.initialValue;  
      if(sf.options && sf.options.length > 0){
        sf.options.forEach(opts => {
          if(opts.checked){
            opts.checked = false;
          }
        })
      }
      sf.errorMessage = "";
		  sf.errorType = "";
      sfId++;
      
    })
      var deleteButtonField = elementCopy.subFields[elementCopy.subFields.length - 1];
      var addButtonField = elementCopy.subFields[elementCopy.subFields.length - 2];
      if(deleteButtonField.style.class === "accordion-remove-visible-button"){
        deleteButtonField.style.class = "accordion-remove-button";
      }
      if(addButtonField.style.class === "dynamic-add-button gq"){
        addButtonField.style.class = "dynamic-add-button gq custom-width";
      }
  }
  onAddMoreDropDownChangeGQ(section.fields,elementCopy)
  return elementCopy;
}

export const changingExistingStepDependencyId = (memStep, steps, index) => {
  memStep.Dependency.forEach(stepDep => {
    steps.forEach(step => {
      step.sections.forEach(section => {
        if (section.Dependency) {
          section.Dependency.forEach(secDep => {
            if (stepDep.DependencyType === constants.dep_type_count && secDep.DependencyType === constants.dep_type_count) {
              if (JSON.stringify(stepDep) === JSON.stringify(secDep)) {
                if (section.fields[index])
                  stepDep.DependencyID = section.fields[index].id
              }
            }

          })
        }
      })
    })
  })
  return memStep;
}

export const removeStepOnChange = (allFids,updateFids,steps,lastCC) =>{
  allFids.forEach((af,index)=>{
    let fExists = updateFids.filter(f=>f.id===af.id);
    if(!fExists.length>0 || lastCC){
      for (let s = 0; s < steps.length; s++) {
        if (steps[s].Dependency) {
          let sObj = steps[s].Dependency.filter(d=>d.DependencyType ==constants.dep_type_count)[0];
          if(lastCC && sObj && sObj.DependencyType === constants.dep_type_count && sObj.DependencyID==updateFids[0].id){
            updateFids[0].subFields.forEach(sf=>{
              sf.currentValue = sf.initialValue
            })
              steps.splice(s, 1);
              s--;                       
          }else{
            let arr = steps[s].Dependency.filter(d => d.DependencyID === af.id 
              && d.DependencyType === constants.dep_type_count)
            if (arr.length > 0) {
              steps.splice(s, 1);
              s--;
            }
          }         
        }
      }
    }
  })  
  return steps;
}

export const renderReactParser = (text) =>{
  function transform(node, index) {
    if (node.type === "tag" && node.name === "tooltip") {
      return (
        <BootstrapTooltip title={node.attribs.title} enterTouchDelay={0}>
          <span className="custom-tooltip-pointer">{processNodes(node.children, transform)}</span>
        </BootstrapTooltip>
      );
    }
  }
  const options = {
    decodeEntities: true,
    transform
  };
  return ReactHtmlParser(text,options);
}

export const validateBeforeAddMore = (field) =>{
  let count =0;
  field.subFields && field.subFields.forEach(sf=>{
    sf.validations && sf.validations.forEach(v=>{
      if(v.validation === constants.is_mand){
        if(!sf.currentValue || (sf.currentValue && sf.currentValue.length === 0)) {
          count++;
          sf.errorMessage = v.message;
          sf.errorType = v.validation;
        }else{
          sf.errorMessage = "";
          sf.errorType = "";
        }
      }
    })
  })
  if(count===0) return true
  else return false
}

export const onAddMoreDropDownChangeGQ = (fields,newField) =>{
  newField.subFields && newField.subFields.forEach(sub=>{
    if(sub.options && sub.options.length>0 && sub.isRestrictMembers){
      sub.options.forEach((person,i)=>{
        let fList = fields.filter(f=>f.subFields.filter(sf=>Array.isArray(sf.currentValue) 
        && sf.currentValue.filter(val=>val.personNameIndex===person.personNameIndex && f.id!==newField.id)[0])[0])
        if(fList && fList.length>0){
          sub.options.splice(i,1)
        }
      })
    }
  })
}

export const onRemoveDropDownChangeGQ = (fields,currentField) =>{  
 
 currentField.subFields && currentField.subFields.forEach(sub=>{
   if(Array.isArray(sub.currentValue) && sub.currentValue.length>0 && sub.isRestrictMembers){
     fields.forEach(f=>{
       f.subFields.forEach(sf=>{
         if(sf.component === "select" && sf.isRestrictMembers){
           let optList = sf.options.filter(opt=>opt.personNameIndex===sub.currentValue[0].personNameIndex);
           if(optList && optList.length===0){
            let subOpt = sub.options.filter(o=>o.personNameIndex === sub.currentValue[0].personNameIndex)
            sf.options.push(subOpt[0])
          }
         }
       })
     })
    }
 })
}


export const dropDownChangeGQ = (fields,currentField) =>{  
  fields.forEach(f=>{
    if(f.id !== currentField.id){
      f.subFields && f.subFields.forEach(sub=>{
        if(sub.options && sub.options.length>0 && sub.isRestrictMembers){
          sub.options.forEach((person,i)=>{
          let fList = currentField.subFields.filter(sf=>Array.isArray(sf.currentValue) 
          && sf.currentValue.filter(val=>val.personNameIndex===person.personNameIndex)[0])
          if(fList && fList.length>0){
            sub.options.splice(i,1)
          }
          })
        }
      })
    }    
  })
}

export const onRetreiveUpdateDropDownGQ = (fields) =>{
  let allfields = fields.length>0 ? JSON.parse(JSON.stringify(fields)):[];
  allfields.forEach(field=>{
    field.subFields && field.subFields.forEach(sf=>{
      if(sf.isRestrictMembers && sf.options && sf.options.length>0 && sf.currentValue && Array.isArray(sf.currentValue)){
        let flds = fields.filter(f=>f.id!==field.id);
        flds && flds.forEach(ff=>{
          ff.subFields.forEach(sub=>{
            let sfVal = sf.currentValue[0] && sf.currentValue[0].personNameIndex;
            if(sub.isRestrictMembers && sfVal>=0){
              sub.options && sub.options.forEach((opt,i)=>{
                if(opt.personNameIndex===sfVal){
                  sub.options.splice(i,1)
                }
              })
            }            
          })

        })
        
      }
    })
  })
  return fields;
}