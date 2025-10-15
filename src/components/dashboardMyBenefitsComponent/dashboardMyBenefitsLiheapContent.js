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
import RenderMobileTable from "./renderMobileTable";
import { updateFormat } from "./myBenefitUtil";
import "./dashboardMyBenefits.less";

const DashboardMyBenefitsLiHeapContent = props => {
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

  const renderHeaderText = (field, mapper) => {
    for (let key in mapper) {
      if (key === field) {
        return `${mapper[key]}`;
      }
    }
  };

  const buttonClickHandler = (target, data) =>
    target !== "" && props.history.push({ pathname: target, state: { data } });

  const switchTab = (tabId, routeItem) => {
    if (routeItem === "printThisPage") {
      var printContentHTML = document.getElementById("printTable").innerHTML;
      printTable.printContents(printContentHTML);
    } else {
      props.setTabData(routeItem);
    }
  };

  const getParseData = content => htmlToReactParser.parse(content);

  const {
    loading,
    error,
    benefitsHealthCareList,
    benefitsHealthcarePageData
  } = benefitHealthCareReducerData;

  const liheapBenefitsData =
    benefitsHealthCareList &&
    benefitsHealthCareList.activeBenefits &&
    benefitsHealthCareList.activeBenefits.energyAssistanceBenefits.length && benefitsHealthcarePageData.content &&
    updateFormat(JSON.parse(JSON.stringify(benefitsHealthCareList.activeBenefits.energyAssistanceBenefits)),benefitsHealthcarePageData.content.section[0].liheap);

  const liheapBenefitsInactiveData =
    benefitsHealthCareList &&
    benefitsHealthCareList.inactiveBenefits &&
    benefitsHealthCareList.inactiveBenefits.energyAssistanceBenefits &&
    benefitsHealthCareList.inactiveBenefits.energyAssistanceBenefits.length &&
    benefitsHealthCareList.inactiveBenefits.energyAssistanceBenefits;

  const liheapPageData =
    benefitsHealthcarePageData &&
    benefitsHealthcarePageData.content &&
    benefitsHealthcarePageData.content.section.length &&
    benefitsHealthcarePageData.content.section;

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
                {liheapPageData &&
                  liheapPageData.map((blocks, idx) => {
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
                              !liheapBenefitsData 
                                ? true
                                : false
                            }
                          />
                        </Row>
                        {blocks &&
                        blocks.liheap.content &&
                        blocks.liheap.content.table &&
                        liheapBenefitsData ? (
                          liheapBenefitsData.map((snapUnit, idx) => {
                            return (
                              <Card
                                className="benefit-card-wrap"
                                key={idx + blocks.liheap.config.headerText.text}
                              >
                                <Card.Header>
                                  <Card.Title className="text-left">
                                    {blocks &&
                                      blocks.liheap &&
                                      blocks.liheap.config &&
                                      blocks.liheap.config.headerText &&
                                      renderHeaderText(
                                        blocks.liheap.config.headerText.field,
                                        snapUnit
                                      )}
                                    <span>
                                      ( {blocks.liheap.config.headerText.text} )
                                    </span>
                                  </Card.Title>
                                </Card.Header>
                                <Card.Body>
                                  <React.Fragment>
                                    <div className="d-none d-lg-block">
                                      <ExpandableTable
                                        rows={[snapUnit]}
                                        cols={blocks.liheap.content.table.headers}
                                        isExpandable={
                                          blocks.liheap.content.table.isExpandable
                                        }
                                        expandableRowData={
                                          blocks.liheap.content.table
                                            .expandableRowData
                                        }
                                        isToolTipEnabled={
                                          blocks.liheap.content.table
                                            .isToolTipEnabled
                                        }
                                        toolTipField={
                                          blocks.liheap.content.table.tooltipInfo
                                            .field
                                        }
                                        toolTipData={getParseData(
                                          blocks.liheap.content.table.tooltipInfo
                                            .text
                                        )}
                                      />
                                    </div>
                                    <div className="d-lg-none d-block table-device-display">
                                      {/* {renderAccordian([...healthcareBenefitsData,...blocks.healthcare.content.table.expandableRowData],blocks.healthcare.content.table.headers)} */}
                                      <RenderMobileTable
                                        rows={[snapUnit]}
                                        cols={
                                          blocks.liheap.content.table.expandableRowData
                                            ? [
                                                ...blocks.liheap.content.table
                                                  .headers,
                                                ...blocks.liheap.content.table
                                                  .expandableRowData
                                              ]
                                            : blocks.liheap.content.table.headers
                                        }
                                        isToolTipEnabled={
                                          blocks.liheap.content.table
                                            .isToolTipEnabled
                                        }
                                        toolTipField={
                                          blocks.liheap.content.table.tooltipInfo
                                            .field
                                        }
                                        toolTipData={getParseData(
                                          blocks.liheap.content.table.tooltipInfo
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
                          <DataNotFound
                            text={blocks && blocks.datanotfound.text}
                            variant={blocks && blocks.datanotfound.type}
                            style={blocks && blocks.datanotfound.style}
                          />
                        )}
                        {liheapBenefitsData ? (
                          <Row className="button-container footer-button">
                            <CommonButtonRenderer
                              buttonData={
                                blocks.liheap.content.table.viewHistoryButton
                              }
                              onClickHandler={buttonClickHandler}
                              isDisabled={
                                !liheapBenefitsInactiveData ? true : false
                              }
                            />
                          </Row>
                        ) : (
                          ""
                        )}
                        <div className="no-active-data">
                          {liheapBenefitsInactiveData && !liheapBenefitsData ? (
                            <Row className="button-container">
                              <CommonButtonRenderer
                                buttonData={
                                  blocks.liheap.content.table.viewHistoryButton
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

export default withRouter(DashboardMyBenefitsLiHeapContent);
