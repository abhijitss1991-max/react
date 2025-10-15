import React from "react";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import { Select, MenuItem } from '@material-ui/core';
import { subscribe } from "../../../../containers/wizard/pubSub";
import "../../../componentStyle.css";
import {getRelationshipMatrixBasedOnLang} from "../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON"

const isEqual = require("react-fast-compare");

var relationshipMatrixDict = {};
export default class HouseHoldMemberRelationMatrix extends React.Component {
  constructor(props) {
    super(props);
    relationshipMatrixDict[this.props.id] = this;
    this.mockHouseholdMemberRelationship = getRelationshipMatrixBasedOnLang();
    this.name = "householdMemberRelationshipInfo";
    this.state={
      relationMatrix:this.props.ivalue ? this.props.ivalue:[]
    }
    /* istanbul ignore next */
    const unsubscribe = subscribe("on next", data => {
		 
		  var count = 0;
		 
		 if(data[0].includes(this.name)) {
		   var instance = relationshipMatrixDict[this.props.id];
		   var validations = this.mockHouseholdMemberRelationship.validations;
      let newArr = []
       instance.state.relationMatrix.forEach((singleRelation, index)=>{
         if(singleRelation.selectRelationshipType == "") {
            singleRelation.relationshipError = validations[0].relationshipError
            newArr.push(singleRelation)
           instance.setState({relationMatrix: newArr})
           count++;
            //added below code to get section id for custom component
           data[2] = this.props.id;
         } else {
           newArr.push(singleRelation)
           instance.setState({relationMatrix: newArr})
         }
       })
		 }

        if (count > 0) {
           //added below code to get section id for custom component
        data[1](true,data[2])
      } else {
        data[1](false)
      }

    })
 }

  addRelation (index, event )  {
    let relationMatrix = this.state.relationMatrix;
    let row = relationMatrix[index];
    row.selectRelationshipType=event.target.value==='Select a value' ? "":event.target.value;
    if(row.selectRelationshipType==="") {
      row.relationshipError = this.mockHouseholdMemberRelationship.validations[0].relationshipError
      relationMatrix[index] = row
    } else {
      row.relationshipError = ""
      relationMatrix[index] = row;
      this.setState({relationMatrix:relationMatrix});   
    }
    this.props.customControlOnChange(relationMatrix);
    }

    static getDerivedStateFromProps(props, state) {
    let relationMatrix = [];
    let updatedList = [];
    for (let i = 0; i < props.members.length - 1; i++) {
      for (let j = i + 1; j < props.members.length; j++) {
      let member1 = {
        personSelectedIndex: props.members[i].personNameIndex,
        selectMemberName: props.members[i].label,
        selectRelationshipType: "",
        personSelectedAnotherIndex: props.members[j].personNameIndex,
        selectAnotherMemberName: props.members[j].label,
        relationshipError: ""
      }
      relationMatrix.push(member1);
      let member2 = {
        personSelectedIndex: props.members[j].personNameIndex,
        selectMemberName: props.members[j].label,
        selectRelationshipType: "",
        personSelectedAnotherIndex: props.members[i].personNameIndex,
        selectAnotherMemberName: props.members[i].label,
        relationshipError: ""
      }
      relationMatrix.push(member2);
      }
    }
    if(props.ivalue && props.ivalue.length>0){
      updatedList = props.ivalue;
      for(let c=0;c<relationMatrix.length;c++){
      let exists = updatedList.filter(r=>r.personSelectedIndex ===relationMatrix[c].personSelectedIndex 
          && r.personSelectedAnotherIndex ===relationMatrix[c].personSelectedAnotherIndex )
          if(exists.length>0){
            relationMatrix[c].selectRelationshipType = exists[0].selectRelationshipType;          
          }
        if(state.relationMatrix && state.relationMatrix.length>0){
          let exists = state.relationMatrix.filter(r=>r.personSelectedIndex ===relationMatrix[c].personSelectedIndex 
            && r.personSelectedAnotherIndex ===relationMatrix[c].personSelectedAnotherIndex )
            if(exists.length>0){
              relationMatrix[c].relationshipError = exists[0].relationshipError ? exists[0].relationshipError :"";          
            }
        }
      }
      updatedList = relationMatrix;     
      }else{
        if(state.relationMatrix && state.relationMatrix.length>0){
          for(let c=0;c<relationMatrix.length;c++){
          let exists = state.relationMatrix.filter(r=>r.personSelectedIndex ===relationMatrix[c].personSelectedIndex 
            && r.personSelectedAnotherIndex ===relationMatrix[c].personSelectedAnotherIndex )
            if(exists.length>0){
              relationMatrix[c].relationshipError = exists[0].relationshipError ? exists[0].relationshipError :"";          
            }
          }
        }
        updatedList = relationMatrix;
      } 
      let shouldUpdate = !isEqual(state.relationMatrix,updatedList)
      if(shouldUpdate){
        props.customControlOnChange(updatedList,"","",true); 
      }
       
      return {
        relationMatrix:updatedList
      }
  } 

