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
import htmlToReact from "html-to-react";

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
import { updateFormat } from "./myBenefitUtil";

import "./dashboardMyBenefits.less";

const DashboardMyBenefitsHistory = props => {
  
  const [tableType, setTableType] = useState("");
  const [showVideo, setshowVideo] = useState(false);
  const dispatch = useDispatch();
  const htmlToReactParser = new htmlToReact.Parser();

  useEffect(() => {
    const getStoreData = async () => {
      await BenefitsServiceActions.fetchBenefitsHistoryList(
        dispatch,
        Storage.getItem("defaultLangCode") !== undefined &&
          Storage.getItem("defaultLangCode")
      );  
      await BenefitsServiceActions.fetchBenefitsHealhtcareList(dispatch);    
    };
    getStoreData();
    setTableType(props.location.state.data);
    window.scrollTo(0, 0);
  }, []);

  const benefitHealthCareReducerData = useSelector(
    state => state.benefitsReducer
  );

  const getParseData = content => htmlToReactParser.parse(content);

  const fetchBenefitsHistoryListHandler = languageOption =>
    BenefitsServiceActions.fetchBenefitsHistoryList(
      dispatch,
      languageOption.value
    );

  const {
    benefitsHistoryPageData,
    loading,
    error,
    benefitsHealthCareList
  } = benefitHealthCareReducerData;

  const dashboardHeaderLinksContent =
    benefitsHistoryPageData &&
    benefitsHistoryPageData.content &&
    benefitsHistoryPageData.content.benefitshistory &&
    benefitsHistoryPageData.content.benefitshistory.content &&
    benefitsHistoryPageData.content.benefitshistory.content
      .dashboardHeaderLinks;

  const historyTableContent =
    benefitsHistoryPageData &&
    benefitsHistoryPageData.content &&
    benefitsHistoryPageData.content.benefitshistory &&
    benefitsHistoryPageData.content.benefitshistory.content &&
    benefitsHistoryPageData.content.benefitshistory.content;

  const buttonClickHandler = (target, data) => {
    //return //target !== "" && props.history.push("/home");
    return props.history.push({pathname: "/user/my-benefits",
      state : {
          menuItem : "myBenefits"
      }
    });
  };

  const printClickHandler = (target, data) => {
    var printContentHTML = document.getElementById("printInnerHTML").innerHTML;
    printTable.printContents(printContentHTML);
  };

  const onShowVideo = (e) => {
  	e.preventDefault();
    try { window.appInsights.trackEvent('Benefit History help video', { 'eventName': 'Video Started' }); }
    catch { 
      // console.log('trackevent not working'); 
    }
    setshowVideo(!showVideo);
  }

  const onHideVideo = (e) => {
  	e.preventDefault();
  	setshowVideo(!showVideo);
  }

  const inactiveBenefitsData =
    benefitsHealthCareList &&
    benefitsHealthCareList.inactiveBenefits &&
    benefitsHealthCareList.inactiveBenefits.length &&
    benefitsHealthCareList.inactiveBenefits;

    const tableDataRes =
    benefitsHealthCareList && 
    historyTableContent &&
    benefitsHealthCareList.inactiveBenefits &&( tableType === "healthcare"
    ? updateFormat(JSON.parse(JSON.stringify(benefitsHealthCareList.inactiveBenefits.healthcareBenefits)),historyTableContent && historyTableContent.healthcare)
    : tableType === "snap"
    ? updateFormat(JSON.parse(JSON.stringify(benefitsHealthCareList.inactiveBenefits.snapBenefits)),historyTableContent && historyTableContent.snap)
    : tableType === "tanf"
    ? updateFormat(JSON.parse(JSON.stringify(benefitsHealthCareList.inactiveBenefits.tanfBenefits)),historyTableContent && historyTableContent.tanf)
    : tableType === "liheap"
    ? updateFormat(JSON.parse(JSON.stringify(benefitsHealthCareList.inactiveBenefits.energyAssistanceBenefits)),historyTableContent && historyTableContent.liheap)
    : []);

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
        {tableType && historyTableContent && historyTableContent[tableType] && (
          <div
            id={`${historyTableContent[tableType].config.id}`}
            className={`dashboard-benefits-content-container
                    ${historyTableContent.healthcare.config.theme ||
                      "theme-background-light"}
                    ${
                      historyTableContent.healthcare.config.className
                    } || "tall"}`}
          >
            {historyTableContent && (
              <div className="benefit-content-block" id="printInnerHTML">
                {benefitsHealthCareList &&
                benefitsHealthCareList.inactiveBenefits &&
                tableDataRes &&
                tableDataRes.length ? (
                  <Card className="benefit-card-wrap">
                    <Card.Header>
                      <Card.Title className="text-left">
                        {historyTableContent[tableType].config.headerText}
                      </Card.Title>
                    </Card.Header>
                    <Card.Body>
                      <React.Fragment>
                        <div className="d-none d-lg-block">
                          <ExpandableTable
                            rows={tableDataRes}
                            cols={
                              historyTableContent[tableType].content.table
                                .headers
                            }
                            isExpandable={
                              historyTableContent[tableType].content.table
                                .isExpandable
                            }
                            expandableRowData={
                              historyTableContent[tableType].content.table
                                .expandableRowData
                            }
                            hasPagination={
                              historyTableContent[tableType].content.table
                                .hasPagination || false
                            }
                            rowLimitPerPage={
                              historyTableContent[tableType].content.table
                                .rowLimitPerPage || 5
                            }
                            isToolTipEnabled={
                              historyTableContent[tableType].content.table.isToolTipEnabled
                            }
                            toolTipField={
                              historyTableContent[tableType].content.table.isToolTipEnabled && historyTableContent[tableType].content.table.tooltipInfo
                                .field
                            }
                            toolTipData={getParseData(
                              historyTableContent[tableType].content.table.isToolTipEnabled && historyTableContent[tableType].content.table.tooltipInfo
                                .text
                            )}
                          />
                        </div>
                        <div className="d-lg-none d-block table-device-display">
                          {/* {renderAccordian([...healthcareBenefitsData,...blocks.healthcare.content.table.expandableRowData],blocks.healthcare.content.table.headers)} */}
                          <RenderMobileTable
                            rows={tableDataRes}
                            cols={
                              historyTableContent[tableType].content.table
                                .isExpandable
                                ? [
                                    ...historyTableContent[tableType].content.table
                                    .headers,
                                    ...historyTableContent[tableType].content.table
                                    .expandableRowData
                                  ]
                                : historyTableContent[tableType].content.table
                                .headers
                            }
                            tableStyle = {historyTableContent[tableType].content.table.mobileViewStyle || 'card'}
                            hasPagination={ true
                              /* historyTableContent[tableType].content.table
                                .hasPagination || false */
                            }
                            rowLimitPerPage = {5}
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
                      historyTableContent[tableType].content.table
                        .viewHistoryButton
                    }
                    onClickHandler={buttonClickHandler}
                  />
                </Row>
              </div>
            )}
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
              {benefitsHistoryPageData &&
              benefitsHistoryPageData.content &&
              benefitsHistoryPageData.content.header ? (
                <Header
                  {...benefitsHistoryPageData.content.header}
                  onLanguageChange={fetchBenefitsHistoryListHandler}
                />
              ) : (
                ""
              )}

              {benefitsHistoryPageData &&
              benefitsHistoryPageData.content &&
              benefitsHistoryPageData.content.banner ? (
                <Banner
                  config={benefitsHistoryPageData.content.banner.config}
                  content={benefitsHistoryPageData.content.banner.content}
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
                  <div className="button-container benefitHistoryPrint">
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
                  </div>
                  {renderHistoryTableContent()}
                </div>
              </div>

              {benefitsHistoryPageData &&
              benefitsHistoryPageData.content &&
              benefitsHistoryPageData.content.footer ? (
                <Footer {...benefitsHistoryPageData.content.footer} />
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
export default withRouter(DashboardMyBenefitsHistory);
