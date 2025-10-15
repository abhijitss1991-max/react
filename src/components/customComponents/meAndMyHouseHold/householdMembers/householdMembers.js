import React from "react";
import FormGroup from '@material-ui/core/FormGroup';
import getValidationState from "../../../controls/getValidationState";
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import Button from '@material-ui/core/Button';
import Input from '@material-ui/core/Input';
import { Select, MenuItem } from '@material-ui/core';

import "../../../componentStyle.css";
import { subscribe } from "../../../../containers/wizard/pubSub";
import { getHouseHoldCCBasedOnLang } from '../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON';
import CustomModal from "../../../modal/customModal";

export default class CustomControl extends React.Component {
  static itemSource = []
  constructor(props) {
    super(props);
    this.errors = "";
    this.state = {
      firstName: this.props.ivalue ? this.props.ivalue.firstName : "",
      middleName:  this.props.ivalue && this.props.ivalue.middleName,
      lastName: this.props.ivalue ? this.props.ivalue.lastName : "",
      suffix: this.props.ivalue ? this.props.ivalue.suffix : "",
      firstNameError: "",
      middleNameError:"",
      lastNameError: "",
      suffixError: "",
      showAppUpdateStatus: false,
    };
    this.mockHouseHoldMembers = getHouseHoldCCBasedOnLang();
    var id = this.props.id;
    var obj = { firstName: "", lastName: "", suffix: "" };
    CustomControl.itemSource.push({ id, obj });
    var self = this;

    

    /*Raju - validation*/
    const unsubscribe = subscribe("on next", data => {
      var step = data[0];
      var secId = this.props.id.substring(0, 3);
      var fields = step && step.sections && step.sections.filter(
        (x) => x.id == secId
      )[0];
      var count = 0;
      var currentField = fields && fields.fields && fields.fields.filter(x => x.id === this.props.id);
      var previousFieldId = (parseInt(secId)-1).toString();
      var previousField = step && step.sections && step.sections.filter(
        (x) => x.id == previousFieldId
      )[0];
      var previousFieldFilterId  = previousFieldId+"1"
      var currentNoOfPeopleField = previousField && previousField.fields && previousField.fields.filter(x => x.id === previousFieldFilterId);
      var noOfPeople = currentNoOfPeopleField && currentNoOfPeopleField[0] && currentNoOfPeopleField[0].currentValue;
      let noOfPeopleInt = parseInt(noOfPeople);
      if (noOfPeopleInt > 1) {
        this.mockHouseHoldMembers.validations && this.mockHouseHoldMembers.validations.forEach((validateRule) => {
          var Obj = currentField && currentField[0] && currentField[0].currentValue;
          if (Obj !== undefined) {
            // delete Obj.middleName;
            // delete Obj.middleNameError;
            for (let [key, value] of Object.entries(Obj)) {
              var n = key.includes("Error");
              if (!n) {
                if (value === null || value === "") {
                  if (validateRule.validation == "IsMandatory") {
                    for (let [msgkey, msgvalue] of Object.entries(validateRule)) {
                      if (key + "Error" === msgkey) {
                        Obj[key + "Error"] = msgvalue;
                        count++
                      }
                    }
                  }
                }
              }
            }
          }
        })
      }
      // console.log("Got some-message data:", data)
      if (count > 0) {
        data[1](true)
      } else {
        data[1](false)
      }
      //data[1]();
    })

  }

  change(e) {
    this.setState({ [e.target.name]: e.target.value }, () => { this.props.customControlOnChange(this.state, this.props.id) })
  }

