import React from "react";
import FormGroup from '@material-ui/core/FormGroup';
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import Button from '@material-ui/core/Button';
import Input from '@material-ui/core/Input';
import { Select, MenuItem } from '@material-ui/core';
import getValidationState from "../../../controls/getValidationState";

import "../../../componentStyle.css";
import { subscribe } from "../../../../containers/wizard/pubSub";
import { getHHNativeBasedOnLang } from '../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON';
var HouseHoldMemberNativeDict = {};
export default class HouseHoldMemberNative extends React.Component {
  constructor(props) {
    super(props);
	HouseHoldMemberNativeDict[this.props.id] = this;
	this.name = "americanIndianOrAlaskanNativeInfoSection";
    this.errors = "";
    this.state = {
      fullName: props.ivalue && props.ivalue.fullName && props.ivalue.fullName !== "" ? props.ivalue.fullName : props.members[0].value,
      federallyRecognizedTribe:
        props.ivalue && props.ivalue.federallyRecognizedTribe,
      federallyRecognizedTribeNumber:
        props.ivalue && props.ivalue.federallyRecognizedTribeNumber,
      personNameIndex: 1,
      fullNameError: "",
      federallyRecognizedTribeError: "",
      federallyRecognizedTribeNumberError: "",
    };
    this.mockHouseHoldMemberNative = getHHNativeBasedOnLang();
     const unsubscribe = subscribe("on next", data => {

		var count = 0;
		
		if(data[0].includes(this.name)) {
				
		   var instance = HouseHoldMemberNativeDict[this.props.id];
		   var validations = this.mockHouseHoldMemberNative.validations;
		
		   
		   
		   var keys = Object.keys(instance.state);
		   
		   keys.forEach((key) => {
			   if(!key.includes("Error")){
				   
				   if(instance.state[key] === "" || !instance.state[key]){
					   	instance.setState({[key + "Error"] : validations[0][key + "Error"]})
					   count++;
				   }
			   }
		   })

				
		}
		
		

        if (count > 0) {
        data[1](true)
      } else {
        data[1](false)
      }

    })
  }
  componentDidMount() {
    this.props.customControlOnChange(this.state, this.props.id);
  }

