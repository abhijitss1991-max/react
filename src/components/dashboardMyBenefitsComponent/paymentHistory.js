/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 */

import React, { useEffect, useState } from "react";
import { Row, Card } from "react-bootstrap";
import { withRouter } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import BenefitsServiceActions from "../../actions/benefitsDashboard/benefitsDashboardActions";
import ExpandableTable from "../expandableTable/expandableTable";

import Banner from "../../components/banner/banner";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

import CustomModal from "../modal/customModal";
import CommonButtonRenderer from "./commonButtonRenderer";
import printTable from "./printTable";
import DataNotFound from "./dataNotFound";

import Loader from "../loader/loader";
import ErrorMessage from "../errorMessage/errorMessage";
import Storage from "../../utils/storage";
import RenderMobileTable from "./renderMobileTable";
import htmlToReact from "html-to-react";

import "./dashboardMyBenefits.less";

const DashboardPremiumpaymentHistory = props => {
  const dispatch = useDispatch();
  const [showVideo, setshowVideo] = useState(false);

  useEffect(() => {
    const getStoreData = async () => {
      await BenefitsServiceActions.fetchPremiumPaymentHistoryList(
        dispatch,
        Storage.getItem("defaultLangCode") !== undefined &&
          Storage.getItem("defaultLangCode")
      );
      await BenefitsServiceActions.fetchBenefitsPremiumPaymentlist(dispatch);
    };
    getStoreData();
    window.scrollTo(0, 0);
  }, []);

  const benefitHealthCareReducerData = useSelector(
    state => state.benefitsReducer
  );
  const htmlToReactParser = new htmlToReact.Parser();
  const getParseData = content => htmlToReactParser.parse(content);


  const fetchPaymentHistoryListHandler = languageOption =>
    BenefitsServiceActions.fetchPremiumPaymentHistoryList(
      dispatch,
      languageOption.value
    );

  const {loading,error,paymrntHistoryPageData,benefitsPaymentDetailsData} = benefitHealthCareReducerData;

  const dashboardHeaderLinksContent =
    paymrntHistoryPageData &&
    paymrntHistoryPageData.content &&
    paymrntHistoryPageData.content.paymenthistory &&
    paymrntHistoryPageData.content.paymenthistory.content &&
    paymrntHistoryPageData.content.paymenthistory.content
      .dashboardHeaderLinks;

  const historyTableContent =
    paymrntHistoryPageData &&
    paymrntHistoryPageData.content &&
    paymrntHistoryPageData.content.paymenthistory &&
    paymrntHistoryPageData.content.paymenthistory.content &&
    paymrntHistoryPageData.content.paymenthistory.content;

  const buttonClickHandler = (target, data) => {
    //return //target !== "" && props.history.push("/home");
    return props.history.push({pathname: "/user/my-benefits",
      state : {
          menuItem : "myBenefits"
      }
    });
  };

  const onShowVideo = (e) => {
  	e.preventDefault();
    try { window.appInsights.trackEvent('Payment History help video', { 'eventName': 'Video Started' }); }
    catch { 
      // console.log('trackevent not working');
     }
    setshowVideo(!showVideo);
  }

  const onHideVideo = (e) => {
  	e.preventDefault();
  	setshowVideo(!showVideo);
  }

  const printClickHandler = (target, data) => {
    var printContentHTML = document.getElementById("printInnerHTML").innerHTML;
    printTable.printContents(printContentHTML);
  };

  const paymentHistoryData =
    benefitsPaymentDetailsData &&
     benefitsPaymentDetailsData.paymentHistory

  
  const renderDashboardHeaderLinks = () => {
    return dashboardHeaderLinksContent.map((item, i) => {
      return (
        <React.Fragment key={`dashboard-header-link-${item.id}-${i}`}>
          {item.show ? (
            <div className="dashboard-header-link">
              {item.href !== "/src/resources/videos/instruction_video.mp4" && (
                <a
                  href={item.href || ""}
                  target={item.target || "_blank"}
                  className="d-flex align-items-center"
                >
                  {item.iconDetails && (
                    <img
                      src={item.iconDetails.url || ""}
                      alt={item.iconDetails.altText || ""}
                      className="mr-2"
                    />
                  )}
                  <p className="my-0">{item.text}</p>
                </a>
              )}

              {item.href === "/src/resources/videos/instruction_video.mp4" && (
                <React.Fragment>
                  <a
                    href=""
                    onClick={
                      /* istanbul ignore next */
                      e => {
                        e.preventDefault();
                        try {
                          window.appInsights.trackEvent(
                            "DashboardMyBenefitsHistory",
                            { eventName: "Video Started" }
                          );
                        } catch {
                          // console.log("trackevent not working");
                        }
                        onShowVideo(e);
                      }
                    }
                    className="d-flex align-items-center video-link"
                  >
                    {item.iconDetails && (
                      <img
                        src={item.iconDetails.url || ""}
                        alt={item.iconDetails.altText || ""}
                        className="mr-2"
                      />
                    )}
                    <p className="my-0">{item.text}</p>
                  </a>
                  <CustomModal
                    paragraph=""
                    title=""
                    url={item.href}
                    autoPlay={false}
                    muted={true}
                    onHide={
                      /* istanbul ignore next */ e => onHideVideo(e)
                    }
                    onModalButtonClick={() => {}}
                    show={showVideo}
                    primaryButton={null}
                    secondaryButton={null}
                    closeLink={{
                      image_url: "/src/resources/images/modal_close.png",
                      altText: "close",
                      title: ""
                    }}
                  />
                </React.Fragment>
              )}
            </div>
          ) : (
            ""
          )}
        </React.Fragment>
      );
    });
  };

  const renderHistoryTableContent = () => {
    return (
      <React.Fragment>
        {historyTableContent && historyTableContent.premiumPayment && (
          <div
            id={`${historyTableContent.premiumPayment.config.id}`}
            className={`dashboard-benefits-content-container
                    ${historyTableContent.premiumPayment.config.theme ||
                      "theme-background-light"}
                    ${
                      historyTableContent.premiumPayment.config.className
                    } || "tall"}`}
          >
              <div className="benefit-content-block" id="printInnerHTML">
                {paymentHistoryData ? (
                  <Card className="benefit-card-wrap">
                    <Card.Header>
                      <Card.Title className="text-left">
                        {historyTableContent.premiumPayment.config.headerText}
                      </Card.Title>
                    </Card.Header>
                    <Card.Body>
                      <React.Fragment>
                        <div className="d-none d-lg-block">
                          <ExpandableTable
                            rows={paymentHistoryData}
                            cols={
                              historyTableContent.premiumPayment.content.table
                                .headers
                            }
                            isExpandable={
                              historyTableContent.premiumPayment.content.table
                                .isExpandable
                            }
                            expandableRowData={
                              historyTableContent.premiumPayment.content.table
                                .expandableRowData
                            }
                            isToolTipEnabled={
                              false
                            }
                            toolTipField={
                              historyTableContent.premiumPayment.content.table.tooltipInfo && historyTableContent.premiumPayment.content.table.tooltipInfo.field
                            }
                            toolTipData={getParseData(
                              historyTableContent.premiumPayment.content.table.tooltipInfo && historyTableContent.premiumPayment.content.table.tooltipInfo.text
                            )}
                            hasPagination={
                              historyTableContent.premiumPayment.content.table
                                .hasPagination || false
                            }
                            rowLimitPerPage={ historyTableContent.premiumPayment.content.table
                              .hasPagination && 
                              historyTableContent.premiumPayment.content.table
                                .rowLimitPerPage || 5
                            }
                          />
                        </div>
                        <div className="d-lg-none d-block table-device-display">
                          {/* {renderAccordian([...healthcareBenefitsData,...blocks.healthcare.content.table.expandableRowData],blocks.healthcare.content.table.headers)} */}
                          <RenderMobileTable
                            rows={paymentHistoryData}
                            cols={
                              historyTableContent.premiumPayment.content.table
                                .isExpandable
                                ? [
                                    ...historyTableContent.premiumPayment.content.table
                                    .headers,
                                    ...historyTableContent.premiumPayment.content.table
                                    .expandableRowData
                                  ]
                                : historyTableContent.premiumPayment.content.table
                                .headers
                            }
                            isToolTipEnabled={
                              historyTableContent.premiumPayment.content.table.isToolTipEnabled
                            }
                            toolTipField={
                              historyTableContent.premiumPayment.content.table.tooltipInfo && historyTableContent.premiumPayment.content.table.tooltipInfo.field
                            }
                            toolTipData={getParseData(
                              historyTableContent.premiumPayment.content.table.tooltipInfo && historyTableContent.premiumPayment.content.table.tooltipInfo.text
                            )}
                            tableStyle = {historyTableContent.premiumPayment.content.table.mobileViewStyle || 'card'}
                            hasPagination={
                              historyTableContent.premiumPayment.content.table
                                .hasPagination || false
                            }
                            rowLimitPerPage={ historyTableContent.premiumPayment.content.table
                              .hasPagination && 
                              historyTableContent.premiumPayment.content.table
                                .rowLimitPerPage || 5
                            }
                          />
                        </div>
                      </React.Fragment>
                    </Card.Body>
                  </Card>
                ) : (
                  <DataNotFound
                    text={
                      historyTableContent &&
                      historyTableContent.datanotfound.text
                    }
                    variant={
                      historyTableContent &&
                      historyTableContent.datanotfound.type
                    }
                    style={
                      historyTableContent &&
                      historyTableContent.datanotfound.style
                    }
                  />
                )}
                <Row className="button-container bck-btn">
                  <CommonButtonRenderer
                    buttonData={
                      historyTableContent.premiumPayment.content.table
                        .viewHistoryButton
                    }
                    onClickHandler={buttonClickHandler}
                  />
                </Row>
              </div>
          </div>
        )}
      </React.Fragment>
    );
  };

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
              {paymrntHistoryPageData &&
              paymrntHistoryPageData.content &&
              paymrntHistoryPageData.content.header ? (
                <Header
                  {...paymrntHistoryPageData.content.header}
                  onLanguageChange={fetchPaymentHistoryListHandler}
                />
              ) : (
                ""
              )}

              {paymrntHistoryPageData &&
              paymrntHistoryPageData.content &&
              paymrntHistoryPageData.content.banner ? (
                <Banner
                  config={paymrntHistoryPageData.content.banner.config}
                  content={paymrntHistoryPageData.content.banner.content}
                />
              ) : (
                ""
              )}
              <div className="dashboard-container dashboard theme-background-light-grey">
                {dashboardHeaderLinksContent &&
                  dashboardHeaderLinksContent.length > 0 && (
                    <div
                      className="d-flex flex-column flex-sm-row
                            justify-content-end dashboard-header-link mb-3"
                    >
                      {renderDashboardHeaderLinks()}
                    </div>
                  )}

                <div className="history-table-container">
                  {/* <div className="button-container benefitHistoryPrint">
                    <CommonButtonRenderer
                      buttonData={
                        historyTableContent &&
                        historyTableContent.navigationButton
                      }
                      onClickHandler={printClickHandler}
                      isDisabled={
                        inactiveBenefitsData &&
                        (inactiveBenefitsData === undefined ||
                          inactiveBenefitsData === null)
                          ? true
                          : false
                      }
                    />
                  </div> */}
                  {renderHistoryTableContent()}
                </div>
              </div>

              {paymrntHistoryPageData &&
              paymrntHistoryPageData.content &&
              paymrntHistoryPageData.content.footer ? (
                <Footer {...paymrntHistoryPageData.content.footer} />
              ) : (
                ""
              )}
            </React.Fragment>
          )}
        </React.Fragment>
      )}
    </React.Fragment>
  );
};
export default withRouter(DashboardPremiumpaymentHistory);
