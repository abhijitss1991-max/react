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
import "./guardianDetail.css";
import { getGurdianDetailsCCBasedOnLang } from '../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON';

var GuardianDetailsDict = {};
class GuardianDetails extends React.Component {
  constructor(props) {
    super(props);
	this.name = "outsideLivingParentInfoSection";
	GuardianDetailsDict[this.props.id] = this;
    this.state = {
      gender: props.ivalue && props.ivalue.gender,
      minorDependantFullName:
        props.ivalue && props.ivalue.minorDependantFullName,
      parentOrGuardianName: props.ivalue && props.ivalue.parentOrGuardianName,
      relationshipType: props.ivalue && props.ivalue.relationshipType,
      genderError: '',
      minorDependantFullNameError: '',
      parentOrGuardianNameError: '',
      relationshipTypeError: ''
    };
    this.mockGuardianDetails = getGurdianDetailsCCBasedOnLang();
	
	 const unsubscribe = subscribe("on next", data => {


		var count = 0;
		
	    if(data[0].includes(this.name)) {
		   var instance = GuardianDetailsDict[this.props.id];
		   var validations = this.mockGuardianDetails.validations;
		
		   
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

  onGuardianDetailChange = e => {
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
      this.mockGuardianDetails.validations && this.mockGuardianDetails.validations.forEach((validateRule) => {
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
    } else {
      this.mockGuardianDetails.validations && this.mockGuardianDetails.validations.forEach((validateRule) => {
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
      })
    }
  };

  onBlurGuardianDetail = e => {
    if (e.target.type == "radio") {
      var targetName = e.target.name.split("_")[0];
      this.mockGuardianDetails.validations && this.mockGuardianDetails.validations.forEach((validateRule) => {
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
    } else {
      this.mockGuardianDetails.validations && this.mockGuardianDetails.validations.forEach((validateRule) => {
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
    this.mockGuardianDetails = getGurdianDetailsCCBasedOnLang();

    if (ivalue) {
      if (ivalue.gender === null || ivalue.gender === "") {
        var genderError = ivalue.genderError
      }
      if (ivalue.minorDependantFullName === null || ivalue.minorDependantFullName === "") {
        var minorDependantFullNameError = ivalue.minorDependantFullNameError
      }
      if (ivalue.parentOrGuardianName === null || ivalue.parentOrGuardianName === "") {
        var parentOrGuardianNameError = ivalue.parentOrGuardianNameError
      }
      if (ivalue.relationshipType === null || ivalue.relationshipType === "") {
        var relationshipTypeError = ivalue.relationshipTypeError
      }
    }
    return (
      <div>
        <div className="header-bg mb-4"> {this.mockGuardianDetails.guardianHeading}  </div>
        <FormGroup>
          <div className="guardianOuterContainer">
            <div>
              <div className="row mb-2  cust-mrgn">
                <div className="col-md-12 cust-mrgn-t ">
                  <FormControl fullWidth className="cust-mui">
                    <InputLabel htmlFor={this.props.id + "-0"}>{this.mockGuardianDetails.guardianDetailsLabel}</InputLabel>
                    <Select
                      inputProps={{
                        id: this.props.id + "-0",
                      }}
                      name="minorDependantFullName"
                      onChange={e => this.onGuardianDetailChange(e)}
                      onBlur={e => this.onBlurGuardianDetail(e)}
                      value={this.state.minorDependantFullName}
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
                      {this.state.minorDependantFullNameError === "" ? minorDependantFullNameError : this.state.minorDependantFullNameError}
                    </span>
                  </div>
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-md-12 cust-mrgn-t">
                  <FormControl fullwidth className="cust-mui">
                    <InputLabel htmlFor={this.props.id + "-1"}>
                      {this.mockGuardianDetails.guardianNameLabel}
                      <span style={{ color: "#c92500" }}>*</span>
                    </InputLabel>

                    <Input
                      type="text"
                      name="parentOrGuardianName"
                      id={this.props.id + "-1"}
                      onChange={e => this.onGuardianDetailChange(e)}
                      onBlur={e => this.onBlurGuardianDetail(e)}
                      value={this.state.parentOrGuardianName}
                    />
                  </FormControl>
                  <div className="errormessage_customcontrol">
                    <span style={{ color: "#c92500", fontSize: "10px" }}>
                      {this.state.parentOrGuardianNameError === "" ? parentOrGuardianNameError : this.state.parentOrGuardianNameError}
                    </span>
                  </div>
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-md-6  cust-mrgn-t">
                  <FormControl fullwidth className="cust-mui" >
                    <InputLabel htmlFor={this.props.id + "-2"}>
                      {this.mockGuardianDetails.relationShipType}
                      <span style={{ color: "#c92500" }}>*</span>
                    </InputLabel>

                    <Select
                      inputProps={{
                        id: this.props.id + "-2",
                      }}
                      name="relationshipType"
                      onChange={e => this.onGuardianDetailChange(e)}
                      onBlur={e => this.onBlurGuardianDetail(e)}
                      value={this.state.relationshipType}
                    >
                  
         
                      {this.mockGuardianDetails &&
                        this.mockGuardianDetails.relationShipTypeOptions &&
                        this.mockGuardianDetails.relationShipTypeOptions.map(relationType => (
                          <MenuItem value={relationType.value}>{relationType.value}</MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                  <div className="errormessage_customcontrol">
                    <span style={{ color: "#c92500", fontSize: "10px" }}>
                      {this.state.relationshipTypeError === "" ? relationshipTypeError : this.state.relationshipTypeError}
                    </span>
                  </div>
                </div>

                {/* <label className="guardian-Label">
              Gender<span style={{ color: "red" }}>*</span>
            </label> */}
                <div className="col-md-6 cust-mrgn-b">

                  <FormLabel className="label-design">
                    {this.mockGuardianDetails.genderLabel}<span style={{ color: "#c92500" }}>*</span>
                  </FormLabel>
                  <RadioGroup row aria-label="Gender" name="Gender">
                    <FormControlLabel value="Male"
                      name={"gender" + "_" + this.props.id + "-1"}
                      control={<Radio color="primary" />}
                      checked={"Male" == this.state.gender}
                      onChange={e => this.onGuardianDetailChange(e)}
                      onBlur={e => this.onBlurGuardianDetail(e)}
                      label="Male" />

                    <FormControlLabel value="Female"
                      name={"gender" + "_" + this.props.id + "-1"}
                      checked={"Female" == this.state.gender}
                      control={<Radio color="primary" />}
                      onChange={e => this.onGuardianDetailChange(e)}
                      onBlur={e => this.onBlurGuardianDetail(e)}
                      id={this.props.id + "-4"}
                      label="Female" />
                  </RadioGroup>
                  {/* <label>
                  <input
                    type="radio"
                    name={"gender" + "_" + this.props.id + "-1"}
                    checked={"Male" == this.state.gender}
                    onChange={e => this.onGuardianDetailChange(e)}
                    className="guardian-Radio"
                    value="Male"
                  />
                  <span>Male</span>
                </label> */}
                  {/* </div>
              <div className="form-check form-check-inline">
                <label>
                  <input
                    type="radio"
                    name={"gender" + "_" + this.props.id + "-1"}
                    checked={"Female" == this.state.gender}
                    onChange={e => this.onGuardianDetailChange(e)}
                    className="guardian-Radio"
                    id={this.props.id + "-4"}
                    value="Female"
                  />
                  <span>Female</span>
                </label> */}
                  <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {this.state.genderError === "" ? genderError : this.state.genderError}
                  </span>
                </div>
                </div>
              </div>
            </div>
            <div className="guardian-Button">
              <div className="addButton">
                <Button variant="contained" className="ccAddRmvButton" onClick={this.props.onAddMember}>
                  {this.mockGuardianDetails.addMemberLabel}
                </Button>
              </div>
              <div className="removeButton">
                <Button variant="contained" onClick={this.props.onRemoveCC}
                  className={
                    this.props.fields.length == 1 ? "disabledButton" : "ccAddRmvButton"
                  }
                  disabled={this.props.fields.length == 1 ? true : false}>
                  {this.mockGuardianDetails.removeMemberLabel}
                </Button>
              </div>
            </div>
          </div>
        </FormGroup>
      </div>
    );
  }
}

export default GuardianDetails;