  onHouseHoldMembernativeChange = e => {
    if (e.target.type === "select-one") {
      var personNameIndex =
        this.props &&
        this.props.members &&
        this.props.members[e.target.selectedIndex].personNameIndex;
      this.setState({ personNameIndex: personNameIndex });
    }
    this.setState(
      {
        [e.target.name]: e.target.value
      },
      () => {
        //this.props.onSelectCheckbox(this.state, this.props.id);
        this.props.customControlOnChange(this.state, this.props.id);
      }
    );
	
	 if (e.target.type === "select-one") {
      var personNameIndex =
        this.props &&
        this.props.members &&
        this.props.members[e.target.selectedIndex].personNameIndex;
      this.setState({ personNameIndex: personNameIndex });
    }
    this.mockHouseHoldMemberNative.validations && this.mockHouseHoldMemberNative.validations.forEach((validateRule) => {
      if (validateRule.validation === 'IsMandatory') {
        for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
          if (e.target.value === "" || e.target.value === "") {
            if (e.target.name + "Error" === msgkey) {
              this.setState({ [e.target.name + "Error"]: msgvalue });
            }
          } else {
            this.setState({ [e.target.name + "Error"]: "" });
          }
        }
      }
    })
  };

  onBlurHouseHoldMembernative = e => {
    if (e.target.type === "select-one") {
      var personNameIndex =
        this.props &&
        this.props.members &&
        this.props.members[e.target.selectedIndex].personNameIndex;
      this.setState({ personNameIndex: personNameIndex });
    }
    this.mockHouseHoldMemberNative.validations && this.mockHouseHoldMemberNative.validations.forEach((validateRule) => {
      if (validateRule.validation === 'IsMandatory') {
        for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
          if (e.target.value === "" || e.target.value === "") {
            if (e.target.name + "Error" === msgkey) {
              this.setState({ [e.target.name + "Error"]: msgvalue });
            }
          } else {
            this.setState({ [e.target.name + "Error"]: "" });
          }
        }
      }
    })
  };

  render() {
    const {
      meta,
      onRemoveCC,
      ivalue,
      onAddMember
    } = this.props;
    this.mockHouseHoldMemberNative = getHHNativeBasedOnLang();

    if (ivalue) {
      if (ivalue.fullName === null || ivalue.fullName === "") {
        var fullNameError = ivalue.fullNameError
      }
      if (ivalue.federallyRecognizedTribeError === null || ivalue.federallyRecognizedTribeError === "") {
        var federallyRecognizedTribeError = ivalue.federallyRecognizedTribeError
      }
      if (ivalue.federallyRecognizedTribeNumberError === null || ivalue.federallyRecognizedTribeNumberError === "") {
        var federallyRecognizedTribeNumberError = ivalue.federallyRecognizedTribeNumberError
      }
    }
    return (
      <FormGroup validationState={getValidationState(meta)}>
        <div className=" guardianOuterContainer">
          <div className="">
            <div className="row mb-2  cust-mrgn">
              <div className="col-md-12 cust-mrgn-t ">
                <FormControl fullWidth className="cust-mui" >
                  <InputLabel htmlFor={this.props.id + "-0"}>{this.mockHouseHoldMemberNative.houseHoldLabel}</InputLabel>
                  <Select
                    inputProps={{
                      id: this.props.id + "-0"
                    }}
                    name="fullName"
                    onChange={e => this.onHouseHoldMembernativeChange(e)}
                    onBlur={e => this.onBlurHouseHoldMembernative(e)}
                    value={this.state.fullName}
                  >
                    
                    {this.props &&
                      this.props.members &&
                      this.props.members.map(member => (
                        <MenuItem value={member.value}>{member.value}</MenuItem>
                      ))}
                  </Select>
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {this.state.fullNameError === "" ? fullNameError : this.state.fullNameError}
                  </span>
                </div>
                <div className="household-sec-container">
                  <FormControl fullWidth className="cust-mui">
                    <InputLabel htmlFor={this.props.id + "-1"}>{this.mockHouseHoldMemberNative.federallytribeLabel}</InputLabel>
                    <Select
                      inputProps={{
                        id: this.props.id + "-1"
                      }}
                      name="federallyRecognizedTribe"
                      onChange={e => this.onHouseHoldMembernativeChange(e)}
                      onBlur={e => this.onBlurHouseHoldMembernative(e)}
                      value={this.state.federallyRecognizedTribe}
                    >
                      {this.mockHouseHoldMemberNative &&
                        this.mockHouseHoldMemberNative.federallyTribeBelongs &&
                        this.mockHouseHoldMemberNative.federallyTribeBelongs.map(tribe => (
                          <MenuItem value={tribe.value}>{tribe.value}</MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                  <div className="errormessage_customcontrol">
                    <span style={{ color: "#c92500", fontSize: "10px" }}>
                      {this.state.federallyRecognizedTribeError === "" ? federallyRecognizedTribeError : this.state.federallyRecognizedTribeError}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="row mb-2  cust-mrgn">
              <div className="col-md-12 cust-mrgn-t ">
                <div className="hoh-thid-container">
                  <FormControl fullWidth className="cust-mui">
                    <InputLabel htmlFor={this.props.id + "-2"}>{this.mockHouseHoldMemberNative.federallytribeNumberLabel}</InputLabel>
                    <Input
                      id={this.props.id + "-2"}
                      name="federallyRecognizedTribeNumber"
                      placeholder=""
                      // class="custom-Text-field form-control"
                      onChange={e => this.onHouseHoldMembernativeChange(e)}
                      onBlur={e => this.onBlurHouseHoldMembernative(e)}
                      value={this.state.federallyRecognizedTribeNumber}
                    />
                  </FormControl>
                  <div className="errormessage_customcontrol">
                    <span style={{ color: "#c92500", fontSize: "10px" }}>
                      {this.state.federallyRecognizedTribeNumberError === "" ? federallyRecognizedTribeNumberError : this.state.federallyRecognizedTribeNumberError}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="member-outside-Button">
            <div className="addButton">
              <Button variant="contained" className="ccAddRmvButton" onClick={onAddMember}>
                {this.mockHouseHoldMemberNative.addMemberLabel}
              </Button>
            </div>
            <div className="removeButton">
              <Button variant="contained" onClick={onRemoveCC}
                className={
                  this.props.fields.length == 1 ? "disabledButton ccAddRmvButton" : "ccAddRmvButton"
                }
                disabled={this.props.fields.length == 1 ? true : false}>
                {this.mockHouseHoldMemberNative.removeMemberLabel}
              </Button>
            </div>
          </div>
        </div>
      </FormGroup>
    );
  }
}


