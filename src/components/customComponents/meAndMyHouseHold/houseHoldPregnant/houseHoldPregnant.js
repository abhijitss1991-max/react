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
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import "./houseHoldPregnant.css";
import { getHouseHoldPregnantBasedOnLang } from '../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON';
var HouseHoldPregnantDict = {};
class HouseHoldPregnant extends React.Component {
  constructor(props) {
    super(props);
	HouseHoldPregnantDict[this.props.id] = this;
	this.name = "pregnantInfoSection";
    this.state = {
      pregnantFullName: props.ivalue && props.ivalue.pregnantFullName,
      dueDate: props.ivalue && props.ivalue.dueDate ? props.ivalue && props.ivalue.dueDate : null,
      noOfBabiesExpected: props.ivalue && props.ivalue.noOfBabiesExpected,
      pregnantFullNameError: "",
      dueDateError: "",
      noOfBabiesExpectedError: ""
    };
    this.mockHouseHoldPregnant = getHouseHoldPregnantBasedOnLang();
     const unsubscribe = subscribe("on next", data => {
		 
		  var count = 0;
		 
		 if(data[0].includes(this.name)) {


		
		   var instance = HouseHoldPregnantDict[this.props.id];
		   var validations = this.mockHouseHoldPregnant.validations;
		
		  
		   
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
  

  onHouseHoldPregantChange = e => {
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
      this.mockHouseHoldPregnant.validations && this.mockHouseHoldPregnant.validations.forEach((validateRule) => {
        if (validateRule.validation === 'IsMandatory') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            if (e.target.value === "") {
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
      this.mockHouseHoldPregnant.validations && this.mockHouseHoldPregnant.validations.forEach((validateRule) => {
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

  onBlurHouseHoldPregnant = e => {
    if (e.target.type == "radio") {
      var targetName = e.target.name.split("_")[0];
      this.mockHouseHoldPregnant.validations && this.mockHouseHoldPregnant.validations.forEach((validateRule) => {
        if (validateRule.validation === 'IsMandatory') {
          for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
            if (e.target.value === "") {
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
      this.mockHouseHoldPregnant.validations && this.mockHouseHoldPregnant.validations.forEach((validateRule) => {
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
    this.props.customControlOnChange(this.state, this.props.id);
  }

  dueDateChange = (date) => {
    this.setState({ dueDate: date });
	
	// DueDateError
	this.setState({ dueDateError: "" });
	

  }

  render() {
    const {
      ivalue
    } = this.props;
    this.mockHouseHoldPregnant = getHouseHoldPregnantBasedOnLang();

    if (ivalue) {
      if (ivalue.pregnantFullName === null || ivalue.pregnantFullName === "") {
        var pregnantFullNameError = ivalue.pregnantFullNameError
      }
      if (ivalue.dueDate === null || ivalue.dueDate === "") {
        var dueDateError = ivalue.dueDateError
      }
      if (ivalue.noOfBabiesExpected === null || ivalue.noOfBabiesExpected === "") {
        var noOfBabiesExpectedError = ivalue.noOfBabiesExpectedError
      }
    }
    return (
      <FormGroup>
        <div className="guardianOuterContainer">
          <div>
            <div className="row mb-2  cust-mrgn">
              <div className="col-md-12 cust-mrgn-t ">
                <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-0"}>{this.mockHouseHoldPregnant.houseHoldMembersLabel}</InputLabel>
                  <Select
                    inputProps={{
                      id: this.props.id + "-0"
                    }}
                    name="pregnantFullName"
                    onChange={e => this.onHouseHoldPregantChange(e)}
                    onBlur={e => this.onBlurHouseHoldPregnant(e)}
                    value={this.state.pregnantFullName}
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
                    {this.state.pregnantFullNameError == "" ? pregnantFullNameError : this.state.pregnantFullNameError}
                  </span>
                </div>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-6  cust-mrgn-t">
                
                <FormControl fullWidth className="cust-mui">
                  <MuiPickersUtilsProvider utils={DateFnsUtils}>
                    <KeyboardDatePicker
                      minDate={new Date()}
                      maxDate="2100-01-01"
                      variant="inline"
                      format="MM/dd/yyyy"
                      margin="normal"
                      name="dueDate"
                      id={this.props.id}
                      label={this.mockHouseHoldPregnant.dueDateLabel+"*"}
                      value={this.state.dueDate}
                      onChange={e => this.dueDateChange(e)}
                      onBlur={e => this.onBlurHouseHoldPregnant(e)}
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
                    {this.state.dueDateError === "" ? dueDateError : this.state.dueDateError}
                  </span>
                </div>
              </div>
              <div className="col-md-6 cust-mrgn-b">
                <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-2"}>{this.mockHouseHoldPregnant.noOfBadiesLabel}</InputLabel>
                  <Select
                    inputProps={{
                      id: this.props.id + "-2"
                    }}
                    name="noOfBabiesExpected"
                    onChange={e => this.onHouseHoldPregantChange(e)}
                    onBlur={e => this.onBlurHouseHoldPregnant(e)}
                    value={this.state.noOfBabiesExpected}
                  >
                    
                    {this.mockHouseHoldPregnant &&
                      this.mockHouseHoldPregnant.noOfBadiesOptions &&
                      this.mockHouseHoldPregnant.noOfBadiesOptions.map(({ value, title }, index) => (
                        <MenuItem value={value} key={`${value}_${index}`}>{value}</MenuItem>
                      ))}
                  </Select>
                </FormControl>
                <div className="errormessage_customcontrol">
                <span style={{ color: "#c92500", fontSize: "10px" }}>
                  {this.state.noOfBabiesExpectedError == "" ? noOfBabiesExpectedError : this.state.noOfBabiesExpectedError}
                </span>
              </div>
              </div>
            </div>
          </div>
          <div className="member-outside-Button">
            <div className="addButton">
              <Button variant="contained" className="ccAddRmvButton" onClick={this.props.onAddMember}>
                {this.mockHouseHoldPregnant.addMemberLabel}
              </Button>
            </div>
            <div className="removeButton">
              <Button variant="contained" onClick={this.props.onRemoveCC}
                className={
                  this.props.fields.length == 1 ? "disabledButton ccAddRmvButton" : "ccAddRmvButton"
                }
                disabled={this.props.fields.length == 1 ? true : false}>
                {this.mockHouseHoldPregnant.removeMemberLabel}
              </Button>
            </div>
          </div>
        </div>
      </FormGroup>
    );
  }
}

export default HouseHoldPregnant;


