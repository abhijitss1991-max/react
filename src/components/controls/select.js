import React from "react";
import { FormLabel } from "react-bootstrap";
import FormGroup from '@material-ui/core/FormGroup';
import getValidationState from "./getValidationState";
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import { Select, MenuItem } from '@material-ui/core';

import "../componentStyle.css";
import { tsPropertySignature } from "@babel/types";

export default class Input extends React.Component {
  constructor(props) {
    super(props);
    let dataList = this.props.members;
    let selectedMember = '';
    let opts = this.props.options;
   
    //Below code is to put members as options based on condition. E.g: pregnantOnly, minorsOnly etc.
    if(opts && opts.length > 0 && opts[0].hasOwnProperty('personNameIndex')){
        dataList = opts;
        //Below code is to set default member if option is only 1
        if(opts.length === 1){
          selectedMember = opts[0].personNameIndex;
          this.props.onSelectCheckbox(opts,"","",true);
        }
    }
    this.state = {
      error: "",
      selectedVal:props.ivalue,
      selectedMember: selectedMember,
      memberList: dataList,
    }
    this.props.input.value = this.props && this.props.ivalue;
  }

    handleOnBlur = (e, id) => {
      this.props.input.onBlur(e, id);
  }

    //below function is checking whether select options are members or not
    checkIfMemInOpt = () => {
      return (typeof this.props.options[0]['personNameIndex'] !== 'undefined');
    }
  
    onChange = (e, isMemberSelected) => {
      //Below code is to send member as an array
      if(isMemberSelected){
        let newArr = this.props.members.filter(x => x.value === e.target.value)
        this.props.onSelectCheckbox(newArr);
        //this.props.input.onChange(newArr);
      }else{
        this.props.input.onChange(e);
      }
    };
    static getDerivedStateFromProps(props, state) { 


     if(props.ivalue && props.ivalue.length > 0){
       //Below code is to take saved member from backend and make it default selection
       if(Array.isArray(props.ivalue) && props.ivalue.length > 0){
        let selectedMember =  props.ivalue[0].personNameIndex
        return {selectedMember: selectedMember};
      } else {
        return {selectedVal:props.ivalue}
      }
     }else{
       //Below if condition will check if options are member option and its more than 1, then clear selection
       //on click of 'no' radio
       if((props.options && props.options.length && props.options[0].hasOwnProperty('personNameIndex') || props.isMemDep) && props.members.length==1){
        props.onSelectCheckbox(props.members);
        return {selectedMember: props.members,selectedVal:""};
      }else{
        return {selectedMember: "",selectedVal:""};
      } 
     }


  }
render() {
  const { input, meta, label, disabled,options, placeholder, id, name, ivalue, style,required,validations,currentStepIndex,errorMessage } = this.props;
  return (
    <FormGroup validationState={getValidationState(meta)}>
      {label !== "" ? (<FormLabel for={label} className="label-design cust-caption">{label}</FormLabel>): null}
      <FormControl fullWidth >
      <InputLabel id={this.props.id} error={errorMessage ? true : null} htmlFor={this.props.id}>{placeholder.replace(/\s+$/, '')}{required? <span style={{ color: "#c92500" }}>&nbsp;*</span> : null}</InputLabel>
      {options && options.length>0 && !this.checkIfMemInOpt() ? <Select inputProps={{
            name: this.props.id,
            id: this.props.id,
          }} 
          MenuProps={{
            disableScrollLock: false
          }}
          error={errorMessage? true : null} 
		  disabled={disabled ? disabled : false}
          value={this.state.selectedVal} 
          onChange={e => this.onChange(e,false)}
          onBlur={e => this.handleOnBlur(e, id)}>
        
        {options.map(({ value, title }, index) => (
          <MenuItem value={value} key={`${value}_${index}`}>{title}</MenuItem>
        ))}
      </Select>:<Select
                    inputProps={{
                      name: this.props.id,
                      id: this.props.id ,
                    }}
                    error={errorMessage? true : null} 
                    onChange={e => this.onChange(e, true)}
                    value={this.state.selectedMember}
                    onBlur={e => this.handleOnBlur(e, id)}
                    MenuProps={{
                      disableScrollLock: false
                    }}
                  >
                    {this.props &&
                      this.props.options && this.props.options.length > 0 ?
                      this.props.options.map(member => (
                        <MenuItem value={member.value} >{member.label}</MenuItem>
                      ))
                      :
                      this.props.members && this.props.members.map(member => (
                        <MenuItem value={member.value} >{member.label}</MenuItem>
                      ))
                      }
                  </Select>}
      </FormControl>
      {errorMessage ? 
      <div error={errorMessage ? true : null} className="errormessageForSelectclass">
          <span className="error-text">
          {this.state.error === "" ?  errorMessage : this.state.error}
          </span>
          <span className="error-icon">
            <img src="/src/resources/images/error_icon.png" alt={''} />
          </span>
        </div> 
        :  null }
    </FormGroup>
  )
}
}

