import React from "react";
import FormGroup from '@material-ui/core/FormGroup';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import Button from '@material-ui/core/Button';
import Radio from '@material-ui/core/Radio';
import FormLabel from '@material-ui/core/FormLabel';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import RadioGroup from '@material-ui/core/RadioGroup';
import { Select, MenuItem } from '@material-ui/core';
import { subscribe } from "../../../../containers/wizard/pubSub";
import './houseHoldFosterCare.css';
import { getFosterCareCCBasedOnLang } from '../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON';
var HouseHoldFosterCareDict = {};
class HouseHoldFosterCare extends React.Component {
  constructor(props) {
    super(props);
	HouseHoldFosterCareDict[this.props.id] = this;
    this.name = "fosterCareInfoSection";
    this.state = {
      enteredDate: props.ivalue && props.ivalue.enteredDate ? props.ivalue && props.ivalue.enteredDate : null,
      leftDate: props.ivalue && props.ivalue.leftDate ? props.ivalue && props.ivalue.leftDate : null,
      memberReceivesMedicaidFromStateOn18thBday:
        props.ivalue && props.ivalue.memberReceivesMedicaidFromStateOn18thBday,
      memberStillInFosterCare:
        props.ivalue && props.ivalue.memberStillInFosterCare,
      fosterCaresfullName: props.ivalue && props.ivalue.fosterCaresfullName,
      enteredDateError: "",
      leftDateError: "",
      memberReceivesMedicaidFromStateOn18thBdayError: "",
      memberStillInFosterCareError: "",
      fosterCaresfullNameError: ""
    };
    this.mockHouseHoldFosterCare = getFosterCareCCBasedOnLang();
     const unsubscribe = subscribe("on next", data => {

		
		
			var count = 0;
		
			if(data[0].includes(this.name)) {
				
			   var instance = HouseHoldFosterCareDict[this.props.id];
			   var validations = this.mockHouseHoldFosterCare.validations;
			
			   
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

  onFosterChange = e => {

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
      this.mockHouseHoldFosterCare.validations && this.mockHouseHoldFosterCare.validations.forEach((validateRule) => {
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
      this.mockHouseHoldFosterCare.validations && this.mockHouseHoldFosterCare.validations.forEach((validateRule) => {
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
  onBlurFoster = e => {

    if (e.target.type == "radio") {
      var targetName = e.target.name.split("_")[0];
      this.mockHouseHoldFosterCare.validations && this.mockHouseHoldFosterCare.validations.forEach((validateRule) => {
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
      this.mockHouseHoldFosterCare.validations && this.mockHouseHoldFosterCare.validations.forEach((validateRule) => {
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

  enteredDateChange = (date) => {
    this.setState({ enteredDate: date });
	
	if(date != null && typeof date != 'undefined'){
			this.setState({ enteredDateError: "" });
	}
	

  };
  leftDateChange = (date) => {
    this.setState({ leftDate: date });
	
		if(date != null && typeof date != 'undefined'){
			this.setState({ leftDateError: "" });
	}
  };

  render() {
    const {
      ivalue
    } = this.props;
    this.mockHouseHoldFosterCare = getFosterCareCCBasedOnLang();
    global.ids.push(this.props.id);
    if (ivalue) {
      if (ivalue.enteredDate === null || ivalue.enteredDate === "") {
        var enteredDateError = ivalue.enteredDateError
      }
      if (ivalue.leftDate === null || ivalue.leftDate === "") {
        var leftDateError = ivalue.leftDateError
      }
      if (ivalue.memberReceivesMedicaidFromStateOn18thBday === null || ivalue.memberReceivesMedicaidFromStateOn18thBday === "") {
        var memberReceivesMedicaidFromStateOn18thBdayError = ivalue.memberReceivesMedicaidFromStateOn18thBdayError
      }
      if (ivalue.memberStillInFosterCare === null || ivalue.memberStillInFosterCare === "") {
        var memberStillInFosterCareError = ivalue.memberStillInFosterCareError
      }
      if (ivalue.fosterCaresfullName === null || ivalue.fosterCaresfullName === "") {
        var fosterCaresfullNameError = ivalue.fosterCaresfullNameError
      }
    }
    return (
      <FormGroup>
        <div className="fosterOuterContainer">
          <div>
            <div className="row mb-2 cust-mrgn">
              <div className="col-md-12 cust-mrgn-t">
                <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-0"}>{this.mockHouseHoldFosterCare.houseHoldFosterLabel}</InputLabel>
                  <Select
                    // id={this.props.id + "-0"}
                    inputProps={{
                      id: this.props.id + "-0",
                    }}
                    name="fosterCaresfullName"
                    onChange={e => this.onFosterChange(e)}
                    onBlur={e => this.onBlurFoster(e)}
                    value={this.state.fosterCaresfullName}
                  >
                    
                    {this.props &&
                      this.props.members &&
                      this.props.members.map(member => (
                        <MenuItem value={member.value} >{member.value}</MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </div>
              <div className="errormessage_customcontrol">
                <span style={{ color: "#c92500", fontSize: "10px" }}>
                  {this.state.fosterCaresfullNameError === "" ? fosterCaresfullNameError : this.state.fosterCaresfullNameError}
                </span>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-12 cust-mrgn-t mt-4">
                <FormLabel className="label-design">
                  {this.mockHouseHoldFosterCare.fosterCareMemberLabel}
                  <span style={{ color: "#c92500" }}>*</span>
                </FormLabel>

                
                  <RadioGroup row aria-label="memberStillInFosterCare" name="memberStillInFosterCare">
                    <FormControlLabel value="Yes"
                      name={"memberStillInFosterCare" + "_" + this.props.id + "-1"}
                      id={this.props.id + "-1"}
                      checked={"Yes" == this.state.memberStillInFosterCare}
                      onChange={e => this.onFosterChange(e)}
                      onBlur={e => this.onBlurFoster(e)}
                      control={<Radio color="primary" />}
                      label={this.mockHouseHoldFosterCare.forsterCareMemberYes} />

                    <FormControlLabel value="No"
                      name={"memberStillInFosterCare" + "_" + this.props.id + "-1"}
                      id={this.props.id + "-2"}
                      checked={"No" == this.state.memberStillInFosterCare}
                      onChange={e => this.onFosterChange(e)}
                      onBlur={e => this.onBlurFoster(e)}
                      control={<Radio color="primary" />}
                      label={this.mockHouseHoldFosterCare.forsterCareMemberNo} />
                  </RadioGroup>

                {/* <div className="form-check form-check-inline radio-mt">
                  <label>
                    <input
                      type="radio"
                      name={"memberStillInFosterCare" + "_" + this.props.id + "-1"}
                      id={this.props.id + "-1"}
                      checked={"Yes" == this.state.memberStillInFosterCare}
                      onChange={e => this.onFosterChange(e)}
                      onBlur={e => this.onBlurFoster(e)}
                      value="Yes"
                    />
                    <span>{this.mockHouseHoldFosterCare.forsterCareMemberYes}</span>
                  </label>
                </div>
                <div className="form-check form-check-inline radio-mt">
                  <label>
                    <input
                      type="radio"
                      name={"memberStillInFosterCare" + "_" + this.props.id + "-1"}
                      id={this.props.id + "-2"}
                      checked={"No" == this.state.memberStillInFosterCare}
                      onChange={e => this.onFosterChange(e)}
                      onBlur={e => this.onBlurFoster(e)}
                      value="No"
                    />
                    <span>{this.mockHouseHoldFosterCare.forsterCareMemberNo}</span>
                  </label>
                </div> */}

                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {this.state.memberStillInFosterCareError === "" ? memberStillInFosterCareError : this.state.memberStillInFosterCareError}
                  </span>
                </div>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-6 cust-mrgn-t">
                <FormControl fullWidth className="cust-mui">
                  <MuiPickersUtilsProvider utils={DateFnsUtils}>
                    <KeyboardDatePicker
                      minDate="1900-01-01"
                      maxDate={new Date()}
                      variant="inline"
                      format="MM/dd/yyyy"
                      margin="normal"
                      name="enteredDate"
                      id={this.props.id + "-3"}
                      label={this.mockHouseHoldFosterCare.enteredDate+"*"}
                      value={this.state.enteredDate}
                      onChange={e => this.enteredDateChange(e)}
                      onBlur={e => this.onBlurFoster(e)}
                      KeyboardButtonProps={{
                        'aria-label': 'change date',
                      }}
                      invalidDateMessage={false}
                      maxDateMessage={false}
                      minDateMessage={false}
                    />
                  </MuiPickersUtilsProvider>
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {this.state.enteredDateError === "" ? enteredDateError : this.state.enteredDateError}
                  </span>
                </div>
              </div>
              <div className="col-md-6 cust-mrgn-t">
                <FormControl fullWidth className="cust-mui">
                  <MuiPickersUtilsProvider utils={DateFnsUtils}>
                    <KeyboardDatePicker
                      variant="inline"
                      minDate="1900-01-01"
                      maxDate={new Date()}
                      format="MM/dd/yyyy"
                      margin="normal"
                      name="leftDate"
                      id={this.props.id + "-4"}
                      label={this.mockHouseHoldFosterCare.leftDate+"*"}
                      value={this.state.leftDate}
                      onChange={e => this.leftDateChange(e)}
                      onBlur={e => this.onBlurFoster(e)}
                      KeyboardButtonProps={{ 'aria-label': 'change date', }}
                    />
                  </MuiPickersUtilsProvider>
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {this.state.leftDateError === "" ? leftDateError : this.state.leftDateError}
                  </span>
                </div>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-12 cust-mrgn-b">
                <FormLabel className="label-design">
                  {this.mockHouseHoldFosterCare.mediCaidValues}
                  <span style={{ color: "#c92500" }}>*</span>
                </FormLabel>

                <RadioGroup row aria-label="memberReceivesMedicaidFromStateOn18thBday" name="memberReceivesMedicaidFromStateOn18thBday"> 
                  <FormControlLabel value="Yes"
                    name={"memberReceivesMedicaidFromStateOn18thBday" + "_" + this.props.id + "_5"}
                    id={this.props.id + "-5"}
                    control={<Radio color="primary" />}
                    checked={"Yes" == this.state.memberReceivesMedicaidFromStateOn18thBday}
                    onChange={e => this.onFosterChange(e)}
                    onBlur={e => this.onBlurFoster(e)}
                    label={this.mockHouseHoldFosterCare.forsterCareMemberYes} />

                  <FormControlLabel value="No"
                    name={"memberReceivesMedicaidFromStateOn18thBday" + "_" + this.props.id + "_5"}
                    id={this.props.id + "-6"}
                    control={<Radio color="primary" />}
                    checked={"No" == this.state.memberReceivesMedicaidFromStateOn18thBday}
                    onChange={e => this.onFosterChange(e)}
                    onBlur={e => this.onBlurFoster(e)}
                    label={this.mockHouseHoldFosterCare.forsterCareMemberNo} />
                </RadioGroup> 

                {/* <div className="form-check form-check-inline cstm-radio-mr">
                <label>
                  <input
                    type="radio"
                    name={"memberReceivesMedicaidFromStateOn18thBday" + "_" + this.props.id + "_5"}
                    id={this.props.id + "-5"}
                    checked={"Yes" == this.state.memberReceivesMedicaidFromStateOn18thBday}
                    onChange={e => this.onFosterChange(e)}
                    onBlur={e => this.onBlurFoster(e)}
                    value="Yes"
                  />
                  <span>{this.mockHouseHoldFosterCare.forsterCareMemberYes}</span>
                </label>
              </div>
              <div className="form-check form-check-inline cstm-radio-mr">
                <label>
                  <input
                    type="radio"
                    name={"memberReceivesMedicaidFromStateOn18thBday" + "_" + this.props.id + "_5"}
                    id={this.props.id + "-6"}
                    checked={"No" == this.state.memberReceivesMedicaidFromStateOn18thBday}
                    onChange={e => this.onFosterChange(e)}
                    onBlur={e => this.onBlurFoster(e)}
                    value="No"
                  />
                  <span>{this.mockHouseHoldFosterCare.forsterCareMemberNo}</span>
                </label>
              </div> */}

                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {this.state.memberReceivesMedicaidFromStateOn18thBdayError === "" ? memberReceivesMedicaidFromStateOn18thBdayError : this.state.memberReceivesMedicaidFromStateOn18thBdayError}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="foster-Button">
            <div className="addButton">
              <Button id={this.props.id + "-7"} variant="contained" className="ccAddRmvButton" onClick={this.props.onAddMember}>
                {this.mockHouseHoldFosterCare.addMemberLabel}
              </Button>
            </div>
            <div className="removeButton">
              <Button id={this.props.id + "-8"} variant="contained" onClick={this.props.onRemoveCC}
                className={
                  this.props.fields.length == 1 ? "disabledButton ccAddRmvButton" : "ccAddRmvButton"
                }
                disabled={this.props.fields.length == 1 ? true : false}>
                {this.mockHouseHoldFosterCare.removeMemberLabel}
              </Button>
            </div>
          </div>
        </div>
      </FormGroup>
    );
  }
}

export default HouseHoldFosterCare;
