import React, { useState } from "react";
import { FormSection, Field } from "redux-form";
import { Row, Col } from "react-bootstrap";
import { WizardContext } from "./appealContextProvider";
import { renderReactParser } from "../wizard/customControl";
import TextBox from "../../components/controls/appeal_input";
import Radio from "../../components/controls/radio";
import Select from "../../components/controls/select";
import CheckBoxGroup from "../../components/customComponents/meAndMyHouseHold/multiSelectCheckbox/checkboxGroup";
import AddMore from "../../components/customComponents/meAndMyHouseHold/addMore/addMore";
import JSONSteps from "./appealJSONSteps";
import CustomModal from "../../components/modal/customModal";
import { getLangCdTxtJson } from "../wizard/moduleLevelJSONs/pageTemplateJson";
import SummaryTable from "../../components/customComponents/meAndMyHouseHold/summary/summaryTable";
import DEV_CONFIG from '../../config/config.dev';
import CheckBoxList from "../../components/controls/checkbokList";
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';

const stringToComponentMapper = {
  input: TextBox,
  radio: Radio,
  select: Select,
  checkBoxGroup: CheckBoxGroup,
  addMore: AddMore,
  checkBoxList: CheckBoxList
};

let allStepData = [];
var showCustomStatus = false;


const onBlurAddressValidation = (val, id, currentStepIndex, addressValidation) => {
  if (DEV_CONFIG && DEV_CONFIG.disableMelissa)
    return;
  addressValidation(val, id, currentStepIndex);
  showCustomStatus = true;
}

const onChangeMapSelectedData = (e, id, currentStepIndex, callback) => {
  callback(e, id, currentStepIndex)
}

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
    padding: '10px'
  },
}));

function BootstrapTooltip(props) {
  const classes = useStylesBootstrap();

  return <Tooltip arrow style={{ cursor: "pointer" }} classes={classes} {...props} />;
}

const AppealFormGenerator = () => {
  var templateContent = getLangCdTxtJson();


  return (
    <div>
      <WizardContext.Consumer>
        {({
          members,
          minorMembers,
          currentStepIndex,
          goToStep,
          update,
          onblur,
          keyupdate,
          removebuttonCC,
          onAddMember,
          onSelectedValue,
          customControlOnChange,
          addressValidation,
          onChangeSelectedMelissaData,
          onCustomModalClose,
          onChangedDataMap,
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
                      {s.DisplayHHMemberName ? <div>{s.text + " " + s.consumerDisplayName}</div> : <div>{renderReactParser(s.text)}{s.stepHedaerReuired ? <span style={{ color: "#c92500" }}> * </span> :""}{s.tooltipRequired && s.tooltipRequired.required && s.tooltipRequired.tooltipDisplayOnStepHeader ? (<BootstrapTooltip title={s.tooltipRequired.message} placement="bottom" enterTouchDelay={0}><img className={s.tooltipRequired.toolTipImageClass} src="/src/resources/images/info_icon.png" alt="info" /></BootstrapTooltip>) : null}</div>}
                      {JSONSteps.steps.map((stp, index) =>
                        index === currentStepIndex ?
                          stp.name === "summary" ?
                            //s.map((sec) =>
                            (<div>{s.fieldTitle ? (
                              <div className="col-md-12">
                                <div className="page-section-head d-flex justify-content-between">
                                  <span className="head-label" style={{ "width": "80%" }}>{s.fieldTitle ? s.fieldTitle.split('+')[0] : null}</span>
                                  {s.hasNoEdit ? null : <div id={s.sectionId} style={{ "cursor": "pointer" }} onClick={goToStep((s.fieldTitle ? parseInt((s.fieldTitle.split('+')[1]), 10) : null), true, null, s.sectionId, true/* this parameter has been added to stop the save call while clicking on edit */)}>
                                    <span><img src="/src/resources/images/summary_edit.png" width="18px" height="16px" alt={''} /></span>
                                    <span style={{ "float": "right", "color": "#00665A", "margin": "0 0 0 5px" }}>{templateContent.summaryEdit}</span>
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
                    </div>) : (
                      <Row className={s.styleName && s.styleName !== "" ? s.styleName : "customContainer"}>
                        {s.fields.map((f, fIndex) => (
                          <Col style={{ display: !f.ShouldNotBeRendered ? "block" : "none" }} md={f.style && f.style.colWidth} className={f.style && f.style.class + " frmwrk_field_mrgn"} key={f.name}>

                            <Field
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
                              caption={f.caption || ""}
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
                              multiline={f.mutiline || false}
                              rows={f.rows | ""}
                              textAreaPlaceholder={f.textAreaPlaceholder || false}
                              onChange={(val, id) => {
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
                              onSelectCheckbox={(val, id, isDep, isAuto) => {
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
                                      true, "", "", isAuto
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
                                      isDep, isAuto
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
                              customControlOnChange={(val, id, comp, isAuto) => {
                                customControlOnChange(
                                  val,
                                  f.id,
                                  currentStepIndex,
                                  f.component, "", "", isAuto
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
export default AppealFormGenerator;
