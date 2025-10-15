import React from "react";
import { Row, Col } from "react-bootstrap";
import { Field } from "redux-form";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AddCircle from "@material-ui/icons/AddCircle";
import { RemoveCircle } from "@material-ui/icons";
import { FormLabel } from "react-bootstrap";
import FormGroup from '@material-ui/core/FormGroup';

import TextBox from "../../components/controls/input";
import Radio from "../../components/controls/radio";
import Select from "../../components/controls/select";
import CheckBoxGroup from "../../components/customComponents/meAndMyHouseHold/multiSelectCheckbox/checkboxGroup";
import { WizardContext } from "./contextProvider";
import CustomModal from "../../components/modal/customModal";
import {getLangCdTxtJson} from "./moduleLevelJSONs/pageTemplateJson";
import OwnerInformation from "../../components/customComponents/resource/ownerInformation";
import CheckBoxList from "../../components/controls/checkbokList";

import "../../components/componentStyle.css";
const stringToComponentMapper = {
  input: TextBox,
  radio: Radio,
  select: Select,
  checkBoxGroup: CheckBoxGroup,
  ownerInfo:OwnerInformation,
  checkBoxList:CheckBoxList
};
export default class Accordions extends React.Component {
  constructor(props) {
    super(props);
    this.errors = "";
    this.state = {
      //open: true,
      expanded: '',
      //tabOpen: window.innerWidth < 1024 && window.innerWidth >= 768,
      //mobileOpen: window.innerWidth <= 768
     };
  }
  onhandleChange(id) {
    this.props.onAccordionChange(id)
    this.setState({ expanded: id });
  }

  // onhandleChange() {
  //   this.setState({ open: !this.state.open });
  // }

  onChangeMapSelectedData = (e, id, currentStepIndex, callback) => {
    callback(e, id, currentStepIndex)
  }


  render() {
    const {
      subFields,
      fields,
      section
    } = this.props;
    var templateContent = getLangCdTxtJson();
    return (
     !section.ShouldNotBeRendered ?
      <FormGroup >

        <Accordion
          square
          //expanded={this.state.expanded? this.state.expanded === fields.id : fields.isNotCollapsed? fields.isNotCollapsed : false} 
          expanded={fields.isNotCollapsed? fields.isNotCollapsed : false} 
          
          onChange={e => this.onhandleChange(fields.id)}
          //  expanded={this.state.open}
          //  onChange={e => this.onhandleChange()}
          className="accordion_bg"
        >
          <AccordionSummary className="accordion-header"
            expandIcon={fields.isNotCollapsed ? <RemoveCircle/> : <AddCircle />}
            aria-controls="panel1a-content"
            id="panel1a-header"
          >{fields.accordionName} {/* need to make it dynamic from json */}
        </AccordionSummary>
          <AccordionDetails>
            <WizardContext.Consumer>
              {({
                members,
                currentStepIndex,
                removebuttonCC,
                onAddMember,
                updateSubFields,
                onsubfieldsblur,
                onCustomModalClose,
                onChangedDataMap,
                onChangeSelectedMelissaData
              }) =>
                <Row className="customContainer dynamic-cust-top-mrgn">{
                  subFields.map((sf, fIndex) => (
                    
                    <Col style={{ display:!sf.ShouldNotBeRendered ? "block" : "none" }} className={sf.style.class} md={sf.style && sf.style.colWidth} key={sf.name}>
                    {sf.subFieldHeader ? <FormLabel for={sf.subFieldHeader} className="label-design">{sf.subFieldHeader}
                    </FormLabel> : 
                      <Field
                        members={members}
                        section={section}
                        name={sf.name}
                        id={sf.id}
                        key={sf.id}
                        ivalue={sf.currentValue}
                        type={sf.type || ""}
                        style={(sf.style && sf.style.class) || ""}
                        options={sf.options || ""}
                        component={stringToComponentMapper[sf.component]}
                        label={sf.caption || ""}
                        required={sf.required}
                        placeholder={sf.placeholder || ""}
                        currentStepIndex={currentStepIndex}
                        addressValidationRequired={sf.addressValidationRequired}
                        addressValidData={sf.addressValidData}
                        maxlength={sf.maxLength}
                        errorMessage={sf.errorMessage}
                        tooltipRequired={sf.tooltipRequired}
                        dollarSymbolRequired={sf.dollarSymbolRequired}
                        validations={sf.validations}
                        disabled = {sf.disabled}
                        customAttributes = {sf.customAttributes}
                        caption={sf.caption}                       
                        onClick={(val, id) => {
                          sf.name === "addMember" ?
                          onAddMember(currentStepIndex, fields.id) : removebuttonCC(
                            val,
                            fields.id,
                            currentStepIndex,
                            fields.component,
                            fIndex
                          )
                        }
                        }
                        onChange={(val, id) =>
                          updateSubFields(id, fields.id, currentStepIndex, sf.component, sf.id,val,sf.validations)
                        }
                        onBlur = {(val, id) => 
                          onsubfieldsblur(id, fields.id, currentStepIndex, sf.component,sf.id,val,sf.validations)
                        }
                        fIndex={fIndex}
                        addressValidation={(val, id) =>
                          this.props.onBlurSubFieldMelissa(val, id,currentStepIndex)
                        }
                        onChangeSelectedMelissaData={(val, id) =>
                          onChangeSelectedMelissaData(val, f.id, currentStepIndex, f.component)
                        }
                        onSelectCheckbox={(val, id,isDep,isAuto) =>
                          this.props.onSelectedValue(
                            val,
                            sf.id,
                            sf.component,"","","","","","",isAuto
                          )
                        }
                        customControlOnChange ={(val,id,comp,isAuto)=>this.props.customControlOnChange(val,sf.id,sf.component,"","","",isAuto)}
                      />
                    }
                      {sf.addressValidData && sf.addressValidData.length > 0  ?  <CustomModal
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
                                this.onChangeMapSelectedData(e, sf.id, currentStepIndex, onChangeSelectedMelissaData)
                              }}
                              show={true}
                              primaryButton= {{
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
                            :""}
                    </Col>

                  ))}
                </Row>
              }
            </WizardContext.Consumer>
          </AccordionDetails>
        </Accordion>
        <br/>
      </FormGroup>
    
    :<div></div>);
  }
}
