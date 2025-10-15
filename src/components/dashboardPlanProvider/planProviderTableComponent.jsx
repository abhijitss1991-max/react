import React, { useState, useEffect } from 'react';
import { Card, Button } from 'react-bootstrap';
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Paper from "@material-ui/core/Paper";
import Checkbox from '@material-ui/core/Checkbox';
import { useDispatch,useSelector } from 'react-redux';
import { storeAllSelectedMemberData, resetAllSelectedMemberData, storeAllSelectedMember } from '../../actions/planProviderDashboard/planProviderDashboardAction';
import { storeSelectedBenifitId } from '../../actions/planAndProviderSearch/planAndProviderSearchActions';
import { resetProviderData,storeSelectedProviderData } from '../../actions/selectProvider/selectProviderActions';
import { resetPlanAndProviderData } from '../../actions/planAndProviderSearch/planAndProviderSearchActions';
import {getSelectedBenefitsData, getStoreSelectedBenefitsID, getDisplaySlider} from '../../actions/planSelection/plansAndProviderActions';
import { getSelectedPlan } from '../../actions/planSelection/plansAndProviderActions';
//import { storeSelectedBenifitId } from '../../actions/planAndProviderSearch/planAndProviderSearchActions';
const PlanProviderTableComponent = (props) => { 
  const { result, setResult, isSelectableColumnRow, tableHeaderData, benefitHeading, planStatus } = props;
  const dispatch = useDispatch();
  let fieldPlan = 'plan';
  let setAllCheckFlag = false;
  let selectedMemberCount = 0;
  // Selecetd table row data
  
  const planProviderSelectedData = useSelector(state => state.planProviderReducer.benefitsForPlanAndProviderSelection);
  let selectedMembersIDS = planProviderSelectedData.map(mem => mem.beneFitsId);
  result.map((item)=>{
    if(item.plan.planName === null && item.provider.providerName === null){
      selectedMemberCount ++
    }
  })
  if(selectedMemberCount === selectedMembersIDS.length && selectedMembersIDS.length > 0 ){
    setAllCheckFlag = true;
   // setAllChecked(true);
  } 
  
  const [selectedMemberList, setSelectedMemberList] = useState([]);
  const [allChecked, setAllChecked] = useState(setAllCheckFlag);
  const [checkedID, setCheckedID] = useState(selectedMembersIDS);
  
  
  //const [fieldPlan, setFieldPlan] = useState('');
 // const planProviderSelectedData = useSelector(state => state.planAndProviderSearchReducer.storeSelectedBenifitId);
 /* istanbul ignore next */
  const renderTableData = () => {
    return (
      <Card className='plan-provider-card-wrap'>
        <Card.Header>
          <Card.Title className="text-left d-flex justify-content-between">
            <span>{benefitHeading}</span>
            {isSelectableColumnRow && <div className='show-mobile checkbox-mobile'>{ renderHeaderCheckboxCell() }</div> }
          </Card.Title>
        </Card.Header>
        <Card.Body>
          {renderMemberTable(result, tableHeaderData, isSelectableColumnRow, planStatus)}
        </Card.Body>
      </Card>
    );
  }
/* istanbul ignore next */
  const onSelectAllClick = (event) => {
    setAllChecked(event.target.checked);
    if (event.target.checked) {
      let selectedList = [];
      const newSelecteds = result.map((n) => {
        if (n.planAndProviderSelection === 'NO' ) {
            selectedList.push(
              {
              'beneFitsId':n.beneFitsId, 
              'planAndProviderSelection':"YES", 
              'plan':n.plan, 
              'provider':n.provider,
              'selectForEnrolled':true,
              }
            );
            if(!checkedID.includes(n.beneFitsId)) {
              checkedID.push(n.beneFitsId);
            }
        }
        return n;
      });
      setSelectedMemberList(selectedList);
      dispatch(storeAllSelectedMemberData(selectedList));
      props.getSelectedMemberList(selectedList);
    } else {
      setSelectedMemberList([]);
      setCheckedID([]);
      props.getSelectedMemberList([]);
      dispatch(resetAllSelectedMemberData());
    }
    
  }

  // Get Selected data
  /* istanbul ignore next */
  const changeCheckboxState = (data, checkStatus) => {
    let selectedList = selectedMemberList;
    
    if (event.target.checked) {
      selectedList.push(
        {
          'beneFitsId':data.beneFitsId, 
          'planAndProviderSelection':"YES", 
          'plan':data.plan, 
          'provider':data.provider,
          'selectForEnrolled':true,
        }
      );
      setCheckedID((prevID) => [
        ...prevID,
        data.beneFitsId
      ]);
      setSelectedMemberList(selectedList);
      let memberCount = 0;
      result.map((item)=>{
        if(item.plan.planName === null && item.provider.providerName === null){
          memberCount ++
        }
      })
      if(memberCount === selectedList.length){
        setAllChecked(true);
      } 
      
    } else {
      setAllChecked(false);
      selectedList = selectedList.filter(ele => ele.beneFitsId !== data.beneFitsId);
      let ids = checkedID.filter(ele => ele !== data.beneFitsId);
      
      setCheckedID(ids);
      setSelectedMemberList(selectedList);
    } 
    props.getSelectedMemberList(selectedList);
    dispatch(storeAllSelectedMember(selectedList));
  }
/* istanbul ignore next */
  const changeToScreen = (row, buttonText) => {
    let selectedList = JSON.parse(JSON.stringify(planProviderSelectedData));
    if(selectedList.length === 0) {
      selectedList.push(
        {
        'beneFitsId':row.beneFitsId, 
        'planAndProviderSelection':row.planAndProviderSelection, 
        'plan':row.plan, 
        'provider':row.provider,
        'selectForEnrolled':true,
        }
      );
    } else {

      if(!selectedMembersIDS.includes(row.beneFitsId)){
        selectedList.push(
          {
          'beneFitsId':row.beneFitsId, 
          'planAndProviderSelection':row.planAndProviderSelection, 
          'plan':row.plan, 
          'provider':row.provider,
          'selectForEnrolled':true,
          }
        );
      }
      
    }
      
    setSelectedMemberList(selectedList);
    dispatch(storeAllSelectedMemberData(selectedList));
    dispatch(resetProviderData());
    dispatch(resetPlanAndProviderData(undefined));
    dispatch(storeSelectedProviderData(undefined));
    
    //resetProviderData resetPlanAndProviderData
    dispatch(storeSelectedBenifitId(
      row.beneFitsId
  ));
  
      if(row.openForEnrollment === "N" && buttonText === "Change Provider"){
       props.handleStep(2,null,3) 
      }
      else{ 
        dispatch(getSelectedBenefitsData(undefined));
        dispatch(getSelectedPlan(undefined));
        dispatch(getStoreSelectedBenefitsID(undefined));
        dispatch(getDisplaySlider(undefined));
        dispatch(storeSelectedBenifitId(undefined)); 
       props.handleStep(1,null,2);
      } 
  }
  /* istanbul ignore next */
  const changeDateFormat = (fieldKey, fieldValue)=> {
    let dateValue;
    if(fieldKey === "dateOfBirth") { 
      dateValue = fieldValue.split('-');
      return dateValue = [dateValue[1],dateValue[2],dateValue[0]].join('/');
    } else {
      return fieldValue;
    }
   }

  // This methods takes the row data and creates TD
  const renderTableCell = (row, mapKey, planStatus) => {
    //row.openForEnrollment = "N";
    return (
      mapKey &&
      mapKey.map((key,index) => {
        /* if((props.enablePlanProviderChangebtn && row.openForEnrollment == 'Y') || row.selectForEnrolled === true) {
          props.enablePlanProviderChangebtn(true);
        } */
        if((props.enablePlanProviderChangebtn && row.planAndProviderSelection == 'YES')) {
          props.enablePlanProviderChangebtn(false);
        } 
        if (key.nested === true) {
          
          if (row.planAndProviderSelection === 'YES' ) {
            return (
              <>
              <TableCell align="center" key={row[key.field][key.nestedData.field]}>
                <div className='d-flex justify-content-between two-col align-items-center'>
                  <div className="show-mobile text-capitalize font-weight-bold ">{key.text}:</div>
                  <div key={key.btn && key.btnData && key.btnData.btnText}>
                    {row[key.field][key.nestedData.field]}
                  </div>
                  
                  <div className='hide-mobile'key={key.btn && key.btnData && key.btnData.btnText}  >
                    {key.btn && key.btnData && <Button disabled={key.btnData.btnText === "Change Plan" && row.openForEnrollment === "N"? true :false} className='btn-dark small ml-1 ripple' onClick={() => changeToScreen(row, key.btnData.btnText)} >{key.btnData && key.btnData.btnText} </Button>}
                  </div>
                </div>
              </TableCell>
              
              <div key={key.btn && key.btnData && key.btnData.btnText} className='show-mobile mobile-block tab-btn-align'>
                  {key.btn && key.btnData && <Button disabled={key.btnData.btnText === "Change Plan" && row.openForEnrollment === "N"? true :false} className='btn-dark small ml-1 ripple' onClick={() => changeToScreen(row, key.btnData.btnText)} >{key.btnData && key.btnData.btnText} </Button>}
              </div>
              </>);
          } else {
            
            return (
              <>
              <TableCell align="center" key={planStatus[key.field]}>
                <div className='d-flex justify-content-between two-col align-items-center'>
                  <div className="show-mobile text-capitalize font-weight-bold ">{key.text}:</div>
                  <div key={planStatus[key.field]}>
                    {planStatus[key.field]}
                  </div>
                  <div key={key.btn && key.btnData && key.btnData.alternateText} className='hide-mobile'>
                    {key.btn && key.btnData && <Button className='btn-outline-dark small ml-1 ripple' onClick={() => changeToScreen(row)} >{key.btnData && key.btnData.alternateText} </Button>}
                  </div>
                </div>
              </TableCell> 
              <div key={key.btn && key.btnData && key.btnData.alternateText} className='show-mobile mobile-block tab-btn-align'>
                    {key.btn && key.btnData && <Button className='btn-outline-dark small ml-1 ripple' onClick={() => changeToScreen(row)} >{key.btnData && key.btnData.alternateText} </Button>}
              </div>             
            </>
            );
          }
        } else {
          if(key.field ==='planAndProviderSelection' && row[key.field] === 'NO' ) {
            return (
              <TableCell align="center" key={planStatus['notEnrolled']}>
              <div className='d-flex justify-content-between two-col '>
                <div className="show-mobile text-capitalize font-weight-bold ">{key.text}:</div>
                <div>{planStatus['notEnrolled']}</div>
                </div>
              </TableCell>);
          } else if(key.field ==='planAndProviderSelection' && row[key.field] === 'YES') {
            return (
              <TableCell align="center" key={planStatus['enrolled']}>
              <div className='d-flex justify-content-between two-col'>
                <div className="show-mobile text-capitalize font-weight-bold">{key.text}:</div>
                <div>{planStatus['enrolled']}</div>
              </div>
              </TableCell>);
          } else {
            return (
              <TableCell align="center" key={row[key.field]}>
              <div className='d-flex justify-content-between two-col'>
                <div className="show-mobile text-capitalize font-weight-bold ">{key.text}:</div>
                <div className="plan-provider-font ">{changeDateFormat(key.field, row[key.field])}</div>
              </div>
              </TableCell>)
          }
          
        }
      })
    );
  };

  // Adding checkbox to Header 
  const renderHeaderCheckboxCell = () => {
    return (
        <Checkbox
          checked={allChecked}
          align="center"
          onChange={onSelectAllClick}
          inputProps={{ 'aria-label': 'primary checkbox' }}
          disabled={selectedMemberCount === 0 ? true:false}
        />
    );
  };

  // Adding checkbox to each row
  const renderCheckboxCell = (row) => {
    
    let checked, canEnroll;
    //if(row.planAndProviderSelection !== 'NO' || row.openForEnrollment !== 'Y') {
    if(row.planAndProviderSelection !== 'NO') {
      checked = true;
      canEnroll = true;
    } 
    checkedID.includes(row.beneFitsId) ?  checked = true :  checked = false; 
    return (
      <Checkbox
        checked={checked}
        disabled={canEnroll}
        inputProps={{ 'aria-label': 'primary checkbox' }}
        onChange={() => { changeCheckboxState(row, !checked) }}
      />
    );
  };

  const renderMemberTable = (rows, cols, isSelectableColumnRow, planStatus) => {
    return (
      <TableContainer component={Paper} className="cp-expandable-table">
        <Table aria-label="collapsible table">
          <TableHead className='hide-mobile'>
            <TableRow>
              {isSelectableColumnRow && 
                <TableCell>
                  {renderHeaderCheckboxCell()}
                  <p className="custom-dashboard-th-hide">{"."}</p>
                </TableCell>}
              {cols &&
                cols.map((col, index) => {
                  return (
                    <TableCell align="right" key={index}>
                      {col.text}
                    </TableCell>
                  );
                })}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows && rows.map((row, index) => {
              return (
              <TableRow>
                {isSelectableColumnRow && (
                  <TableCell align="center" key={index}className='checkbox-row'>
                    {renderCheckboxCell(row)}
                  </TableCell>
                )}
                {renderTableCell(row, cols, planStatus)}
              </TableRow>)
            })}
          </TableBody>
        </Table>
      </TableContainer>
    )
  }

  useEffect(() => {
    setSelectedMemberList(props.selectedHealthCareBenefits);
    props.getSelectedMemberList &&  props.getSelectedMemberList(props.selectedHealthCareBenefits);
        
	}, [props.selectedHealthCareBenefits && props.selectedHealthCareBenefits.length > 0]);
	
  return (
    renderTableData()
  );
};
export default PlanProviderTableComponent