import React, { useState } from "react";
import { FormSection, Field } from "redux-form";
import { Row, Col } from "react-bootstrap";
import { WizardContext } from "./contextProvider";
import { renderReactParser } from "./customControl";
import Table from "../../components/Table";
import TextBox from "../../components/controls/input";
import Radio from "../../components/controls/radio";
import Select from "../../components/controls/select";
import CheckBoxGroup from "../../components/customComponents/meAndMyHouseHold/multiSelectCheckbox/checkboxGroup";
import HouseHoldMemberRelationMatrix from "../../components/customComponents/meAndMyHouseHold/relationMatrix/householdMemberRelationshipMatrix";
import HouseHoldMembers from "../../components/customComponents/meAndMyHouseHold/programInfo/houseHoldMembersPrgInfo";
import AddMore from "../../components/customComponents/meAndMyHouseHold/addMore/addMore";
import JSONSteps from "./jsonSteps";
import CustomModal from "../../components/modal/customModal";
import Accordions from "./accordions";
import AccordionsSummary from "./accordionSummary";
import WelcomeandIntroduction from "../../components/welcomeAndIntroduction/welcomeAndIntroduction";
import ComboBox from "../../components/controls/multiComboBox";
import { getLangCdTxtJson } from "./moduleLevelJSONs/pageTemplateJson";
import { FormLabel } from "react-bootstrap";
import WhatsNext from "./WhatsNext";
import SummaryTable from "../../components/customComponents/meAndMyHouseHold/summary/summaryTable";
import {updateRemoveField} from "./customControl";
import DEV_CONFIG from './../../config/config.dev';

const stringToComponentMapper = {
  input: TextBox,
  radio: Radio,
  select: Select,
  table: Table,
  checkBoxGroup: CheckBoxGroup,
  ccRelationMatrix: HouseHoldMemberRelationMatrix,
  houseHoldMembers: HouseHoldMembers,
  addMore: AddMore,
  welcomeAndIntroduction: WelcomeandIntroduction,
  comboBox: ComboBox,

};

const validate = rule => value => {
  if (!rule) {
    return undefined;
  }

  return value && new RegExp(rule).test(value) ? (
    undefined
  ) : (
      <span style={{ color: "#c92500", fontSize: "10px" }}>Validation Error</span>
    );

};
const click = (callback, currentStepIndex) => {
  callback(currentStepIndex);
};
let allStepData = [];
var showCustomStatus = false;
var removeMemId,removeMemSfId, removeMemStepIndex, memObj = {};


const onBlurAddressValidation = (val, id, currentStepIndex, addressValidation) => {
  if(DEV_CONFIG && DEV_CONFIG.disableMelissa)
  return;
  addressValidation(val, id, currentStepIndex);
  showCustomStatus = true;
}

const onBlurSubFieldAddressValidation = (val, id, currentStepIndex, addressValidation) => {
  if(DEV_CONFIG && DEV_CONFIG.disableMelissa)
  return;
  addressValidation(val, id, currentStepIndex);
  showCustomStatus = true;
}


const onChangeMapSelectedData = (e, id, currentStepIndex, callback) => {
  callback(e, id, currentStepIndex)
}

const onChangeMapSubfieldsSelectedData = (e, id, currentStepIndex, callback) => {
  callback(e, id, currentStepIndex)
}

const onToggleModal = () => {
  showCustomStatus = false;
};

const onCustomModalClose = (id, currentStepIndex) => {
  showCustomStatus = false;
}

const onChangedDataMap = (id, currentStepIndex) => {
  showCustomStatus = false;
}
/* Custom Model should re-render when the showMemberStatus is changed. 
Hence moved they 2 methods inside the function to set the state */
/* const onToggleMemModal = () => {
  showMemberStatus = false;
};
 
const showModal = (e) => {
  showMemberStatus = true;
} */

