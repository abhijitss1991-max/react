/*
 * This component is used to render
 * content of dashboard inbox notifications.
 */

import React, {useEffect, useState} from "react";
import { withRouter } from "react-router-dom";
import moment from 'moment';
import { Container, Row, Col, Button, Card, Form, Accordion, Pagination } from "react-bootstrap";
import { shallowEqual, useSelector, useDispatch } from "react-redux";
//import ReactCollapsingTable from 'react-collapsing-table';
import DashboardNotificationListActions from '../../actions/dashboardNotificationList/dashboardNotificationListActions';
import PropTypes from "prop-types";
import * as types from '../../constants/inputTypes';
import FormInput from '../materialUI/formInput/formInput';
import FormDatePicker from '../materialUI/formDatePicker/formDatePicker';
import ExpandableTable from "../expandableTable/expandableTable";

import "./dashboardInboxNotificationContent.less";
import Loader from "../loader/loader";
import ErrorMessage from "../errorMessage/errorMessage";
import DataNotFound from "../dashboardMyBenefitsComponent/dataNotFound";
import Storage from "../../utils/storage";
import NotificationsInbox from '../../containers/notificationsInbox/notificationsInbox';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import CONFIG from "../../config/index";
import {initialState} from '../../reducers/initialState';
import {stringToDate, getActuallHours} from '../dashboardMyBenefitsComponent/myBenefitUtil';

import { version } from "less";
import { ContactlessOutlined, ContactsOutlined } from "@material-ui/icons";
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill";
import createSetIntervalPolyFill from "../../createSetIntervalPolyFill";

