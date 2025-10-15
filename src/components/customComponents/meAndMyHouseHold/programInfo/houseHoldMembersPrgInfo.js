import React from "react";
import { FormGroup } from "react-bootstrap";
import getValidationState from "../../../controls/getValidationState";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import FormLabel from '@material-ui/core/FormLabel';
import { subscribe } from "../../../../containers/wizard/pubSub";
import "../../../componentStyle.css";
import {getMemberPrgLangErr} from "../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/houseHoldMembersPrgInfoJSON"


var householdMemberProgramInfoArr = {}
export default class HouseHoldMembers extends React.Component {
  constructor(props) {
    super(props);
    householdMemberProgramInfoArr[this.props.id] = this;
    this.errMsg = '';
    this.name = "householdMemberProgramInfo";
    this.diffLangErrMsg = getMemberPrgLangErr();
    this.state = {
      householdMemberProgramInfo: [],
      householdMemheader: [],
    };
    /* istanbul ignore next */
    const unsubscribe = subscribe("on next", data => {
		 var count = 0;		
     if(data[0].includes(this.name)) {
      count = this.getValidationMsg(true);
     }
      if (count > 0) {
        //added below code to get section id for custom component
         data[2] = this.props.id;
         data[1](true,data[2])
       } else {
         data[1](false)
       }
 
    })
  }


  componentDidMount(){
    this.setState({ householdMemheader: this.diffLangErrMsg.headers });
  }

  static getDerivedStateFromProps(props, state) {
    let householdMemberProgramInfo = [];
    let updateList =[];
    for (let m = 0; m < props.members.length; m++) {
      let member = {
        householdMemberName: props.members[m].label,
        healthcareInd: "NO",
        snapInd: "NO",
        tanfInd: "NO",
        energyAssistanceInd:"NO",
        personNameIndex: props.members[m].personNameIndex
      }
      householdMemberProgramInfo.push(member);
    }
    if (householdMemberProgramInfo.length > 0) {
      let householdObj = [];
      householdObj = householdMemberProgramInfo[0];
      let householdArrResult = [];
      const householdArr = Object.keys(householdObj);
      for (let hhIndex = 0; hhIndex < householdArr.length; hhIndex++) {
        if (householdArr[hhIndex] !== "personNameIndex") {
          let header = {
            header: householdArr[hhIndex].toUpperCase()
          };
          householdArrResult.push(header);
        }
      }
     
    }
    if(props.ivalue && props.ivalue.length>0){
      updateList = props.ivalue;
      for(let c=0;c<updateList.length;c++){
        let val = props.members.filter(m=>m.personNameIndex === updateList[c].personNameIndex);
        if(val.length>0){
          updateList[c].householdMemberName = val[0].label;
        }else{
          updateList.splice(c,1)
            c--;
        }
      }
      props.members.forEach(m=>{
        let list = updateList.filter(p=>p.personNameIndex===m.personNameIndex);
        if(list.length===0){
          let member = {
            householdMemberName: m.label,
            healthcareInd: "NO",
            snapInd: "NO",
            tanfInd: "NO",
            energyAssistanceInd:"NO",
            personNameIndex: m.personNameIndex
          }
          updateList.push(member)
        }
      })

    }else{
      updateList = householdMemberProgramInfo;
    }
   
    return{
      householdMemberProgramInfo:updateList
    }
  }

