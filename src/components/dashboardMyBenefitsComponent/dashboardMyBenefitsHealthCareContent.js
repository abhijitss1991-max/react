/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 */
import React, { Component, useEffect, useState } from "react";
import { Row, Card } from "react-bootstrap";
import { withRouter } from "react-router-dom";
import { shallowEqual, useSelector, useDispatch } from "react-redux";
import htmlToReact from "html-to-react";

import BenefitsServiceActions from "../../actions/benefitsDashboard/benefitsDashboardActions";
import printTable from "./printTable";
import CommonButtonRenderer from "./commonButtonRenderer";
import ExpandableTable from "../expandableTable/expandableTable";
import "./dashboardMyBenefits.less";
import Loader from "../loader/loader";
import ErrorMessage from "../errorMessage/errorMessage";
import DataNotFound from "./dataNotFound";
import Storage from "../../utils/storage";
import RenderMobileTable from "./renderMobileTable";
import DashboardPremiumPayment from "./dashboardPremiumPayment";
import { updateFormat } from "./myBenefitUtil";

const DashboardMyBenefitsHealthCareContent = props => {
  //Define the Dispatch hook for using the Dispatch from the Actions

  const [langCode, setLangCode] = useState(props.langCode);
  const dispatch = useDispatch();
  const htmlToReactParser = new htmlToReact.Parser();

  const benefitHealthCareReducerData = useSelector(
    state => state.benefitsReducer
  );

  //call Benefit Services for the Rendering the table here
  useEffect(() => {
    const getStoreData = async () => {
      await BenefitsServiceActions.loadBenefitsHealthCarePage(
        dispatch,
        Storage.getItem("defaultLangCode") !== undefined &&
          Storage.getItem("defaultLangCode")
      );
      await BenefitsServiceActions.fetchBenefitsHealhtcareList(dispatch);
      await BenefitsServiceActions.fetchBenefitsPremiumPaymentlist(dispatch);
    };
    getStoreData();

  }, [props.langCode]);  

  //Event Handler for the Component , utilised as a prop method
  const buttonClickHandler = (target, data) =>
    target !== "" &&
    props.history.push({
      pathname: target,
      state: { data }
    });

  //RouteHandler for the Component , utilises a prop method from parent to switch between tab
  const switchTab = (tabId, routeItem) => {
    if (routeItem === "printThisPage") {
      var printContentHTML = document.getElementById("printTable").innerHTML;
      printTable.printContents(printContentHTML);
    } else {
      props.setTabData(routeItem);
    }
  };

  const getParseData = content => htmlToReactParser.parse(content);

  //Destructing the core data for SNAP table from Store
  const {
    loading,
    error,
    benefitsHealthCareList,
    benefitsHealthcarePageData,
    benefitsPaymentDetailsData
  } = benefitHealthCareReducerData;
  //slicing the data here for specific use
  const healthcareBenefitsData =
    benefitsHealthCareList &&
    benefitsHealthCareList.activeBenefits &&
    benefitsHealthCareList.activeBenefits.healthcareBenefits &&
    benefitsHealthCareList.activeBenefits.healthcareBenefits.length && benefitsHealthcarePageData.content &&
    updateFormat(JSON.parse(JSON.stringify(benefitsHealthCareList.activeBenefits.healthcareBenefits)),benefitsHealthcarePageData.content.section[0].healthcare);

  const healthcareBenefitsInactiveData =
    benefitsHealthCareList &&
    benefitsHealthCareList.inactiveBenefits &&
    benefitsHealthCareList.inactiveBenefits.healthcareBenefits &&
    benefitsHealthCareList.inactiveBenefits.healthcareBenefits.length &&
    benefitsHealthCareList.inactiveBenefits.healthcareBenefits;

   //slicing the data here for specific use
   const healthCareContent =
   benefitsHealthcarePageData &&
   benefitsHealthcarePageData.content &&
   benefitsHealthcarePageData.content.section;
  const checkPremiumData = (benefitsPaymentDetailsData) => {
    if(benefitsPaymentDetailsData){
      let checkHistoryData = benefitsPaymentDetailsData.paymentHistory && benefitsPaymentDetailsData.paymentHistory.length;
      let checkPremiumData = benefitsPaymentDetailsData.currentDueAmt ? benefitsPaymentDetailsData.currentDueAmt > 0 : false;
      if(checkHistoryData || checkPremiumData) return true;
      else return false;
    }
    return false;
  }
  const isPremium = checkPremiumData(benefitsPaymentDetailsData);
  const paymentDue = benefitsPaymentDetailsData;
  
  //Main Rendering returns jsx
  return (
    <React.Fragment>
      {loading ? (
        <Loader />
      ) : (
        <React.Fragment>
          {error ? (
            <ErrorMessage text={error} />
          ) : (
            <React.Fragment>
              <div
                id={`${props.config.id} || benefits-wrapper`}
                className={`dashboard-benefits-content-container
                    ${props.config.theme || "theme-background-light"}
                    ${props.config.className} ${props.config.height || "tall"}`}
              >
                {healthCareContent &&
                  healthCareContent.map((blocks, index) => {
                    return (
                      <div
                        className="benefit-content-block"
                        key={index}
                        id="printTable"
                      >
                        <Row className="button-container">
                          <CommonButtonRenderer
                            buttonData={blocks.navigationButton}
                            onClickHandler={switchTab}
                            isDisabled={
                              !healthcareBenefitsData
                                ? true
                                : false
                            }
                          />
                        </Row>
                        {healthcareBenefitsData ? (
                          <Card className="benefit-card-wrap">
                            <Card.Header>
                              <Card.Title className="text-left">
                                {blocks.healthcare.config.headerText}
                              </Card.Title>
                            </Card.Header>
                            <Card.Body>
                              {blocks &&
                                blocks.healthcare.content &&
                                blocks.healthcare.content.table && (
                                  <React.Fragment>
                                    <div className="d-none d-lg-block">
                                      <ExpandableTable
                                        rows={healthcareBenefitsData}
                                        cols={
                                          blocks.healthcare.content.table
                                            .headers
                                        }
                                        isExpandable={
                                          blocks.healthcare.content.table
                                            .isExpandable
                                        }
                                        expandableRowData={
                                          blocks.healthcare.content.table
                                            .expandableRowData
                                        }
                                        isToolTipEnabled={
                                          blocks.healthcare.content.table
                                            .isToolTipEnabled
                                        }
                                        toolTipField={
                                          blocks.healthcare.content.table
                                            .tooltipInfo.field
                                        }
                                        toolTipData={getParseData(
                                          blocks.healthcare.content.table
                                            .tooltipInfo.text
                                        )}
                                      />
                                    </div>
                                    <div className="d-lg-none d-block table-device-display">
                                      {/* {renderAccordian([...healthcareBenefitsData,...blocks.healthcare.content.table.expandableRowData],blocks.healthcare.content.table.headers)} */}
                                      <RenderMobileTable
                                        rows={healthcareBenefitsData}
                                        cols={blocks.healthcare.content.table
                                          .isExpandable ? [
                                          ...blocks.healthcare.content.table
                                            .headers,
                                          ...blocks.healthcare.content.table
                                            .expandableRowData
                                        ] : blocks.healthcare.content.table
                                        .headers}
                                        isToolTipEnabled={
                                          blocks.healthcare.content.table
                                            .isToolTipEnabled
                                        }
                                        toolTipField={
                                          blocks.healthcare.content.table
                                            .tooltipInfo.field
                                        }
                                        toolTipData={getParseData(
                                          blocks.healthcare.content.table
                                            .tooltipInfo.text
                                        )}
                                      />
                                    </div>
                                  </React.Fragment>
                                )}
                            </Card.Body>
                            <Card.Footer>
                              <Row className="button-container">
                                <CommonButtonRenderer
                                  buttonData={
                                    blocks.healthcare.content.table
                                      .viewHistoryButton
                                  }
                                  onClickHandler={buttonClickHandler}
                                  isDisabled={
                                    !healthcareBenefitsInactiveData
                                      ? true
                                      : false
                                  }
                                />
                              </Row>
                            </Card.Footer>
                          </Card>
                        ) : (
                          <div className="no-active-data">
                            <DataNotFound
                              text={blocks && blocks.datanotfound.text}
                              variant={blocks && blocks.datanotfound.type}
                              style={blocks && blocks.datanotfound.style}
                            />
                            {healthcareBenefitsInactiveData ? (
                              <Row className="button-container no-active-data">
                                <CommonButtonRenderer
                                  buttonData={
                                    blocks.healthcare.content.table
                                      .viewHistoryButton
                                  }
                                  onClickHandler={buttonClickHandler}
                                />
                              </Row>
                            ) : null}
                          </div>
                        )}
                        {isPremium ? 
                          <DashboardPremiumPayment {...paymentDue} pageData = {blocks.premiumPayment}/> : ''}
                      </div>
                    );
                  })}
              </div>
            </React.Fragment>
          )}
        </React.Fragment>
      )}
    </React.Fragment>
  );
};

export default withRouter(DashboardMyBenefitsHealthCareContent);