var rowPerPageJson;
var noDataFound = false;
const DashboardInboxNotificationContent = props => {

  const {
    handleBlur,
    backToInbox,
    clearId,
    langCode
  } = props;

  const dispatch = useDispatch();

  const inboxNotificationListReducerData = useSelector(
    state => state.inboxNotificationListReducer
  );
  
  //for accordians in mobile view
  const [accordians, setAccordians] = useState(null);

  //Below const are for pagination
  const [dataGrid, setDataGrid] = useState([]) //Set initial grid
  const [dataFilterGrid, setDataFilterGrid] = useState([]) //Set initial grid
  const [count, setCount] = useState(0);
  const [dataFound, setDataFound] = useState(true)
  const [pageNumbers, setPageNumbers] = useState([]);
  const [formData, setFormData] = useState(null);
  const [readMsg, setReadMsg] = useState(false);
  const [formErrors, setFormErrors] = useState(null);
  const [errorCount,setErrorCount] = useState(0);
  const [msgId,setMsgId] = useState(null);
  const [recieveDate, setRecieveDate] = useState(null)
  const [changeOfState, setChangeOfState] = useState(false);
  const [stateBackToInbox, setStateBackToInbox] = useState(null);
  const [isSearchDisabled, setIsSearchDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  //const [isFilterSearch, setIsFilterSearch] = useState(false)
  //call Notification Services for Rendering the table here
  useEffect(() => {
    
    const getStoreData = async () => {
      await DashboardNotificationListActions.loadNotificationListPage(
        dispatch,
        Storage.getItem("defaultLangCode") !== undefined &&
          Storage.getItem("defaultLangCode")
      );
      await DashboardNotificationListActions.fetchNotificationList(dispatch);
    };
    getStoreData();
    if(clearId){
      initialState.notificationInitialData.localRcvDate = null;
      initialState.notificationInitialData.localMsgId = null;
      setRecieveDate(null);
      setMsgId(null);
      setReadMsg(false);
      //setFormData({});
      //formDataSet = [];
    }
    //Service calls
    setStateBackToInbox(backToInbox);

    /**
     * Perform functionality if msgId is already available, for language change in read notification
     */
    if(!backToInbox && initialState.notificationInitialData.localRcvDate && initialState.notificationInitialData.localMsgId){
      setReadMsg(true);
    }
    setIsSearchDisabled(Object.values(initialState.notificationInitialData.formDataSet).every(x => x === null || x === ''));
    // console.log(initialState.notificationInitialData.localFilterGrid);
    // if(initialState.notificationInitialData.localFilterGrid.length > 0){
    //   setDataFilterGrid(initialState.notificationInitialData.localFilterGrid);
    //   setDataGrid(initiallArr(initialState.notificationInitialData.localFilterGrid, 10));
    // }
    
    
    /**
     * To check if form data already available
     */
     if(Object.keys(initialState.notificationInitialData.formDataSet).length != 0){
      setFormData(initialState.notificationInitialData.formDataSet);
      setIsSearchDisabled(false);
      if(noDataFound){
        setDataFound(false);
      }else{
        setIsLoading(true)
        /**
         * Below set timeout is required as we need to call filter button dynamically
         * when user comes back from readNotifcation component or change language.
         * To show the filter result on newly fetched API data.
         */
         createSetTimeoutPolyFill(() => {
          setIsLoading(false);
          if(document.getElementsByClassName('search-btn')){
            document.getElementsByClassName('search-btn')[0].click();
          }
          //filterSearchClk();
        },1000);       
      }
    }

    if(initialState.notificationInitialData.formErrorss && 
      Object.values(initialState.notificationInitialData.formErrorss).some(x => !x.isValid )){
      setFormErrors(initialState.notificationInitialData.formErrorss);
      setIsSearchDisabled(true);
    }
    //Below code is to clear notification list when component unmount
    return () => {
        DashboardNotificationListActions.clearNotificationList(dispatch);
        //setFormData({});
        //formDataSet = [];
      };


  }, [langCode]);

  const scrollToTop = () => {
    document.getElementsByClassName('notificationIntro-content')[0].scrollIntoView({behavior: "smooth"});
	}
  

  //Below functions(getKeyForAccordian, toggleAccordian & renderAccordian) are for grid mobile view
  const getKeyForAccordian = (columns,key)=>{
		const keyForAccordian = columns.filter(el => el.accessor === key)
		if(keyForAccordian.length > 0 && keyForAccordian[0].label){
			return keyForAccordian[0].label
		}
	}

  const toggleAccordian = (i) => {
		let accordiansObj;
		if (accordians) {
			accordiansObj = { ...accordians };
			for (const accordian in accordiansObj) {
				if (accordian !== `accordian-${i}`) {
					accordiansObj[accordian] = false;
				}
			}
			accordiansObj[`accordian-${i}`] = !accordiansObj[`accordian-${i}`];
		} else {
			accordiansObj = {};
			accordiansObj[`accordian-${i}`] = true;
		}
		setAccordians(accordiansObj);
	}

  /**
 * Function Name: notificationCustomCell
 * Below function is to modify cells of notification table
 * @param {*} field row key name
 * @param {*} fieldVal row key value
 * @param {*} attachment attachment details
 * @param {*} newText New text from JSON
 * @param {*} newMsgInd New msg indicator
 * @param {*} impInd Important indicator
 * @param {*} impTagIcon important tag icon
 * @returns 
 */
const notificationCustomCell = (field, fieldVal, attachment, newText, newMsgInd, impInd, impTagIcon) => {
  switch(field){

    case "attachmentInd":
      if(fieldVal === 'Y'){
        return (<span className='attachmentIcon notification-text1'>
              <img src={attachment.icon} alt={attachment.attachmentText} /> &nbsp;
              {attachment.attachmentText}</span>);
      }else{
        return (<span className='attachmentIcon notification-text1'>{attachment.attachmentText}</span>);
      }
      
    case "receivedDate":
      return convetToDate(fieldVal);

    default:
      return fieldVal
  }
}
  /**
   * renderAccordian: use to convert grid to accordion view
   * @param {*} rows row information
   * @param {*} columns column information
   * @param {*} expandIcon expand icon
   * @param {*} collapseIcon collapse icon
   * @param {*} forAttachments attachment details
   * @returns Accordion view of grid
   */
  const renderAccordian = (rows,columns, expandIcon, collapseIcon, forAttachments, isNewText, impTagIcon ) => {
		return (
			<Accordion defaultActiveKey="0">
				{rows.map((row, i) =>
					<Card key={`${row.messageId}-${i}`}>
						<Accordion.Toggle as={Card.Header}
							eventKey={row.messageId}
							tabIndex={0}
							onClick={() => toggleAccordian(i)}
							onKeyUp={(e) => {
								const keyCode = e.keyCode || e.which;
								if (keyCode === 13) {
									toggleAccordian(i);
								}
							}}
							className="px-2">
							<div className="d-flex justify-content-start align-items-center">
              <div className="ml-2">
									{(accordians &&
										accordians[`accordian-${i}`]) ? 
                    <img src={collapseIcon} alt="expand" className="mr-2" /> : 
                    <img src={expandIcon} alt="collapse" className="mr-2" />}
								</div>
								<div className="pl-1">
									<div className="application-header-title">
										{getKeyForAccordian(columns, 'sender')}
									</div>
									<div className="application-header-text">
										{row['readInd'] === 'N' ? <strong>{row.sender}</strong> : row.sender}
                    &nbsp;{row['importantTag'] === 'Y' ? <span className='attachmentIcon'><img src={impTagIcon} alt='imp-tag'/></span> : ''}
                    &nbsp;{row['newMessageInd'] === 'Y' ? <span className='new-msg'>{isNewText}</span> : ''}
									</div>
								</div>
							</div>
							</Accordion.Toggle>
              <Accordion.Collapse eventKey={row.messageId} className={`collapse ${(accordians &&
							accordians[`accordian-${i}`]) ?
							'show' : ''}`}
              onClick={() => handleRowClick(row.messageId, row.receivedDate)}>
							<Card.Body className="my-0">
								{columns.map((col, key) => {
									//let appStatus = props.application.table.programStatus.find(obj => obj.text === row.programStatus).value;
										return (
											<div className="mb-4" key={key}>
												<div className="application-header-title">
													<strong>{col.text}</strong>
												</div>
												<div className="application-header-text ">
                          {
                            notificationCustomCell(col.field, 
                              row[col.field], 
                              forAttachments[0],
                              isNewText,
                              row['newMessageInd'],
                              row['importantTag'], impTagIcon)
                          }
                        
                        </div>
											</div>
										);
								})}
							</Card.Body>
						</Accordion.Collapse>
					</Card>
				)
				}
			</Accordion>
		)
	}

  const convetToDate = (dateString) => {
    let dateObject = stringToDate(dateString);
    return dateObject.formattedDate;
  }

  //Destructing the core data from Store
  const {
    loading,
    error,
    notificationListPageData,
    fetchNotificationGridData
  } = inboxNotificationListReducerData;

  //setting variable after receiveing data from service
  let inboxNotificationGridData = fetchNotificationGridData && fetchNotificationGridData.notificationBean;

  //Sorting notifications based on received date
  if(inboxNotificationGridData){
    inboxNotificationGridData = inboxNotificationGridData.sort(function(a,b){
      // Turn your strings into dates, and then subtract them
      // to get a value that is either negative, positive, or zero.
      let bRecvDate = stringToDate(b.receivedDate);
      let aRcvDate = stringToDate(a.receivedDate)
      return bRecvDate.dateValue - aRcvDate.dateValue;
    });
  }

  //slicing the data here for specific use
  const notificationListContent = notificationListPageData &&
    notificationListPageData.content &&
    notificationListPageData.content.sections;

  const notificationListConfig = 
    notificationListPageData &&
    notificationListPageData.config

  /**
   * Function Name: customPaging
   * Params: step -step clicked by user
   *         rowsPerPage - No. of rows need to display in each page
   *         grid - 
   * Functionality: function is called when pagination buttons are clicked
   * **/
  
  const customPaging = (step, rowsPerPage, isFLoad, grid) => {
    let pagedGrid = [];
    let pageCount;    
    let pageNum = [];
    setAccordians(null);
    // Setting page number
    if(grid){
      for (let i = 1; i <= Math.ceil(grid.length / rowsPerPage); i++) {
        pageNum.push({index: i, class: ''});
      }
      //initializing page numbers.
      initialState.notificationInitialData.pageNumber = pageNum;
    }else{
      //using pageNumber when grid is not passed
      //for resetting class value
      initialState.notificationInitialData.pageNumber.forEach(p => {
        p.class = '';
      });
      pageNum = initialState.notificationInitialData.pageNumber;
    }

    if(step == 'next'){ //if next is clicked in pagination
      if(count === pageNum[pageNum.length-1].index){
        return false
      }
      setCount(count + 1);
      pageNum[count].class = 'active'
      pageCount = (count + 1);
      
      
    } else if(step == 'pre'){ //if previous button is clicked
      if(count - 1 === 0){
        return false
      }
      setCount(count - 1)
      pageNum[count - 2].class = 'active'
      pageCount = (count - 1);
      
    } else{ //if page buttons are cliked
      pageCount = step;
      pageNum[step - 1].class = 'active'
      setCount(step);
    }
    if(!isFLoad){
      if(pageNum[0].class === 'active'){
        document.getElementById('next-paging').classList.add('disabled');
        document.getElementById('next-paging').tabIndex="-1";
      }else{
        document.getElementById('next-paging').classList.remove('disabled');
        document.getElementById('next-paging').tabIndex="0";
      }
      
      if(pageNum[pageNum.length - 1].class === 'active'){
        document.getElementById('pre-paging').classList.add('disabled');
        document.getElementById('pre-paging').tabIndex="-1";
      }else{
        document.getElementById('pre-paging').classList.remove('disabled');
        document.getElementById('pre-paging').tabIndex="0";
      }
    }
    //Below code is to take required rows to display
    const indexOfLastItem = pageCount * rowsPerPage;
    const indexOfFirstItem = indexOfLastItem - rowsPerPage;
    if(dataFilterGrid.length > 0){
      pagedGrid = dataFilterGrid.slice(indexOfFirstItem, indexOfLastItem);
    }else{
      pagedGrid = inboxNotificationGridData.slice(indexOfFirstItem, indexOfLastItem);
    }
    setPageNumbers(pageNum) // setting page number in pagination
    setDataGrid(pagedGrid) // setting array to display
    //SetTimeout is added to avaoid double click on page number click
    createSetTimeoutPolyFill(()=>{
      if(document.getElementsByClassName('notificationIntro-content')[0] && !isFLoad){
        scrollToTop();
      }
    }, 200)
    
  };

  /**
   * Function Name: filterSearchClk
   * Params: nil
   * Functionality: To filter array based on search criteria. This is called on click of search.
   * **/
  const filterSearchClk = () => {
    if(errorCount <= 0){
      notificationListContent && notificationListContent.forEach(a => {
        rowPerPageJson = a.content && a.content.table && a.content.table.rowsEachPage;
      });
      //destructing form values
      const{ from, subject, fromDate, toDate} = initialState.notificationInitialData.formDataSet;
      
      var arr = [];
      var valArr = [];
      //Below conditions are to take data to filter
      if(from){
        arr.push('sender');
        valArr.push(from.toLowerCase().trim());
      }
      if(subject){
        arr.push('subject');
        valArr.push(subject.toLowerCase().trim());
      }
      if(fromDate && toDate){
        //get all dates between to and from from array
        inboxNotificationGridData.forEach(g => {
          var d = stringToDate(g.receivedDate);
          var toDateHours = toDate && getActuallHours(toDate)
          var fromDateHours = fromDate && getActuallHours(fromDate)
          if(getActuallHours(d.dateValue) <= toDateHours && getActuallHours(d.dateValue) >= fromDateHours){
            valArr.push(g.receivedDate.toLowerCase().trim());
          }
        })
        arr.push('receivedDate');
      }else if(fromDate || toDate){
        inboxNotificationGridData.forEach(g => {
          var d = stringToDate(g.receivedDate);
          var toDateHours = toDate && getActuallHours(toDate)
          var fromDateHours = fromDate && getActuallHours(fromDate)
          if(getActuallHours(d.dateValue) <= toDateHours || getActuallHours(d.dateValue) >= fromDateHours){
            valArr.push(g.receivedDate.toLowerCase().trim());
          }
        })
        //valArr.push(aaa);
        arr.push('receivedDate');
      }

      //Below block is to filter array
      var keys = arr;
      var values = valArr;
      
      //if condition is for wild search of subject
      if(keys.length === 1 && keys[0] === 'subject'){
        var result = inboxNotificationGridData.filter((e) => {
          var sub = e['subject'].toLowerCase();
          var val = valArr[0].toLowerCase();
          var isWordExist = sub.includes(val);
          return isWordExist;
        });
      }else{
        var result = inboxNotificationGridData.filter(function(e) {
          return keys.every(function(a) {
            return values.includes(e[a].toLowerCase().trim())

          })
        })
      }

      //var chekFilterArr = initiallArr(result, 2);
      if(result.length > 0){
        setDataFound(true);
       // initialState.notificationInitialData.localFilterGrid = result;
        noDataFound = false
      }else{
        setDataFound(false);
       // initialState.notificationInitialData.localFilterGrid = [];
        noDataFound = true;
        return false;
      };

      setDataGrid(initiallArr(result, rowPerPageJson));
      setDataFilterGrid(result);
      if(document.getElementsByClassName('notificationIntro-content')[0]){
        scrollToTop();
      }
    }
  }

  /**
   * Function Name: handleDTChange
   * @param {*} e : event
   * @param {*} field : field
   * Below function is to handle date change event
   */
  const handleDTChange = (e, field) => {
    //Setting form fields
    //formData[field.name] = e;
    initialState.notificationInitialData.formDataSet[field.name] = e;
    setFormData(initialState.notificationInitialData.formDataSet)
    setIsSearchDisabled(Object.values(initialState.notificationInitialData.formDataSet).every(x =>{return (x === null || x === '')}));
    //Date validation
    if(initialState.notificationInitialData.formDataSet.fromDate && initialState.notificationInitialData.formDataSet.toDate){
      var fieldName = field.name
      let checkDate = moment(initialState.notificationInitialData.formDataSet.toDate).isSameOrAfter(initialState.notificationInitialData.formDataSet.fromDate);
      if(!checkDate){
        setFormErrors(v => (
          {...v,
            [fieldName] :
            { isValid :false,
              errorMessage:field.validations[0].errorMessage
            }
          }
        )
        );
        // formErrorss = {...formErrorss, [fieldName]:  { isValid :false,
        //   errorMessage:field.validations[0].errorMessage
        // }}
        setErrorCount(1);
        setIsSearchDisabled(true);
        //formErrorss = formErrors;
      }else{
        setFormErrors(v => (
          {...v,
            ["fromDate"] :
            { isValid :true,
              errorMessage:''
            },
            ["toDate"] :
            { isValid :true,
              errorMessage:''
            }
          }
        )
        );
        setErrorCount(0);
        setIsSearchDisabled(false);
        //formErrorss = formErrors;
      }
      
    }else{
      var fieldName = field.name
      setFormErrors(v => (
        {...v,
          ["fromDate"] :
          { isValid :true,
            errorMessage:''
          },
          ["toDate"] :
          { isValid :true,
            errorMessage:''
          }
        }
      )
      );
      //formErrorss = formErrors;
      setErrorCount(0);
      setIsSearchDisabled(false);
    }
    
  

  }

  /**
   * Function Name: handleFieldChange
   * @param {*} e event
   * @param {*} field field
   * Below function is to handle input field change event
   */
  const handleFieldChange = (e, field) => {    
    setChangeOfState(!changeOfState)
    //formData[field.name] = e.target.value;
    initialState.notificationInitialData.formDataSet[field.name] = e.target.value;
    setFormData(initialState.notificationInitialData.formDataSet);
    if(errorCount > 0){
      setIsSearchDisabled(true)
    }else{
      setIsSearchDisabled(Object.values(initialState.notificationInitialData.formDataSet).every(x => x === null || x === ''));
    }
  }

  //Below code is to get form fields from JSON
  const getFormFields = (field, index) => {
    initialState.notificationInitialData.formErrorss = formErrors;
    switch (field.fieldType && field.fieldType.toUpperCase()) {
      case types.INPUT:
        if (field.dataType === 'date') {
          return (
            <Form.Group
              key={index}
              as={Col}
              className={`input-root col-md-3 col-12 primary-fields calendar-i ${field.className ? field.className : ''}`}
            >
              <FormDatePicker
                field={field}
                fieldError={
                  formErrors
                  && formErrors[field.name] && !formErrors[field.name].isValid
                }
                errorMessage={
                  formErrors
                  && formErrors[field.name] && field.validations && field.validations[0].errorMessage
                }
                formData={formData && formData[field.name] ? formData[field.name] : null}
                isClearable={true}
                handleDateChange={/* istanbul ignore next */(e) => handleDTChange(e, field)}
                handleBlur={handleBlur}
              />
            </Form.Group>
          );
        } else {
          return (
            <Form.Group
              key={index}
              as={Col}
              className={`input-root col-md-3 col-12 primary-fields ${field.className ? field.className : ''}`}
            >
              <FormInput
                field={field}
                fieldError={
                  formErrors
                  && formErrors[field.name] && !formErrors[field.name].isValid
                  
                }
                errorMessage={
                  formErrors
                  && formErrors[field.name] && field.validations && field.validations[0].errorMessage
                }
                formData={formData && formData[field.name] ? formData[field.name] : ''}
                handleChange={/* istanbul ignore next */(e) => handleFieldChange(e, field)}
                handleBlur={handleBlur}
              />
            </Form.Group>
          );
        }

      case types.PARAGRAPH:
        return (
          <Form.Group
            key={index}
            as={Col}
            md={12}
            className={`text-md-${field.textAlign} text-center p-root ${field.className ? field.className : ''}`}
          >
            <Form.Label>
              {htmlToReactParser.parse(field.defaultValue)}
            </Form.Label>
          </Form.Group>
        );
      default:
        /* istanbul ignore next */
        return null;
    }
  };

  //Function to clear search fileds
  const clearSearchClk = () => {
    setFormData([]);
    initialState.notificationInitialData.formDataSet = [];
    setFormErrors(null);
    setErrorCount(0);
    initialState.notificationInitialData.formErrorss={};
    setIsSearchDisabled(true);
    setDataFound(true);
    setDataFilterGrid([]);
    //initialState.notificationInitialData.localFilterGrid = [];
    notificationListContent.forEach(a => {
      rowPerPageJson = a.content && a.content.table && a.content.table.rowsEachPage;
    });
    setDataGrid(initiallArr(inboxNotificationGridData, rowPerPageJson));
  }

  /**
   * Function Name: handleRowClick
   * @param {*} msgId : messag id that should go to read notificaion 
   * functionality: read notification
   */
  const handleRowClick = (msgId, receivedDate) => {
    setChangeOfState(!changeOfState)
    initialState.notificationInitialData.localMsgId = msgId;
    initialState.notificationInitialData.localRcvDate = receivedDate;
    setMsgId(msgId);
    setRecieveDate(receivedDate)
    setReadMsg(true);
    setStateBackToInbox(false);
  }

  /**
   * Below function is to fade out New tag after defined seconds
   */
  const fadeOutEffect = () => {
    const {setIntervalPolyFill, clearIntervalPolyFill} = createSetIntervalPolyFill();
    var fadeTarget = document.getElementsByClassName("new-msg");

    var fadeEffect = setIntervalPolyFill(function () {
      for(var i=0; i < fadeTarget.length; i++){
          if (!fadeTarget[i].style.opacity) {
              fadeTarget[i].style.opacity = 1;
          }
          if (fadeTarget[i].style.opacity > 0) {
              fadeTarget[i].style.opacity -= 0.1;
          } else {
            clearIntervalPolyFill(fadeEffect);
          }
        }
    }, 50);
  }

  //Below code is to set inital notification grid to dispaly
  const initiallArr = (defaultArr, rowPerPage) => {
    var fieldName = '';
    var initFormErrors = {};
    if(fieldName){
      initFormErrors[fieldName]= {'isValid':true, 'errorMessage':''};
    }
    if(notificationListContent){
      notificationListContent.forEach(a => {
        a.content && a.content.primaryFields && a.content.primaryFields.forEach(pf => {
          fieldName = pf.name;
          if(fieldName){
            initFormErrors[fieldName]= {'isValid':true, 'errorMessage':''};
          }
        });
        
      });
    }
    if(initialState.notificationInitialData.formErrorss && Object.keys(initialState.notificationInitialData.formErrorss).length != 0){
      setFormErrors(initialState.notificationInitialData.formErrorss);
    }else{
      setFormErrors(initFormErrors);
    }
    // if(formDataSet){
    //   filterSearchClk();
    // }
    var newInitialArr = defaultArr.filter((e, i) => i < rowPerPage);
    customPaging(1, rowPerPage, true, defaultArr);
    return newInitialArr;
  }
  if(readMsg && initialState.notificationInitialData.localMsgId 
    && initialState.notificationInitialData.localRcvDate){
    return <NotificationsInbox 
    messageId={initialState.notificationInitialData.localMsgId ? 
      initialState.notificationInitialData.localMsgId : msgId} 
      recieveDate={initialState.notificationInitialData.localRcvDate}
      langCode={props.langCode}/>
  }else{
    return (
    <React.Fragment>
      {loading ? (
        <Loader />
      ) : (
        <React.Fragment>
          {error ? (
            <ErrorMessage text={ERROR_MESSAGES[Storage.getItem("defaultLangCode")
            ? Storage.getItem("defaultLangCode") : CONFIG.defaultLang]} />
          ) : (
            <React.Fragment>
              <Container fluid
        id={`${initialState.notificationInitialData.notificationListConfig && initialState.notificationInitialData.notificationListConfig.id}`}
        className={`dashboard-inbox-notifications-content-container
        ${initialState.notificationInitialData.notificationListConfig && initialState.notificationInitialData.notificationListConfig.theme || "theme-background-light"}
        ${initialState.notificationInitialData.notificationListConfig && initialState.notificationInitialData.notificationListConfig.height || "tall"}`}
      >
        
        <Row>
          {notificationListContent && notificationListContent.map((section, i) => {
            return (
              <Col
                id={section.config.id}
                lg={
                  initialState.notificationInitialData.notificationListConfig && initialState.notificationInitialData.notificationListConfig.columns === "2"
                    ? 6
                    : initialState.notificationInitialData.notificationListConfig && initialState.notificationInitialData.notificationListConfig.columns === "3"
                      ? 4
                      : initialState.notificationInitialData.notificationListConfig && initialState.notificationInitialData.notificationListConfig.columns === "4"
                        ? 3
                        : 12
                }
                md={12}
                sm={12}
                key={`inbox-section-${section.config.id}-${i}`}
              >
                <div
                  className={`notificationIntro-content ${section.config.theme ||
                    "theme-background-light-grey"}`}
                >
                  {section.content.paragraph ? (
                    <div className="notificationIntro-paragraph text-center">
                      {section.content.paragraph.text ? (
                        <React.Fragment>
                          {section.content.paragraph.text}
                        </React.Fragment>
                      ) : (
                        ""
                      )}
                    </div>
                  ) : (
                    ""
                  )}
                  <Form className="" noValidate>
                  <Row className="added-margin">
                  <div className="col-lg-12 col-md-12 col-sm-12">
                    {section.content.headline ? (
                        <div className="notificationIntro-header">
                          {section.content.headline.text ? (
                          <h4 className="notificationIntro-header-text">
                            {section.content.headline.text}
                          </h4>
                      ) : (
                        ""
                      )}
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                    <div className="col-lg-12 col-md-12 col-sm-12">
                      {section.content.primaryFields ? (
                        <div className="notificationIntro-paragraph">
                          
                            <Form.Row>
                              {
                                section.content.primaryFields.map((elem, index) => 
                                getFormFields(elem, index))
                              }
                            </Form.Row>
                          
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                    <div className="col-lg-12 col-md-12 col-sm-12 align-right">
                      {section.content.primaryButton ? (
                        <div className="notificationIntro-button">
                          {section.content.primaryButton.text ? (
                            <Button
                              variant="dark"
                              className="inbox-document-button search-btn"
                              onClick={ () =>
                                filterSearchClk(section)
                              }
                              disabled={isSearchDisabled}
                            >
                              {section.content.primaryButton.text.toUpperCase()}
                            </Button>
                          ) : (
                            ""
                          )}
                          {section.content.clearButton && section.content.clearButton.text ? (
                            <Button
                              variant="grey"
                              className="inbox-document-button"
                              onClick={ () =>
                                clearSearchClk()
                              }
                            >
                              {section.content.clearButton.text.toUpperCase()}
                            </Button>
                          ) : (
                            ""
                          )}
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                    </Row>
                  </Form>
                  {isLoading ? '':
                  section.content &&
                    section.content.table && inboxNotificationGridData && dataFound ? (
                      <React.Fragment>
                        <div className='d-none d-lg-block padding-top-4'>
                            <ExpandableTable
                              rows={dataGrid.length > 0 ? dataGrid : 
                                initiallArr(inboxNotificationGridData, section.content.table.rowsEachPage)}
                              cols={
                                section.content.table.headers
                              }
                              forAttachments={section.content.table.forAttachments}
                              isRowClickable={section.content.table.isRowClickable}
                              isNewText={section.content.table.isNewText}
                              handleClick={handleRowClick}
                              impTagIcon={section.content.table.impTagIcon}
                            />
                        </div>
                        <div className = 'd-lg-none d-block padding-top-4'>
                        <div style={{display:'none'}}>{createSetTimeoutPolyFill(()=>{fadeOutEffect()}, parseInt(section.content.table.hideAfterSecs)*1000)}</div>
                          {
                            renderAccordian(dataGrid.length > 0 ? dataGrid : 
                            initiallArr(inboxNotificationGridData, section.content.table.rowsEachPage),
                            section.content.table.headers,
                            section.content.table.mblExpandIcon, 
                            section.content.table.mblCollapseIcon, 
                            section.content.table.forAttachments, 
                            section.content.table.isNewText,
                            section.content.table.impTagIcon
                            )}
                        </div>
                        {section.content.table.isCustomPagination && pageNumbers.length > 1 ? 
                        <div className = 'custom-pagination'>
                          <span className = 'next disabled' id="next-paging" tabIndex="-1" onClick={() => customPaging('pre', section.content.table.rowsEachPage, false)}>{section.content.table.paginPrevIcon}</span>
                          {pageNumbers.map(number => {
                            return (
                              <span tabIndex="0" className = {`page-num ${number.class}`} onClick={() => customPaging(number.index, section.content.table.rowsEachPage, false)}>
                                {number.index}
                              </span>
                            )
                          })}
                          <span tabIndex="0" className = 'pre'  id="pre-paging" onClick={() => customPaging('next', section.content.table.rowsEachPage, false)}>{section.content.table.paginNextIcon}</span>
                        </div>
                        : ''}
                      </React.Fragment>
                    ) : 
                    section.content &&
                      section.content.table && (!dataFound) ? (
                        <>
                      <DataNotFound
                        text={section.content.table.datanotfound.text}
                        variant={section.content.table.datanotfound.type}
                        style={section.content.table.datanotfound.style}
                    />
                    </>
                    ):
                    section.content &&
                      section.content.table && (fetchNotificationGridData.statusCode === 204) ? (
                        <>
                      <DataNotFound
                        text={section.content.table.datanotfound.text}
                        variant={section.content.table.datanotfound.type}
                        style={section.content.table.datanotfound.style}
                    />
                    </>
                    ): ''
                  }

                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
            </React.Fragment>
          )}
        </React.Fragment>
      )}
    </React.Fragment>
    );
  }
};

DashboardInboxNotificationContent.propTypes = {
  htmlToReactParser: PropTypes.any,
  history: PropTypes.shape({
    push: PropTypes.func
  }),
  config: PropTypes.shape({
    theme: PropTypes.oneOf([
      "theme-background-dark",
      "theme-background-light",
      "theme-background-light-grey",
      "theme-background-grey",
      "theme-background-dark-grey"
    ]),
    id: PropTypes.string,
    align: PropTypes.string,
    height: PropTypes.string,
    columns: PropTypes.string
  }),
  content: PropTypes.shape({
    sections: PropTypes.arrayOf(
      PropTypes.shape({
        config: PropTypes.shape({
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ]),
          id: PropTypes.string,
          align: PropTypes.string
        }),
        content: PropTypes.shape({
          headline: PropTypes.shape({
            text: PropTypes.string,
            iconDetails: PropTypes.shape({
              alt: PropTypes.string,
              title: PropTypes.string,
              url: PropTypes.string
            })
          }),
          paragraph: PropTypes.shape({
            text: PropTypes.string
          }),
          primaryButton: PropTypes.shape({
            href: PropTypes.string,
            id: PropTypes.string,
            target: PropTypes.string,
            text: PropTypes.string
          })
        })
      })
    )
  }),
  className: PropTypes.string
};

export default withRouter(DashboardInboxNotificationContent);
