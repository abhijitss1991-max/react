/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 */
import React, { Component, useEffect, useState } from "react";
import { withRouter } from "react-router-dom";
import { Row, Card, Container, Alert } from "react-bootstrap";
import htmlToReact from "html-to-react";
import ExpandableTable from "../expandableTable/expandableTable";
import printTable from "./printTable";
import BenefitsServiceActions from "../../actions/benefitsDashboard/benefitsDashboardActions";
import { useSelector, useDispatch } from "react-redux";
import CommonButtonRenderer from "./commonButtonRenderer";
import Loader from "../loader/loader";
import ErrorMessage from "../errorMessage/errorMessage";
import DataNotFound from "./dataNotFound";
import Storage from "../../utils/storage";
import RenderMobileTable from './renderMobileTable'
import { updateFormat } from "./myBenefitUtil";
import "./dashboardMyBenefits.less";

const DashboardMyBenefitsSnapContent = props => {
  //Slice the data from JSON response and API response from Redux data
  const dispatch = useDispatch();
  const htmlToReactParser = new htmlToReact.Parser();

  const benefitHealthCareReducerData = useSelector(
    state => state.benefitsReducer
  );

  useEffect(() => {
    const getStoreData = async () => {
      await BenefitsServiceActions.loadBenefitsHealthCarePage(
        dispatch,
        Storage.getItem("defaultLangCode") !== undefined &&
          Storage.getItem("defaultLangCode")
      );
    };
    getStoreData();
  }, [props.langCode]);

  //Helper Method for fetching and appending the Header from the reducer Data
  const renderHeaderText = (field, mapper) => {
    for (let key in mapper) {
      if (key === field) {
        return `${mapper[key]}`;
      } else {
        return "";
      }
    }
  };
  //method for executing the button route for steps
  const buttonClickHandler = (target, data) =>
    target !== "" && props.history.push({ pathname: target, state: { data } });

  //method for executing the button route for tabs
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
    benefitsHealthcarePageData
  } = benefitHealthCareReducerData;

  //slicing the data here for specific use
  const snapData =
    benefitsHealthCareList &&
    benefitsHealthCareList.activeBenefits &&
    benefitsHealthCareList.activeBenefits.snapBenefits.length && benefitsHealthcarePageData.content &&
    updateFormat(JSON.parse(JSON.stringify(benefitsHealthCareList.activeBenefits.snapBenefits)),benefitsHealthcarePageData.content.section[0].snap);

  const snapInactiveData =
    benefitsHealthCareList &&
    benefitsHealthCareList.inactiveBenefits &&
    benefitsHealthCareList.inactiveBenefits.snapBenefits &&
    benefitsHealthCareList.inactiveBenefits.snapBenefits.length &&
    benefitsHealthCareList.inactiveBenefits.snapBenefits;

  //slicing the data here for specific use
  const snapPageContent =
    benefitsHealthcarePageData &&
    benefitsHealthcarePageData.content &&
    benefitsHealthcarePageData.content.section.length &&
    benefitsHealthcarePageData.content.section;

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
                      ${props.config.className} ${props.config.height ||
                  "tall"}`}
              >
                {snapPageContent &&
                  snapPageContent.map((blocks, idx) => {
                    return (
                      <div
                        className="benefit-content-block"
                        key={idx}
                        id="printTable"
                      >
                        <Row className="button-container">
                          <CommonButtonRenderer
                            buttonData={blocks.navigationButton}
                            onClickHandler={switchTab}
                            isDisabled={
                              !snapData 
                                ? true
                                : false
                            }
                          />
                        </Row>
                        {blocks &&
                        blocks.snap.content &&
                        blocks.snap.content.table &&
                        snapData ? (
                          snapData.map((snapUnit, idx) => {
                            return (
                              <Card
                                className="benefit-card-wrap"
                                key={idx + blocks.snap.config.headerText.text}
                              >
                                <Card.Header>
                                  <Card.Title className="text-left">
                                    {blocks &&
                                      blocks.snap &&
                                      blocks.snap.config &&
                                      blocks.snap.config.headerText &&
                                      renderHeaderText(
                                        blocks.snap.config.headerText.field,
                                        snapUnit
                                      )}
                                    <span>
                                      ( {blocks.snap.config.headerText.text} )
                                    </span>
                                  </Card.Title>
                                </Card.Header>
                                <Card.Body>
                                  <React.Fragment>
                                    <div className="d-none d-lg-block">
                                      <ExpandableTable
                                        rows={[snapUnit]}
                                        cols={blocks.snap.content.table.headers}
                                        isExpandable={
                                          blocks.snap.content.table.isExpandable
                                        }
                                        expandableRowData={
                                          blocks.snap.content.table
                                            .expandableRowData
                                        }
                                        isToolTipEnabled={
                                          blocks.snap.content.table
                                            .isToolTipEnabled
                                        }
                                        toolTipField={
                                          blocks.snap.content.table.tooltipInfo
                                            .field
                                        }
                                        toolTipData={getParseData(
                                          blocks.snap.content.table.tooltipInfo
                                            .text
                                        )}
                                      />
                                    </div>
                                    <div className="d-lg-none d-block table-device-display">
                                      {/* {renderAccordian([...healthcareBenefitsData,...blocks.healthcare.content.table.expandableRowData],blocks.healthcare.content.table.headers)} */}
                                      <RenderMobileTable
                                        rows={[snapUnit]}
                                        cols={
                                          blocks.snap.content.table.isExpandable
                                            ? [
                                                ...blocks.snap.content.table
                                                  .headers,
                                                ...blocks.snap.content.table
                                                  .expandableRowData
                                              ]
                                            : blocks.snap.content.table.headers
                                        }
                                        isToolTipEnabled={
                                          blocks.snap.content.table
                                            .isToolTipEnabled
                                        }
                                        toolTipField={
                                          blocks.snap.content.table.tooltipInfo
                                            .field
                                        }
                                        toolTipData={getParseData(
                                          blocks.snap.content.table.tooltipInfo
                                            .text
                                        )}
                                      />
                                    </div>
                                  </React.Fragment>
                                </Card.Body>
                              </Card>
                            );
                          })
                        ) : (
                          <div className="no-active-data">
                            <DataNotFound
                              text={blocks && blocks.datanotfound.text}
                              variant={blocks && blocks.datanotfound.type}
                              style={blocks && blocks.datanotfound.style}
                            />
                          </div>
                        )}

                        {snapData ? (
                          <Row className="button-container footer-button">
                            <CommonButtonRenderer
                              buttonData={
                                blocks.snap.content.table.viewHistoryButton
                              }
                              onClickHandler={buttonClickHandler}
                              isDisabled={!snapInactiveData ? true : false}
                            />
                          </Row>
                        ) : null}
                        <div className="no-active-data">
                          {snapInactiveData && !snapData ? (
                            <Row className="button-container">
                              <CommonButtonRenderer
                                buttonData={
                                  blocks.snap.content.table.viewHistoryButton
                                }
                                onClickHandler={buttonClickHandler}
                              />
                            </Row>
                          ) : null}
                        </div>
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

export default withRouter(DashboardMyBenefitsSnapContent);