  render() {
    this.mockHouseholdMemberRelationship = getRelationshipMatrixBasedOnLang();
    return (
    <React.Fragment>
      <div class="section-fields">
      <div class="field field-type-table field-name-householdmemberprogram">
      <div class="table-responsive" id={this.props.id}>
      { this.state.relationMatrix && this.state.relationMatrix.length>0 ?
      <TableContainer className="tableStyling">
      <Table aria-label="simple table">
        <TableHead  className="tableHeadingStyle">
          <TableRow>
            {this.mockHouseholdMemberRelationship.headers && this.mockHouseholdMemberRelationship.headers.map(f =>
              <TableCell className="tableHeadCellStyle" align="left">{f.header}</TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {this.state.relationMatrix && this.state.relationMatrix.map((f, index) =>
            <TableRow>
              <TableCell className="tableCellStyle" align="left">{f.selectMemberName}</TableCell>
              <TableCell className="tableCellStyle" align="center">
                <FormControl fullWidth>
                  <InputLabel className="customRelation" htmlFor={this.props.id +"-"+ index}>{this.mockHouseholdMemberRelationship.relationshipType}{<span style={{ color: "#c92500" }}>*</span>}</InputLabel>
                  <Select inputProps={{
            name: this.props.id + "-"+ index,
            id: this.props.id + "-"+ index,
          }}
          MenuProps={{
            disableScrollLock: true
          }}
                  className="customRelation"
                   onChange={/* istanbul ignore next */(e) => this.addRelation(index, e)} value={this.state.relationMatrix[index].selectRelationshipType}
                   onBlur={/* istanbul ignore next */(e) => this.addRelation(index, e)} value={this.state.relationMatrix[index].selectRelationshipType}
                   >
                    
                    {this.mockHouseholdMemberRelationship.relationship && this.mockHouseholdMemberRelationship.relationship.map((relation, index) => <MenuItem value={relation.value}>{relation.title}</MenuItem>)}
                  </Select>
                </FormControl>
                {(this.state.relationMatrix[index].relationshipError && this.state.relationMatrix[index].relationshipError !== "") ?
                <div className="errormessage_customcontrol">
                  <span style={{ color: "#c92500", fontSize: "10px" }}>
                    {(this.state.relationMatrix[index].relationshipError && this.state.relationMatrix[index].relationshipError !== "") ? this.mockHouseholdMemberRelationship.validations[0].relationshipError: ""}
                  </span>
                  <span style={{float: "right"}}>
                    <img src="/src/resources/images/error_icon.png" alt={''} />
                  </span>
                </div>
                : null }
              </TableCell>
              <TableCell className="tableCellStyle" align="left">{f.selectAnotherMemberName}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
      :null}
      </div></div></div>
    </React.Fragment>)
  }

}


