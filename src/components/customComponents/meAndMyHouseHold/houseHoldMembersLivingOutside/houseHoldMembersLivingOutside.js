import React from "react";
import FormGroup from '@material-ui/core/FormGroup';
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import Button from '@material-ui/core/Button';
import Input from '@material-ui/core/Input';
import { Select, MenuItem } from '@material-ui/core';
import Radio from '@material-ui/core/Radio';
import FormLabel from '@material-ui/core/FormLabel';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import RadioGroup from '@material-ui/core/RadioGroup';
import { subscribe } from "../../../../containers/wizard/pubSub";
import "./houseHoldMembersLivingOutside.css";
import { getHouseHoldMemberLivingOutsideBasedOnLang } from '../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON';
var HouseHoldMembersLivingOutsideDict = {};
class HouseHoldMembersLivingOutside extends React.Component {
  constructor(props) {
    super(props);
	HouseHoldMembersLivingOutsideDict[this.props.id] = this;
    this.name = "outsideLivingHouseholdMembersSection";
    this.state = {
      outsideLivingHouseholdMembersFullName: props.ivalue && props.ivalue.outsideLivingHouseholdMembersFullName,
      householdMemberAddressLine1: props.ivalue && props.ivalue.householdMemberAddressLine1,
      householdMemberAddressLine2: props.ivalue && props.ivalue.householdMemberAddressLine2,
      householdMemberCity: props.ivalue && props.ivalue.householdMemberCity,
      householdMemberState: props.ivalue && props.ivalue.householdMemberState,
      householdMemberZipCode: props.ivalue && props.ivalue.householdMemberZipCode,
      householdMemberCounty: props.ivalue && props.ivalue.householdMemberCounty,
      outsideLivingHouseholdMembersFullNameError: "",
      householdMemberAddressLine1Error: "",
      householdMemberAddressLine2Error: "",
      householdMemberCityError: "",
      householdMemberStateError: "",
      householdMemberZipCodeError: "",
      householdMemberCountyError: ""
    };
    this.mockHouseHoldMemberLivingOutside = getHouseHoldMemberLivingOutsideBasedOnLang();
      const unsubscribe = subscribe("on next", data => {

		
		 var count = 0;
		
		if(data[0].includes(this.name)) {
			
				
		   var instance = HouseHoldMembersLivingOutsideDict[this.props.id];
		   var validations = this.mockHouseHoldMemberLivingOutside.validations;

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

  onMembersLivingOutsideChange = e => {
    if (e.target.type == "radio") {
      var targetName = e.target.name.split("_")[0];
      this.setState(
        {
          [targetName]: e.target.value
        },
        () => {
          this.props.customControlOnChange(this.state, this.props.id);
        }
      );
      //item[0]["obj"][targetName] = e.target.value;
    } else {
      this.setState(
        {
          [e.target.name]: e.target.value
        },
        () => {
          this.props.customControlOnChange(this.state, this.props.id);
        }
      );
    }
	
	  if (e.target.type == "radio") {
      var targetName = e.target.name.split("_")[0];
      this.mockHouseHoldMemberLivingOutside.validations && this.mockHouseHoldMemberLivingOutside.validations.forEach((validateRule) => {
        if (validateRule.validation === 'IsMandatory') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            if (e.target.value === "" || e.target.value === null) {
              if (targetName + "Error" === msgkey) {
                this.setState({ [targetName + "Error"]: msgvalue });
              }
            } else {
              this.setState({ [targetName + "Error"]: "" });
            }
          }
        }
      })
      //item[0]["obj"][targetName] = e.target.value;
    } else {
      this.mockHouseHoldMemberLivingOutside.validations && this.mockHouseHoldMemberLivingOutside.validations.forEach((validateRule) => {
        if (validateRule.validation === 'IsMandatory') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            if (e.target.value === "" || e.target.value === null) {
              if (e.target.name + "Error" === msgkey) {
                this.setState({ [e.target.name + "Error"]: msgvalue });
              }
            } else {
              this.setState({ [e.target.name + "Error"]: "" });
            }
          }
        }
        if (validateRule.validation === 'CheckRegex') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            var filter = new RegExp(validateRule.validateRule);
            if (!filter.test(e.target.value)) {
              if (e.target.name + "Error" === msgkey) {
                this.setState({ [e.target.name + "Error"]: msgvalue });
              }
            } else {
              this.setState({ [e.target.name + "Error"]: "" });
            }

          }

        }
      })
    }
  };

  onBlurMembersLivingOutside = e => {
    if (e.target.type == "radio") {
      var targetName = e.target.name.split("_")[0];
      this.mockHouseHoldMemberLivingOutside.validations && this.mockHouseHoldMemberLivingOutside.validations.forEach((validateRule) => {
        if (validateRule.validation === 'IsMandatory') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            if (e.target.value === "" || e.target.value === null) {
              if (targetName + "Error" === msgkey) {
                this.setState({ [targetName + "Error"]: msgvalue });
              }
            } else {
              this.setState({ [targetName + "Error"]: "" });
            }
          }
        }
      })
      //item[0]["obj"][targetName] = e.target.value;
    } else {
      this.mockHouseHoldMemberLivingOutside.validations && this.mockHouseHoldMemberLivingOutside.validations.forEach((validateRule) => {
        if (validateRule.validation === 'IsMandatory') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            if (e.target.value === "" || e.target.value === null) {
              if (e.target.name + "Error" === msgkey) {
                this.setState({ [e.target.name + "Error"]: msgvalue });
              }
            } else {
              this.setState({ [e.target.name + "Error"]: "" });
            }
          }
        }
        if (validateRule.validation === 'CheckRegex') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            var filter = new RegExp(validateRule.validateRule);
            if (!filter.test(e.target.value)) {
              if (e.target.name + "Error" === msgkey) {
                this.setState({ [e.target.name + "Error"]: msgvalue });
              }
            } else {
              this.setState({ [e.target.name + "Error"]: "" });
            }

          }

        }
      })
    }
  };

  componentDidMount() {
    //console.log(this.props.id);
    this.props.customControlOnChange(this.state, this.props.id);
  }

  render() {
    const {
      ivalue
    } = this.props;
    this.mockHouseHoldMemberLivingOutside = getHouseHoldMemberLivingOutsideBasedOnLang();

    if (ivalue) {
      if (ivalue.outsideLivingHouseholdMembersFullName === null || ivalue.outsideLivingHouseholdMembersFullName === "") {
        var outsideLivingHouseholdMembersFullNameError = ivalue.outsideLivingHouseholdMembersFullNameError
      }
      if (ivalue.householdMemberAddressLine1 === null || ivalue.householdMemberAddressLine1 === "") {
        var householdMemberAddressLine1Error = ivalue.householdMemberAddressLine1Error
      }
      if (ivalue.householdMemberAddressLine2 === null || ivalue.householdMemberAddressLine2 === "") {
        var householdMemberAddressLine2Error = ivalue.householdMemberAddressLine2Error
      }
      if (ivalue.householdMemberCity === null || ivalue.householdMemberCity === "") {
        var householdMemberCityError = ivalue.householdMemberCityError
      }
      if (ivalue.householdMemberState === null || ivalue.householdMemberState === "") {
        var householdMemberStateError = ivalue.householdMemberStateError
      }
      if (ivalue.householdMemberZipCode === null || ivalue.householdMemberZipCode === "") {
        var householdMemberZipCodeError = ivalue.householdMemberZipCodeError
      }
      if (ivalue.householdMemberCounty === null || ivalue.householdMemberCounty === "") {
        var householdMemberCountyError = ivalue.householdMemberCountyError
      }
    }
    return (
      <div>
      <div className= "header-bg mb-4"> { this.mockHouseHoldMemberLivingOutside.livingOutsideHeading} </div>
      <FormGroup>
        <div className="guardianOuterContainer">
          <div>
            <div className="row mb-2  cust-mrgn">
              <div className="col-md-12 cust-mrgn-t ">
                <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-0"}>{this.mockHouseHoldMemberLivingOutside.houseHoldMembersLabel}</InputLabel>
                  <Select
                    inputProps={{
                      id: this.props.id + "-0",
                    }}
                    name="outsideLivingHouseholdMembersFullName"
                    onChange={e => this.onMembersLivingOutsideChange(e)}
                    onBlur={e => this.onBlurMembersLivingOutside(e)}
                    value={this.state.outsideLivingHouseholdMembersFullName}
                  >
                   
                    {this.props &&
                      this.props.members &&
                      this.props.members.map(member => (
                        <MenuItem value={member.value} >{member.value}</MenuItem>
                      ))}
                  </Select>
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                        {this.state.outsideLivingHouseholdMembersFullNameError == ""? outsideLivingHouseholdMembersFullNameError: this.state.outsideLivingHouseholdMembersFullNameError}
                  </span>
                </div>
              </div>
            </div>
            <div><label className="label-design">{this.mockHouseHoldMemberLivingOutside.homeAddressLabel}</label></div>
            <div className="row mb-2">
              <div className="col-md-6  cust-mrgn-t">
                <FormControl fullwidth className="cust-mui" >
                  <InputLabel htmlFor={this.props.id + "-1"}>
                    {this.mockHouseHoldMemberLivingOutside.addressLine1Label}
                    <span style={{ color: "#c92500" }}>*</span>
                  </InputLabel>
                  <Input
                    id={this.props.id + "-1"}
                    name="householdMemberAddressLine1"
                    placeholder=""
                    onChange={e => this.onMembersLivingOutsideChange(e)}
                    onBlur={e => this.onBlurMembersLivingOutside(e)}
                    value={this.state.householdMemberAddressLine1}
                  />
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {this.state.householdMemberAddressLine1Error == ""? householdMemberAddressLine1Error: this.state.householdMemberAddressLine1Error}
                  </span>
                </div>
              </div>
              <div className="col-md-6 cust-mrgn-b">
              <FormControl fullwidth className="cust-mui" >
                <InputLabel htmlFor={this.props.id + "-2"}>
                  {this.mockHouseHoldMemberLivingOutside.addressLine2Label}
                  <span style={{ color: "#c92500" }}>*</span>
                </InputLabel>
                <Input
                  id={this.props.id + "-2"}
                  name="householdMemberAddressLine2"
                  placeholder=""
                  onChange={e => this.onMembersLivingOutsideChange(e)}
                  onBlur={e => this.onBlurMembersLivingOutside(e)}
                  value={this.state.householdMemberAddressLine2}
                />
              </FormControl>
              <div className="errormessage_customcontrol">
                <span style={{ color: "#c92500", fontSize: "10px" }}>
                {this.state.householdMemberAddressLine2Error == ""? householdMemberAddressLine2Error: this.state.householdMemberAddressLine2Error}
                </span>
              </div>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-6  cust-mrgn-t">
                <FormControl fullwidth className="cust-mui" >
                  <InputLabel htmlFor={this.props.id + "-3"}>
                    {this.mockHouseHoldMemberLivingOutside.cityLabel}
                    <span style={{ color: "#c92500" }}>*</span>
                  </InputLabel>
                  <Input
                    id={this.props.id + "-3"}
                    name="householdMemberCity"
                    placeholder=""
                    onChange={e => this.onMembersLivingOutsideChange(e)}
                    onBlur={e => this.onBlurMembersLivingOutside(e)}
                    value={this.state.householdMemberCity}
                  />
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                  {this.state.householdMemberCityError == ""? householdMemberCityError: this.state.householdMemberCityError}
                  </span>
                </div>
              </div>
              <div className="col-md-6 cust-mrgn-b">
              <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-4"}>{this.mockHouseHoldMemberLivingOutside.stateLabel}</InputLabel>
                  <Select
                    inputProps={{
                      id: this.props.id + "-4"
                    }}
                    name="householdMemberState"
                    onChange={e => this.onMembersLivingOutsideChange(e)}
                    onBlur={e => this.onBlurMembersLivingOutside(e)}
                    value={this.state.householdMemberState}
                  >
                    
                    {this.mockHouseHoldMemberLivingOutside &&
                      this.mockHouseHoldMemberLivingOutside.stateOptions &&
                      this.mockHouseHoldMemberLivingOutside.stateOptions.map(({ value, title }, index) => (
                          <MenuItem value={value} key={`${value}_${index}`}>{title}</MenuItem>
                      ))}
                  </Select>
                </FormControl>
                <div className="errormessage_customcontrol">
                <span style={{ color: "#c92500", fontSize: "10px" }}>
                {this.state.householdMemberStateError == ""? householdMemberStateError: this.state.householdMemberStateError}
                </span>
              </div>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-6  cust-mrgn-t">
                <FormControl fullwidth className="cust-mui" >
                  <InputLabel htmlFor={this.props.id + "-5"}>
                    {this.mockHouseHoldMemberLivingOutside.zipcodeLabel}
                    <span style={{ color: "#c92500" }}>*</span>
                  </InputLabel>
                  <Input
                    id={this.props.id + "-5"}
                    name="householdMemberZipCode"
                    placeholder=""
                    onChange={e => this.onMembersLivingOutsideChange(e)}
                    onBlur={e => this.onBlurMembersLivingOutside(e)}
                    value={this.state.householdMemberZipCode}
                    inputProps={{maxLength:this.mockHouseHoldMemberLivingOutside.maxLength}}
                  />
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                  {this.state.householdMemberZipCodeError == ""? householdMemberZipCodeError: this.state.householdMemberZipCodeError}
                  </span>
                </div>
              </div>
              <div className="col-md-6 cust-mrgn-b">
              <FormControl fullwidth className="cust-mui" >
                  <InputLabel htmlFor={this.props.id + "-6"}>
                    {this.mockHouseHoldMemberLivingOutside.countryLabel}
                    <span style={{ color: "#c92500" }}>*</span>
                  </InputLabel>
                  <Input
                    id={this.props.id + "-6"}
                    name="householdMemberCounty"
                    placeholder=""
                    onChange={e => this.onMembersLivingOutsideChange(e)}
                    onBlur={e => this.onBlurMembersLivingOutside(e)}
                    value={this.state.householdMemberCounty}
                  />
                </FormControl>
                <div className="errormessage_customcontrol">
                <span style={{ color: "#c92500", fontSize: "10px" }}>
                {this.state.householdMemberCountyError == ""? householdMemberCountyError: this.state.householdMemberCountyError}
                </span>
              </div>
              </div>
            </div>
          </div>
          <div className="member-outside-Button">
            <div className="addButton">
              <Button variant="contained" className="ccAddRmvButton" onClick={this.props.onAddMember}>
                {this.mockHouseHoldMemberLivingOutside.addMemberLabel}
              </Button>
            </div>
            <div className="removeButton">
              <Button variant="contained" onClick={this.props.onRemoveCC}
                className={
                  this.props.fields.length == 1 ? "disabledButton ccAddRmvButton" : "ccAddRmvButton"
                }
                disabled={this.props.fields.length == 1 ? true : false}>
                {this.mockHouseHoldMemberLivingOutside.removeMemberLabel}
              </Button>
            </div>
          </div>
        </div>
      </FormGroup>
      </div>
    );
  }
}

export default HouseHoldMembersLivingOutside;