  onChange = (value, obj, index) => {
    let isCheck = false;
    if (value.currentTarget.name === "healthcareInd") {
      if (this.state.householdMemberProgramInfo[index].healthcareInd == "YES") {
        this.state.householdMemberProgramInfo[index].healthcareInd = "NO";
      } else {
        isCheck = true;
        this.state.householdMemberProgramInfo[index].healthcareInd = "YES";
      }
    }
    if (value.currentTarget.name === "snapInd") {
      if (this.state.householdMemberProgramInfo[index].snapInd == "YES") {
        this.state.householdMemberProgramInfo[index].snapInd = "NO";
      } else {
        isCheck = true;
        this.state.householdMemberProgramInfo[index].snapInd = "YES";
      }
    }
    if (value.currentTarget.name === "tanfInd") {
      if (this.state.householdMemberProgramInfo[index].tanfInd == "YES") {
        this.state.householdMemberProgramInfo[index].tanfInd = "NO";
      } else {
        isCheck = true;
        this.state.householdMemberProgramInfo[index].tanfInd = "YES";
      }
    }
    if (value.currentTarget.name === "energyAssistanceInd") {
      if (this.state.householdMemberProgramInfo[index].energyAssistanceInd == "YES") {
        this.state.householdMemberProgramInfo[index].energyAssistanceInd = "NO";
      } else {
        isCheck = true;
        this.state.householdMemberProgramInfo[index].energyAssistanceInd = "YES";
      }
    }

    this.getValidationMsg(false);

    this.props.onSelectCheckbox(
      this.state.householdMemberProgramInfo,
      this.props.id,
      isCheck
    );
  };

  onBlur = (value, index) => {
    let isCheck = false;
    if(value.target){
      if (value.currentTarget.name === "healthcareInd") {
        if (this.state.householdMemberProgramInfo[index].healthcareInd == "YES") {
          this.state.householdMemberProgramInfo[index].healthcareInd = "NO";
        } else {
          isCheck = true;
          this.state.householdMemberProgramInfo[index].healthcareInd = "YES";
        }
      }
      if (value.currentTarget.name === "snapInd") {
        if (this.state.householdMemberProgramInfo[index].snapInd == "YES") {
          this.state.householdMemberProgramInfo[index].snapInd = "NO";
        } else {
          isCheck = true;
          this.state.householdMemberProgramInfo[index].snapInd = "YES";
        }
      }
      if (value.currentTarget.name === "tanfInd") {
        if (this.state.householdMemberProgramInfo[index].tanfInd == "YES") {
          this.state.householdMemberProgramInfo[index].tanfInd = "NO";
        } else {
          isCheck = true;
          this.state.householdMemberProgramInfo[index].tanfInd = "YES";
        }
      }
      if (value.currentTarget.name === "energyAssistanceInd") {
        if (this.state.householdMemberProgramInfo[index].energyAssistanceInd == "YES") {
          this.state.householdMemberProgramInfo[index].energyAssistanceInd = "NO";
        } else {
          isCheck = true;
          this.state.householdMemberProgramInfo[index].energyAssistanceInd = "YES";
        }
      }

      this.getValidationMsg(false);

      this.props.onSelectCheckbox(
        this.state.householdMemberProgramInfo,
        this.props.id,
        isCheck
      );
    }
  };

  getValidationMsg(needCount){
    var errCount = 0;
    var instance = householdMemberProgramInfoArr[this.props.id];
    var validations = this.diffLangErrMsg;
    for(var i = 0; i < instance.state.householdMemberProgramInfo.length; i++){
      let mp = instance.state.householdMemberProgramInfo[i];
      let isHealthCare = mp.healthcareInd.toLowerCase() == 'yes' ? true : false;
      let isSnapInd = mp.snapInd.toLowerCase() == 'yes' ? true : false;
      let isTanfInd = mp.tanfInd.toLowerCase() == 'yes' ? true : false;
      let isLiheapInd = mp.energyAssistanceInd && mp.energyAssistanceInd.toLowerCase() == 'yes' ? true : false;

      if(isHealthCare || isSnapInd || isTanfInd || isLiheapInd){
        this.errMsg = '';
        errCount = 0;
        break;
      }else{
        this.errMsg = validations.errMessage;
        errCount++;
      }
    }

    if(needCount){
      return errCount;
    }
  }

