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
export default class AccordionsSummary extends React.Component {
  constructor(props) {
    super(props);
    this.errors = "";
    this.state = {
      expanded: '',
     };
  }
  onhandleChange(id) {
    this.props.onAccordionChange(id)
    this.setState({ expanded: id });
  }


  onChangeMapSelectedData = (e, id, currentStepIndex, callback) => {
    callback(e, id, currentStepIndex)
  }


  render() {
    const {
      fields,
      section
    } = this.props;
    var templateContent = getLangCdTxtJson();
    return (
     !section.ShouldNotBeRendered ?
      <FormGroup >

        <Accordion
          square
          expanded={section.isNotCollapsed? section.isNotCollapsed : false} 
          onChange={e => this.onhandleChange(section.id)}
          className="accordion_bg"
        >
          <AccordionSummary className="accordion-header"
            expandIcon={section.isNotCollapsed ? <RemoveCircle/> : <AddCircle />}
            aria-controls="panel1a-content"
            id="panel1a-header"
          >{section.accordionName}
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
              <Row className="customContainer dynamic-cust-top-mrgn">
               { section.fields.map((f,i)=>{
              return (<div className="container-border" key={i}>{
                    f.subFields.map((sf, fIndex) => (

                        <Col style={{ display:!sf.ShouldNotBeRendered ? "block" : "none" }} className={sf.style.class} md={sf.style && sf.style.colWidth} key={fIndex}>
                        {sf.subFieldHeader ? <FormLabel htmlFor={sf.subFieldHeader} className="label-design">{sf.subFieldHeader}{" - " +(f.member ? f.member.personFullName : "")}
                        </FormLabel> : 
                          <Field
                            members={members}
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
                            section={section}
                            onClick={(val, id) => {
                              sf.name === "addMember" ?
                              onAddMember(currentStepIndex, f.id) : removebuttonCC(
                                val,
                                f.id,
                                currentStepIndex,
                                f.component,
                                fIndex
                              )
                            }
                            }
                            onChange={(val, id) =>
                              updateSubFields(id, f.id, currentStepIndex, sf.component, sf.id,val,sf.validations)
                            }
                            onBlur = {(val, id) => 
                              onsubfieldsblur(id, f.id, currentStepIndex, sf.component,sf.id,val,sf.validations)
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
                                sf.component, f.id
                              )
                            }
                            customControlOnChange ={(val,id,comp,isAuto)=>this.props.customControlOnChange(val,sf.id,sf.component,isAuto,f.id,f.component)}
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
    
                      ))
              }
                </div>)
              })  
            } </Row>           
              
              }
  
            </WizardContext.Consumer>
          </AccordionDetails>
        </Accordion>
        <br/>
      </FormGroup>
    
    :<div></div>);
  }
}
