import React, { Component, useEffect, useState } from "react";
import { Row, Card } from "react-bootstrap";
import { withRouter } from "react-router-dom";
import CommonButtonRenderer from "./commonButtonRenderer";
import ExpandableTable from "../expandableTable/expandableTable";
import PaymentTiles from "./paymentTiles";
import "./dashboardMyBenefits.less";
import { updateFormat } from "./myBenefitUtil";
import RenderMobileTable from "./renderMobileTable";
import htmlToReact from "html-to-react";

const DashboardPremiumPayment = props => {
  const {
    currentDueAmt,
    dueDate,
    pastDueAmount,
    paymentHistory,
    pageData
  } = props;
  const paymentHistoryData = updateFormat(JSON.parse(JSON.stringify(paymentHistory)),pageData);
  const currentPaymentData = { currentDueAmt, dueDate, pastDueAmount };
  const currentPaymentTileContent =
    pageData && pageData.content && pageData.content.currentPayment;
  const htmlToReactParser = new htmlToReact.Parser();
  const getParseData = content => htmlToReactParser.parse(content);
  const buttonClickHandler = (target, data) =>
    target !== "" &&
    props.history.push({
      pathname: target,
      state: { data }
    });

    const amount = currentDueAmt + pastDueAmount;
    const location = "/user/payment-details"

    const tileButtonEventHandLer = (data) => {
      data.eventCaller === "paynow" && onClickPayNow(location,amount)
    }
    const onClickPayNow = (loc , amount) => {
      props.history.push({
        pathname : loc, ///user/payment-details
        state : {
          setBackToBenefits: true,
          paymentAmount: amount
        }
      })
    };
    
  return (
    <React.Fragment>
      <div
        id={`${pageData.config.id} || benefits-wrapper`}
        className={`dashboard-benefits-content-container
                ${pageData.config.theme || "theme-background-light"}
                ${pageData.config.className} ${pageData.config.height ||
          "tall"}`}
      >
        <div className="benefit-content-block">
          <Card className="benefit-card-wrap">
            <Card.Header>
              <Card.Title className="text-left">
                {pageData && pageData.config && pageData.config.headerText}
              </Card.Title>
            </Card.Header>
            <Card.Body>
              {currentPaymentData && (currentPaymentData.currentDueAmt != null)  ? (
                <PaymentTiles
                  {...currentPaymentData}
                  {...currentPaymentTileContent}
                  buttonEventHandler = {tileButtonEventHandLer}
                />)
              : null }
              {paymentHistory.length && paymentHistory.length ? (
                <React.Fragment>
                  <div className="d-none d-lg-block">
                    <ExpandableTable
                      rows={paymentHistoryData}
                      cols={pageData.content.table.headers}
                      previewTable = {pageData.content.table.previewTable || true}
                      previewTableDataLimit = {pageData.content.table.previewTableDataLimit || 5}
                      isToolTipEnabled={
                        false
                      }
                      toolTipField={
                        pageData.content.table.tooltipInfo && pageData.content.table.tooltipInfo.field
                      }
                      toolTipData={getParseData(
                        pageData.content.table.tooltipInfo && pageData.content.table.tooltipInfo.text
                      )}
                    />
                  </div>
                  <div className="d-lg-none d-block table-device-display">
                    <RenderMobileTable
                      rows={paymentHistoryData}
                      cols={pageData.content.table.headers}
                      previewTable = {pageData.content.table.previewTable || true}
                      previewTableDataLimit = {pageData.content.table.previewTableDataLimit || 5}
                      isToolTipEnabled={
                        false
                      }
                      toolTipField={
                        pageData.content.table.tooltipInfo && pageData.content.table.tooltipInfo.field
                      }
                      toolTipData={getParseData(
                        pageData.content.table.tooltipInfo && pageData.content.table.tooltipInfo.text
                      )}
                      tableStyle = {pageData.content.table.mobileViewStyle || 'card'}
                    />
                  </div>
                </React.Fragment>
              ) : null}
            </Card.Body>
            <Card.Footer>
              <Row className="button-container">
                <CommonButtonRenderer
                  buttonData={pageData.content.table.viewHistoryButton}
                  isDisabled = {pageData.content.table.previewTableDataLimit && paymentHistoryData && (paymentHistoryData.length <= pageData.content.table.previewTableDataLimit) ? true : false}
                  onClickHandler={buttonClickHandler}
                />
              </Row>
            </Card.Footer>
          </Card>
        </div>
      </div>
    </React.Fragment>
  );
};

export default withRouter(DashboardPremiumPayment);