  renderTableData() {
    const {
      label
    } = this.props;
    return (
      this.state.householdMemberProgramInfo &&
      this.state.householdMemberProgramInfo.map(
        (householdMemberProgramInfo, index) => {
          const {
            householdMemberName,
            healthcareInd,
            snapInd,
            tanfInd,
            energyAssistanceInd
          } = householdMemberProgramInfo; //destructuring
          return (
            <TableRow key={householdMemberName}>
              <TableCell className="tableCellStyle tbl-align" align="left" id={this.props.id + "-0"}>{householdMemberName}</TableCell>
              <TableCell className="tableCellStyle  tbl-align" align="center">
                <FormGroup aria-label="healthcareInd" className="cust-chk-m" >
                  <FormControlLabel
                    control={<Checkbox color="primary" />}
                    id={this.props.id + "-1"}
                    name="healthcareInd"
                    label="healthcareInd"
                    onChange={/* istanbul ignore next */e => this.onChange(e, householdMemberProgramInfo, index)}
                    onBlur={/* istanbul ignore next */e => this.onBlur(e, householdMemberProgramInfo, index)}
                    checked={healthcareInd == "YES" ? true : false}
                  />
                </FormGroup>
                
              </TableCell>
              <TableCell className="tableCellStyle  tbl-align" align="center">
                <FormGroup aria-label="healthcareInd" className="cust-chk-m" >
                  <FormControlLabel
                    control={<Checkbox color="primary" />}
                    id={this.props.id + "-2"}
                    className="custom-checkbox "
                    label="snapInd"
                    name="snapInd"
                    onChange={/* istanbul ignore next */e => this.onChange(e, householdMemberProgramInfo, index)}
                    onBlur={/* istanbul ignore next */e => this.onBlur(e, householdMemberProgramInfo, index)}
                    checked={snapInd == "YES" ? true : false}
                  />
                </FormGroup>
                
              </TableCell>
              <TableCell className="tableCellStyle  tbl-align" align="center">
                <FormGroup aria-label="healthcareInd" className="cust-chk-m">
                
                  <FormControlLabel
                    control={<Checkbox color="primary" />}
                    id={this.props.id + "-3"}
                    label="tanfInd"
                    name="tanfInd"
                    onChange={/* istanbul ignore next */e => this.onChange(e, householdMemberProgramInfo, index)}
                    onBlur={/* istanbul ignore next */e => this.onBlur(e, householdMemberProgramInfo, index)}
                    checked={tanfInd == "YES" ? true : false}
                  />
                </FormGroup>
                
              </TableCell>

              <TableCell className="tableCellStyle  tbl-align" align="center">
                <FormGroup aria-label="energyAssistanceInd" className="cust-chk-m">
                
                  <FormControlLabel
                    control={<Checkbox color="primary" />}
                    id={this.props.id + "-4"}
                    label="energyAssistanceInd"
                    name="energyAssistanceInd"
                    onChange={/* istanbul ignore next */e => this.onChange(e, householdMemberProgramInfo, index)}
                    onBlur={/* istanbul ignore next */e => this.onBlur(e, householdMemberProgramInfo, index)}
                    checked={energyAssistanceInd == "YES" ? true : false}
                  />
                </FormGroup>
                
              </TableCell>
              
            </TableRow>
          );
        }
      )
    );
  }

  render() {
    this.diffLangErrMsg = getMemberPrgLangErr();
    const {
      meta
    } = this.props;
    return (
      <FormGroup validationState={getValidationState(meta)}>
        <div class="section-fields">
          <div class="field field-type-table field-name-householdmemberprogram">
            <div class="table-responsive" id={this.props.id}>
              {this.state.householdMemberProgramInfo &&
                this.state.householdMemberProgramInfo.length > 0 ? (
                <TableContainer className="tableStyling household-member-table">
                  <Table aria-label="simple table">
                    <TableHead className="tableHeadingStyle">
                      <TableRow>
                        {this.diffLangErrMsg.headers &&
                          this.diffLangErrMsg.headers.map(f => (
                            <TableCell className="tableHeadCellStyle" >{f.header}</TableCell>
                          ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>{this.renderTableData()}</TableBody>
                  </Table>
                  
                </TableContainer>
                
              ) : null}
              {this.errMsg !== "" ?
            <div className="errormessage_customcontrol">
                <span style={{ color: "#c92500", fontSize: "10px" }}>
                  {this.errMsg !== "" ? this.diffLangErrMsg.errMessage : ""}
                </span>
                <span style={{float: "right",marginRight: "35px"}}>
                  <img src="/src/resources/images/error_icon.png" alt={''} />
                </span>
              </div>
              : null }
            </div>
          </div>
        </div>
      </FormGroup>
    );
  }
}