  handleOnBlur(e) {
    var item = CustomControl.itemSource.filter(x => x.id == this.props.id);
    item[0]["obj"][e.target.name] = e.target.value;
    this.mockHouseHoldMembers.validations && this.mockHouseHoldMembers.validations.forEach((validateRule) => {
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

  click(event) {
    var datalist = this.props.datalist;
    if (typeof datalist === "undefined") return;
    datalist = [];
  }

  static getDerivedStateFromProps(props, state) {
      if (!props.ivalue) {
      return {
        firstName: "",
        middleName: "",
        lastName: "",
        suffix: "",
      };
    }
  }

  componentDidMount() {
    /*  var datalist = this.props.datalist;
     if (typeof datalist === "undefined") return;
     var properties = Object.keys(datalist[0]);
     for (var m = 0; m < datalist.length; m++) {
       for (var i = 0; i < properties.length; i++) {
         if (
           document.getElementById(global.ids[m] + i) != null &&
           typeof document.getElementById(global.ids[m] + i) !== "undefined"
         )
           document.getElementById(global.ids[m] + i).value =
             datalist[m][properties[i]];
       }
     }
     global.ids = []; */
    this.props.customControlOnChange(this.state, this.props.id)
  }

  onToggleModal = (e) => {
    this.setState({ showAppUpdateStatus: false });
    this.props.onRemoveCC();
  };

  onHideModal = () => {
    this.setState({showAppUpdateStatus: false})
  }
  showModal = (e) => {
    this.setState({ showAppUpdateStatus: true })
  }

  render() {
    const {
      meta,
      onRemoveCC,
      ivalue,
    } = this.props;
    this.mockHouseHoldMembers = getHouseHoldCCBasedOnLang();
    
    global.ids.push(this.props.id);
    if (ivalue) {
      if (ivalue.firstName === null || ivalue.firstName === "") {
        //if(this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].firstNameError  === ivalue.firstNameError){
          var firstNameError = ivalue.firstNameError
        //} else {
          //var firstNameError = this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].firstNameError
        //}
      }
      if (ivalue.middleName === null || ivalue.middleName === "") {
       // if(this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].middleNameError  === ivalue.middleNameError){
          var middleNameError = ivalue.middleNameError
        //} else {
         // var middleNameError = this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].middleNameError
       // }
      }
      if (ivalue.lastName === null || ivalue.lastName === "") {
        //if(this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].lastNameError  === ivalue.lastNameError){
          var lastNameError = ivalue.lastNameError
        //} else {
         // var lastNameError = this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].lastNameError
       // }
      }
      if (ivalue.suffix === null || ivalue.suffix === "") {
      //  if(this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].suffixError  === ivalue.suffixError){
          var suffixError = ivalue.suffixError
        //} else {
        // var suffixError = this.mockHouseHoldMembers && this.mockHouseHoldMembers.validations[0] && this.mockHouseHoldMembers.validations[0].suffixError
        //}
      }
    }
    
    //debugger;
    return (
      <FormGroup validationState={getValidationState(meta)}>
        <div className="outerContainer">
          <div className="containerTitle">{this.mockHouseHoldMembers.houseHoldMemberTitle}</div>
          <div className="container">
            <div className="row cust-mrgn">
              <div className="col-md-3 cust-mrgn-t">
                <FormControl fullWidth className="cust-mui" >
                  <InputLabel htmlFor={this.props.id + "-0"} > {this.mockHouseHoldMembers.firstName} </InputLabel>
                  <Input
                    id={this.props.id + "-0"}
                    onChange={e => this.change(e)}
                    onBlur={e => this.handleOnBlur(e)}
                    name="firstName"
                    value={this.state.firstName}
                  />
                </FormControl  >
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {firstNameError === "" ? this.state.firstNameError : firstNameError}
                  </span>
                </div>
              </div>
              <div className="col-md-3 cust-mrgn-t">
                <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-4"} > {this.mockHouseHoldMembers.middleName} </InputLabel>
                  <Input
                    id={this.props.id + "-4"}
                    onChange={e => this.change(e)}
                    onBlur={e => this.handleOnBlur(e)}
                    name="middleName"
                    value={this.state.middleName}
                  />
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {middleNameError == "" ?  this.state.middleNameError : middleNameError}
                  </span>
                </div>
              </div>
              
              <div className="col-md-3 cust-mrgn-t">
                <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-2"} > {this.mockHouseHoldMembers.lastName} </InputLabel>
                  <Input
                    id={this.props.id + "-2"}
                    onChange={e => this.change(e)}
                    onBlur={e => this.handleOnBlur(e)}
                    name="lastName"
                    value={this.state.lastName}
                  />
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {lastNameError == "" ?  this.state.lastNameError : lastNameError}
                  </span>
                </div>
              </div>
              <div className="col-md-3 cust-mrgn-b">
                <FormControl fullWidth className="cust-mui">
                  <InputLabel htmlFor={this.props.id + "-3"} > {this.mockHouseHoldMembers.suffix} </InputLabel>
                  <Select
                    inputProps={{
                      id: this.props.id + "-3"
                    }}
                    name="suffix"
                    onChange={e => this.change(e)}
                    onBlur={e => this.handleOnBlur(e)}
                    value={this.state.suffix}
                  >
                   
                    {this.mockHouseHoldMembers &&
                      this.mockHouseHoldMembers.suffixOptions &&
                      this.mockHouseHoldMembers.suffixOptions.map(suffixOptions => (
                        <MenuItem value={suffixOptions.value}>{suffixOptions.value}</MenuItem>
                      ))}
                  </Select>
                </FormControl>
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {suffixError === "" ? this.state.suffixError : suffixError}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="removeButton">
          {
              this.props && this.props.fields && this.props.fields.length > 0 ? (<Button id={this.props.id + "-4"} variant="contained" className="ccAddRmvButton" onClick={(e)=> this.showModal(e)}>
                {this.mockHouseHoldMembers.removeMemberLabel}
              </Button>) : (<Button id={this.props.id + "-4"} variant="contained" className="ccAddRmvButton" onClick={onRemoveCC}>
                {this.mockHouseHoldMembers.removeMemberLabel}
              </Button>)
          }
            
            <CustomModal
            paragraph=""
            title={this.mockHouseHoldMembers.customModalText}
            onHide={() => {
              this.onToggleModal();
            }}
            onModalButtonClick={(e) => {
              this.onToggleModal(e);
            }}
            primaryButton= {{
              id: '',
              href: '#',
              text: this.mockHouseHoldMembers.ok,
              target: '_blank'
            }}
            customSecondaryButton={true}
            show={this.state.showAppUpdateStatus}
            secondaryButton={{
              id: '',
              href: '#',
              text: this.mockHouseHoldMembers.cancel,
              target: '_blank'
            }}
            onSecondaryButtonClick={()=>{this.onHideModal();}}
            closeLink={{
              image_url: "/src/resources/images/modal_close.png",
              altText: "close",
              title: ""
            }}
          />
          </div>
        </div>

      </FormGroup>
    );
  }
}