const FormGenerator = () => {
  var templateContent = getLangCdTxtJson();

  /**
   * This is to get the current module to show the customized message for de-selecting member or
   * switching to 'No' radio option if the data already exists for that consumer
   */
  const getModuleToShowMsg = (moduleName) => {
    let modalMsg = '';
    switch (moduleName) {
      case 'education-training':
        modalMsg = templateContent.customModalEduText;
        break;
      case 'health-insurance':
        modalMsg = templateContent.customModalHICText;
        break;
      case 'resources':
        modalMsg = templateContent.customModalResourceText;
        break;
      case 'additional-information':
        modalMsg = templateContent.customModalAdditionalText;
        break;
      default:
        modalMsg = templateContent.customModalUnSelectText;
    }
    return modalMsg;
  }

  const [showMemberStatus, setStatus] = useState(false);
  const showModal = (fid, currStepIndex,sfId) => {
    updateRemoveField(fid,currStepIndex,true);
    setStatus(!showMemberStatus);
    fid ? removeMemId = fid : null;
    sfId ? removeMemSfId = sfId : null;
    currStepIndex ? removeMemStepIndex = currStepIndex : null;
  }
  const setMemberData = (id, fId, currentStepIndex, component, validations, val) => {
    memObj.id = id;
    memObj.fId = fId;
    memObj.currentStepIndex = currentStepIndex;
    memObj.component = component;
    memObj.validations = validations;
    memObj.val = val;
  }


  const onToggleMemModal = () => {
    setStatus(!showMemberStatus);
    updateRemoveField(removeMemId,removeMemStepIndex,false);
  };

  return (
    <div>
      <WizardContext.Consumer>
        {({
          steps,
          members,
          minorMembers,
          currentStepIndex,
          goToStep,
          addSection,
          addDynamicSection,
          update,
          onblur,
          onsubfieldsblur,
          keyupdate,
          removebuttonCC,
          onAccordionChange,
          onRemoveMultiSelectedValues,
          onAddMember,
          onSelectedValue,
          customControlOnChange,
          addressValidation,
          onChangeSelectedMelissaData,
          onCustomModalClose,
          onChangedDataMap,
          updateSubFields,
          onAccordionCompChange,
          currentModule
        }) =>
          JSONSteps.steps[currentStepIndex].sections.map(s => (
            <div
              key={`section_${s.name}`}
              style={{ display: !s.ShouldNotBeRendered ? "block" : "none" }}
            >
              <div className="captionText">{s.caption}{s.required ? <span style={{ color: "#c92500" }}>*</span> : null}</div>
              <FormSection name={s.name} component="div">
                <div className={s.style}>
                  {s.fields.length === 0 ? (
                    <div className={s.hasOwnProperty('attrValue') ? "row" : null} id={s.id}>
                      {s.DisplayHHMemberName ? <div>{s.text + " " + s.consumerDisplayName}</div> : <div>{renderReactParser(s.text)}</div>}
                      {JSONSteps.steps.map((stp, index) =>
                        index === currentStepIndex ?
                          stp.name === "summary" ?
                            //s.map((sec) =>
                            (<div>{s.fieldTitle ? (
                              <div className="col-md-12">
                                <div className="page-section-head d-flex justify-content-between">
                                  <span className="head-label" style={{"width": "80%"}}>{s.fieldTitle ? s.fieldTitle.split('+')[0] : null}</span>
                                  {s.hasNoEdit ? null : <div id={s.sectionId} style={{"cursor": "pointer"}} onClick={goToStep((s.fieldTitle ? parseInt((s.fieldTitle.split('+')[1]), 10) : null), true, null, s.sectionId,true/* this parameter has been added to stop the save call while clicking on edit */)}>
                                  <span><img src="/src/resources/images/summary_edit.png" width = "18px" height = "16px" alt={''}/></span>
                                  <span style={{ "float": "right","color": "#00665A","margin": "0 0 0 5px"}}>{templateContent.summaryEdit}</span>
                                  </div>}
                                </div>
                              </div>) : null}

                              {s.flds && s.flds.length ? s.flds.map(f => Object.entries(f).map(([key, v]) =>
                                key === "subFields" || key === "sfTitle" ?
                                  (key === "sfTitle" ? null :
                                    <div><div className="row" style={{ "margin": "15px 0px 0px 15px" }}><b>{f.sfTitle}</b></div>{Array.isArray(v) ? v.length && v.map(sf => <div className="summary-sf">{Object.entries(sf).map(([ky, vl]) =>
                                      (ky === "sfHeader" ? <div className="row" style={{ "margin": "15px 0" }}><b>{vl}</b></div> : <div className="row" style={{ "margin": "15px 0" }}>
                                        <div className="col-md-6" style={{ "color": "#555B5A" }}>{typeof ky === 'string' ? ky : null}</div>
                                        <div className="col-md-6" style={{ "word-wrap": "break-word" }}>{typeof vl === 'string' ? vl : null}</div>
                                      </div>))}</div>)
                                      : typeof v === 'string' ? <div className="col-md-6">{v}</div> : null}</div>)
                                  :
                                  key === 'undefined' ? <SummaryTable relationMatrix={v} /> :
                                    (<div className="row" style={{ "margin": "15px 0" }} >
                                      <div className="col-md-6" style={{ "color": "#555B5A" }}>{key}</div>
                                      {Array.isArray(v) ? v.length && Object.entries(f).map(([k, val]) => { k, val }) : typeof v === 'string' ?
                                        <div className="col-md-6" style={{ "word-wrap": "break-word" }}>{v}</div> : null}</div>))
                              ) : null}
                            </div>
                            )




                            : null
                          : null

                      )}
                    </div>) : s.isAccordion ?
                      <div id={s.id}>
                        <AccordionsSummary
                          onAccordionChange={(id) => onAccordionCompChange(id, currentStepIndex)}
                          section={s}
                          fields={s.fields}
                          members={members}
                          onBlurSubFieldMelissa={(val, id) => onBlurSubFieldAddressValidation(val, id, currentStepIndex, addressValidation)}
                          onSelectedValue={(val, id, comp,fId) => onSelectedValue(val, fId, currentStepIndex, comp, id)}
                          customControlOnChange={(val, id, comp,isAuto,fId,fComp) => { customControlOnChange(val, fId, currentStepIndex, fComp, id, comp,isAuto) }}
                        />
                      </div>
                      : s.fields && s.fields.length > 0 && s.fields[0].isAccordion === true ? (
                        <>
                          {s.fields.map((f, index) => (
                            <div id={s.id}>{f.errorMessage ?
                              <div className="accordionErrorMsg" >
                                <span style={{ color: "#c92500", fontSize: "0.75rem" }}>{f.errorMessage}</span>
                                <span style={{ float: "right", marginRight: "35px" }}>
                                  <img src="/src/resources/images/error_icon.png" alt={''} />
                                </span>
                              </div>
                              : null}
                              <Accordions
                                onAccordionChange={(id) => onAccordionChange(id, currentStepIndex)}
                                section={s}
                                fields={f}
                                subFields={f.subFields}
                                members={members}
                                onBlurSubFieldMelissa={(val, id) => onBlurSubFieldAddressValidation(val, id, currentStepIndex, addressValidation)}
                                onSelectedValue={(val, id, comp,isAuto) => onSelectedValue(val, f.id, currentStepIndex, comp, id,"","","","",isAuto)}
                                customControlOnChange={(val, id, comp,isAuto) => { customControlOnChange(val, f.id, currentStepIndex, f.component, id, comp,isAuto) }}
                              />
                            </div>))}
                        </>
                      ) : s.fields && s.fields.length > 0 && s.fields[0].isWhatsNextPage === true ? (<>{s.fields.map((f, index) => (<WhatsNext onClickButton={(currentStepIndex) => goToStep(currentStepIndex)} section={s} fields={f} subFields={f.subFields} />))}</>) : s.fields && s.fields.length > 0 && s.fields[0].subFields && s.fields[0].subFields.length > 0 ? (
                        <div>
                          {s.fields.map((f, index) => (
                            <div>{f.header ? <div className="header-bg mb-4">{f.header}</div> : null}
                              <div className="outerContainer customContainer">
                                {f.caption ? <div className="containerTitle">{f.caption}</div> : null}
                                <Row className="container dynamic-gqcust-top-mrgn">
                                  {f.subFields && f.subFields.map((sf, fIndex) => (
                                    <Col style={{ display: !sf.ShouldNotBeRendered ? "block" : "none" }} className={sf.style.class + " frmwrk_field_mrgn"} md={sf.style && sf.style.colWidth} key={sf.name}>
                                      {sf.subFieldHeader ? <FormLabel for={sf.subFieldHeader} className="label-design">{sf.subFieldHeader}
                                      </FormLabel> :
                                        <Field
                                          members={members}
                                          minorMembers={minorMembers}
                                          name={sf.name}
                                          id={sf.id}
                                          key={sf.id}
                                          ivalue={sf.currentValue || sf.initialValue}
                                          type={sf.type || ""}
                                          style={(sf.style && sf.style.class) ? sf.style.class : ((sf.style && sf.style.snapClass) ? sf.style : "")}
                                          options={sf.options || ""}
                                          fieldOptions={f.options || ""}
                                          component={stringToComponentMapper[sf.component]}
                                          label={sf.caption || ""}
                                          errorMessage={sf.errorMessage}
                                          required={sf.required}
                                          placeholder={sf.placeholder || ""}
                                          currentStepIndex={currentStepIndex}
                                          addressValidationRequired={sf.addressValidationRequired}
                                          addressValidData={sf.addressValidData}
                                          maxlength={sf.maxLength}
                                          dollarSymbolRequired={sf.dollarSymbolRequired}
                                          validations={sf.validations}
                                          tooltipRequired={sf.tooltipRequired}
                                          fields={s.fields}
                                          disabled={sf.disabled}
                                          fIndex={fIndex}
                                          section={s}
                                          isMemDep={sf.isMemDep}
                                          onClick={(val, id) => {
                                            sf.name === "addMember" ?
                                              onAddMember(currentStepIndex, f.id) :/* removebuttonCC(
                                val,
                                f.id,
                                currentStepIndex,
                                f.component,
                                index
                              ) */
                                              showModal(f.id, currentStepIndex,sf.id)
                                          }
                                          }
                                          onChange={(val, id) =>
                                            updateSubFields(id, f.id, currentStepIndex, sf.component, sf.id, val, sf.validations)
                                          }
                                          onBlur={(val, id) =>
                                            onsubfieldsblur(id, f.id, currentStepIndex, sf.component, sf.id, val, sf.validations)
                                          }
                                          onSelectCheckbox={(val, id,isDep,isAuto) =>
                                            onSelectedValue(
                                              val,
                                              f.id,
                                              currentStepIndex,
                                              sf.component,
                                              sf.id,"","","","",isAuto
                                            )
                                          }

                                          addressValidation={(val, id) =>
                                            onBlurAddressValidation(val, id, currentStepIndex, addressValidation)
                                          }
                                        />}

                                      {sf.addressValidData && sf.addressValidData.length > 0 && showCustomStatus ? <CustomModal
                                        paragraph=""
                                        title={templateContent.addressHeader}
                                        onHide={() => {
                                          onCustomModalClose(sf.id, currentStepIndex)
                                        }}
                                        onModalButtonClick={() => {
                                          onChangedDataMap(sf.id, currentStepIndex)
                                        }}
                                        data={sf && sf.addressValidData}
                                        onChange={(e) => {
                                          onChangeMapSelectedData(e, sf.id, currentStepIndex, onChangeSelectedMelissaData)
                                        }}
                                        show={showCustomStatus}
                                        primaryButton={{
                                          id: '',
                                          href: '#',
                                          text: templateContent.addressOk,
                                          target: '_blank'
                                        }}
                                        secondaryButton={null}
                                        closeLink={{
                                          image_url: "/src/resources/images/modal_close.png",
                                          altText: "close",
                                          title: ""
                                        }}
                                      />
                                        : ""}
                                        
                                    </Col>

                                  ))
                                  }
                                    {f.isRemove ? <CustomModal
                            paragraph=""
                            title={templateContent.customModalText}
                            onHide={() => {
                              onToggleMemModal();
                            }}
                            onModalButtonClick={(e) => {
                              setStatus(false);
                              removebuttonCC('', removeMemId, removeMemStepIndex, '', '',removeMemSfId)
                            }}
                            primaryButton={{
                              id: '',
                              href: '#',
                              text: templateContent.removeMemOk,
                              target: '_blank',

                            }}
                            customSecondaryButton={true}
                            show={showMemberStatus}
                            secondaryButton={{
                              id: '',
                              href: '#',
                              text: templateContent.removeMemCancel,
                              target: '_blank'
                            }}
                            onSecondaryButtonClick={() => { onToggleMemModal() }}
                            closeLink={{
                              image_url: "/src/resources/images/modal_close.png",
                              altText: "close",
                              title: ""
                            }}
                          /> : ""}
                                </Row>
                              </div>
                            </div>
                          )
                          )}
                         
                        </div>
                      ) : (
                          <Row className={s.styleName && s.styleName !== "" ? s.styleName : "customContainer"}>
                            {s.fields.map((f, fIndex) => (
                              <Col style={{ display: !f.ShouldNotBeRendered ? "block" : "none" }} md={f.style && f.style.colWidth} className={f.style && f.style.class + " frmwrk_field_mrgn"} key={f.name}>
                                <Field
                                  members={members}
                                  minorMembers={minorMembers}
                                  name={f.name}
                                  id={f.id}
                                  key={f.id}
                                  ivalue={f.currentValue || f.initialValue}
                                  type={f.type || ""}
                                  style={(f.style && f.style.class) ? f.style.class : ((f.style && f.style.snapClass) ? f.style : "")}
                                  options={f.options || ""}
                                  component={stringToComponentMapper[f.component]}
                                  label={f.caption || ""}
                                  errorMessage={f.errorMessage}
                                  required={f.required}
                                  tooltipRequired={f.tooltipRequired}
                                  placeholder={f.placeholder || ""}
                                  datalist={f.datalist}
                                  disabled={f.disabled}
                                  validations={f.validations}
                                  currentStepIndex={currentStepIndex}
                                  addressValidationRequired={f.addressValidationRequired}
                                  addressValidData={f.addressValidData}
                                  maxlength={f.maxLength}
                                  disabledProp={f.disabled}
                                  fields={s.fields}
                                  section={s}
                                  fIndex={fIndex}
                                  onChange={(val, id) => {
                                    setMemberData(id, f.id, currentStepIndex, f.component, f.validations, val, f.confirmBeforeClear)
                                    {
                                      f.confirmBeforeClear ?
                                        update(id, f.id, currentStepIndex, f.component, f.validations, val, f.confirmBeforeClear, true)
                                        : update(id, f.id, currentStepIndex, f.component, f.validations, val, f.confirmBeforeClear, false)
                                    }

                                  }}
                                  onBlur={(val, id) =>
                                    onblur(id, f.id, currentStepIndex, f.component, f.validations, val)
                                  }
                                  onSelect={(val, id) => {
                                    keyupdate(
                                      val,
                                      id,
                                      f.id,
                                      currentStepIndex,
                                      f.component
                                    );
                                  }}

                                  onRemoveCC={(val, id) =>
                                    removebuttonCC(
                                      val,
                                      f.id,
                                      currentStepIndex,
                                      f.component,
                                      fIndex
                                    )
                                  }
                                  onRemove={(val, id) =>
                                    onRemoveMultiSelectedValues(
                                      val,
                                      id,
                                      f.id,
                                      currentStepIndex,
                                      f.component
                                    )
                                  }
                                  onSelectCheckbox={(val, id,isDep,isAuto) => {
                                    setMemberData(id, f.id, currentStepIndex, f.component, f.validations, val, f.confirmBeforeClear)
                                    {
                                      f.confirmBeforeClear ?
                                        //update(id, f.id, currentStepIndex, f.component,f.validations,val,f.confirmBeforeClear,true)
                                        onSelectedValue(
                                          val,
                                          f.id,
                                          currentStepIndex,
                                          f.component,
                                          "",
                                          f.confirmBeforeClear,
                                          true,"","",isAuto
                                        )
                                        : onSelectedValue(
                                          val,
                                          f.id,
                                          currentStepIndex,
                                          f.component,
                                          false,
                                          false,
                                          "",
                                          "",
                                          isDep,isAuto
                                        )
                                    }
                                  }
                                  }
                                  onAddMember={() =>
                                    onAddMember(currentStepIndex, f.id)
                                  }
                                  onKeyPressMember={(val, id) =>
                                    update(val, id, f.id, currentStepIndex, f.component)
                                  }
                                  addressValidation={(val, id) =>
                                    onBlurAddressValidation(val, id, currentStepIndex, addressValidation)
                                  }
                                  customControlOnChange={(val, id,comp,isAuto) => {
                                    customControlOnChange(
                                      val,
                                      f.id,
                                      currentStepIndex,
                                      f.component,"","",isAuto
                                    );
                                  }}
                                  onChangeSelectedMelissaData={(val, id) =>
                                    onChangeSelectedMelissaData(val, f.id, currentStepIndex, f.component)
                                  }
                                />
                                {f.addressValidData && f.addressValidData.length > 0 && showCustomStatus ? <CustomModal
                                  paragraph=""
                                  title={templateContent.addressHeader}
                                  onHide={() => {
                                    onCustomModalClose(f.id, currentStepIndex)
                                  }}
                                  onModalButtonClick={() => {
                                    onChangedDataMap(f.id, currentStepIndex)
                                  }}
                                  data={f && f.addressValidData}
                                  onChange={(e) => {
                                    onChangeMapSelectedData(e, f.id, currentStepIndex, onChangeSelectedMelissaData)
                                  }}
                                  show={showCustomStatus}
                                  primaryButton={{
                                    id: '',
                                    href: '#',
                                    text: templateContent.addressOk,
                                    target: '_blank'
                                  }}
                                  secondaryButton={null}
                                  closeLink={{
                                    image_url: "/src/resources/images/modal_close.png",
                                    altText: "close",
                                    title: ""
                                  }}
                                />
                                  : ""}

                                {f.memDepModal ? <CustomModal
                                  paragraph=""
                                  title={getModuleToShowMsg(currentModule)}
                                  onHide={() => {
                                    memObj.component === "radio" ?
                                      update(memObj.id, memObj.fId, memObj.currentStepIndex, memObj.component, memObj.validations, memObj.val, false, false, true)
                                      : onSelectedValue(
                                        memObj.val,
                                        memObj.fId,
                                        memObj.currentStepIndex,
                                        memObj.component,
                                        "", false, false, true
                                      )
                                  }}
                                  onModalButtonClick={(e) => {
                                    memObj.component === "radio" ?
                                      update(memObj.id, memObj.fId, memObj.currentStepIndex, memObj.component, memObj.validations, memObj.val, false, false)
                                      : onSelectedValue(
                                        memObj.val,
                                        memObj.fId,
                                        memObj.currentStepIndex,
                                        memObj.component,
                                        "", false, false
                                      )
                                  }}
                                  primaryButton={{
                                    id: '',
                                    href: '#',
                                    text: templateContent.yes_txt,
                                    target: '_blank',

                                  }}
                                  customSecondaryButton={true}
                                  show={f.memDepModal}
                                  secondaryButton={{
                                    id: '',
                                    href: '#',
                                    text: templateContent.no_txt,
                                    target: '_blank'
                                  }}
                                  onSecondaryButtonClick={() => {
                                    memObj.component === "radio" ?
                                      update(memObj.id, memObj.fId, memObj.currentStepIndex, memObj.component, memObj.validations, memObj.val, false, false, true)
                                      : onSelectedValue(
                                        memObj.val,
                                        memObj.fId,
                                        memObj.currentStepIndex,
                                        memObj.component,
                                        "", false, false, true
                                      )
                                  }}
                                  closeLink={{
                                    image_url: "/src/resources/images/modal_close.png",
                                    altText: "close",
                                    title: ""
                                  }}
                                /> : ""}
                                
                              

                              </Col>
                            ))}

                          </Row>
                        )}

                </div>

              </FormSection>

            </div>

          ),

            allStepData.includes(currentStepIndex) ? allStepData : allStepData.push(currentStepIndex)

          )

        }

      </WizardContext.Consumer>

    </div>
  );
}
export default FormGenerator;
