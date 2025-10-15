import React from "react";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import "../../../componentStyle.css";
import {getRelationshipMatrixBasedOnLang} from "../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON"
import {getMemberPrgLangErr} from "../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/houseHoldMembersPrgInfoJSON"

export default class SummaryTable extends React.Component {
  constructor(props) {
    super(props);
    this.mockHouseholdMemberData = (this.props.relationMatrix[0].snapInd) ? getMemberPrgLangErr() : getRelationshipMatrixBasedOnLang()
    //this.mockHouseholdMemberData = getRelationshipMatrixBasedOnLang();
    this.props.relationMatrix
    this.state={
      relationMatrix:this.props.relationMatrix
    }

    
 }

 getRelationValue = (val) =>{
    let conVal = this.mockHouseholdMemberData.relationship.filter(relation =>  relation.value == val);
    if(conVal.length){
        return conVal[0].title;
    }
    else return;
 };
 getProgramValue = (val) =>{
    let conVal = this.mockHouseholdMemberData.programs.filter(relation =>  relation.value == val);
    if(conVal.length){
        return conVal[0].title;
    }
    else return;
 };
  
 getPrograms = (healthCare, snap, tanf,energyAssistance) => {
     let result = '';
     let healthCareVal = this.getProgramValue("healthCare");
     let snapVal = this.getProgramValue("snap");
     let tanfVal = this.getProgramValue("tanf");
     let energyAssistanceVal = this.getProgramValue("energyAssistance");
     result = healthCare == "YES" ? result ? result = result + ", " + healthCareVal : healthCareVal : result;
     result = snap == "YES" ? result ? result = result + ", " + snapVal : snapVal : result;
     result = tanf == "YES" ? result ? result = result + ", " + tanfVal : tanfVal : result;
     result = energyAssistance == "YES" ? result ? result = result + ", " + energyAssistanceVal : energyAssistanceVal : result;
     return result;
 }

  render() {
    this.mockHouseholdMemberData =(this.state.relationMatrix[0].snapInd) ? getMemberPrgLangErr() : getRelationshipMatrixBasedOnLang();
    return (
    <React.Fragment>
      <div class="section-fields">
      <div class="field field-type-table field-name-householdmemberprogram">
      <div class="table-responsive">
      { this.state.relationMatrix && this.state.relationMatrix.length>0 ?
      <TableContainer className="summaryTableStyling">
      <Table aria-label="simple table">
        <TableHead  className="tableHeadingStyle">
          <TableRow>
            {this.mockHouseholdMemberData.summaryHeaders && this.mockHouseholdMemberData.summaryHeaders.map(f =>
              <TableCell className="tableHeadCellStyle" align="left">{f.header}</TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {this.state.relationMatrix && this.state.relationMatrix.map((f, index) =>
            <TableRow>
              {f.selectMemberName ? <TableCell className="tableCellStyle" align="left">{f.selectMemberName}</TableCell> : null}
              {f.selectRelationshipType ? <TableCell className="tableCellStyle" align="left">
                    {this.getRelationValue(f.selectRelationshipType)}</TableCell> : null }
              {f.selectAnotherMemberName ? <TableCell className="tableCellStyle" align="left">{f.selectAnotherMemberName}</TableCell> : null}
              {f.householdMemberName ? <TableCell className="tableCellStyle" align="left">{f.householdMemberName}</TableCell> : null}
              {f.healthcareInd ? <TableCell className="tableCellStyle" align="left">
                    {this.getPrograms(f.healthcareInd, f.snapInd, f.tanfInd,f.energyAssistanceInd)}</TableCell> : null }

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


