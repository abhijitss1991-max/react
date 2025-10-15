/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inifinite Computer Solutions, Sep 2021.
 * Author: Mounika Velkur
 */

import { Row, Card, Col, Form,Button } from "react-bootstrap";
import Tiles from "../dashboardMyBenefitsComponent/tiles";
import './premiumPaymentConfirmation.less';

import {loadPaymentDetailsPage} from "../../actions/premiumPaymentDetails/premiumPaymentDetailsAction";
//import "./dashboardPaymentDetails.less";
import Loader from "../loader/loader";
import Header from '../header/header';
import Banner from '../banner/banner';
import Footer from '../footer/footer';
import ErrorMessage from "../errorMessage/errorMessage";

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import ReactAux from '../../hoc/reactAux/reactAux';
import CustomModal from '../modal/customModal';
import htmlToReact from 'html-to-react';
import Storage from "../../utils/storage"


class PremiumPaymentConfirmation extends Component {
  constructor(props){
    super(props);
    this.htmlToReactParser = new htmlToReact.Parser();
    this.state={
      previousPath: props.location.state && props.location.state.pathHistory,
      setBackToBenefits: props.location.state && props.location.state.setBackToBenefits,
      showVideo: false,
      paymentDetails : props.location.state && props.location.state.confirmationData
    }
    
  }

  componentDidMount(){
    const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.loadPaymentDetailsPage(defaultLangObj).then(() => {
				this.setState({confirmationTabFields : this.props.paymentConfirmationData.content.PaymentDetails.content.confirmationFields});
			});
		} else {
			this.props.loadPaymentDetailsPage().then(() => {
				this.setState({confirmationTabFields : this.props.paymentConfirmationData.content.PaymentDetails.content.confirmationFields});
			});
		}
    this.scrollToTop()
  }
  onChangeFetchPaymentDetail = (languageOption) => {
    this.props.loadPaymentDetailsPage(languageOption.value).then(() => {
      //this.setInitialState();
      this.setState({confirmationTabFields : this.props.paymentConfirmationData.content.PaymentDetails.content.confirmationFields});
    });
    this.scrollToTop()
  }
  
  scrollToTop = () => {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  };
  onShowVideo = (e) => {
  	e.preventDefault();
	try { window.appInsights.trackEvent('Benefit help video', { 'eventName': 'Video Started' }); }
	catch { 
    // console.log('trackevent not working'); 
  }
    this.setState({showVideo:true})
  }

   onHideVideo = (e) => {
  	e.preventDefault();
  	this.setState({showVideo:false})
  }
  onOkClick = (href) => {
    this.props.history.push("/user/dashboard", {
      setTabFromBenefitHistory: this.state.setBackToBenefits
    });
  }

  renderDashboardHeaderLinks = (benefitHeaderLinks) => {
		return benefitHeaderLinks.map((item, i) => {
			return (
				<React.Fragment key={`dashboard-header-link-${item.id}-${i}`}>
					{item.show && i < 2 ? (
						<div
							className="dashboard-header-link">
							{(item.href.indexOf('gateway.ga.gov') > -1) &&
								<a
									href={item.href || ''}
									target={item.target || '_blank'}
									className="d-flex align-items-center">
									{item.iconDetails &&
										<img
											src={item.iconDetails.url || ''}
											alt={item.iconDetails.altText || ''}
											className="mr-2"/>
									}
									<p className="my-0">{item.text}</p>
								</a>
							}

							{item.href === '/src/resources/videos/instruction_video.mp4' &&
								<React.Fragment>
									<a
										href=""
									onClick={/* istanbul ignore next */
										(e) => {
											e.preventDefault();
											try { window.appInsights.trackEvent('Benefit help video', { 'eventName': 'Video Started' }); }
											catch { 
                        // console.log('trackevent not working'); 
                      }
											this.onShowVideo(e);
										}}
										className="d-flex align-items-center video-link">
										{item.iconDetails &&
											<img
												src={item.iconDetails.url || ''}
												alt={item.iconDetails.altText || ''}
												className="mr-2"/>
										}
										<p className="my-0">{item.text}</p>
									</a>
                  <CustomModal
                    paragraph=""
                    title=""
                    url={item.href}
                    autoPlay={false}
                    muted={true}
                    onHide={/* istanbul ignore next */ e => this.onHideVideo(e)}
                    onModalButtonClick={() => {}}
                    show={this.state.showVideo}
                    primaryButton={null}
                    secondaryButton={null}
                    closeLink={{
                      image_url: "/src/resources/images/modal_close.png",
                      altText: "close",
                      title: ""
                    }}
                  />
								</React.Fragment>
							}
						</div>
					) : ''}
				</React.Fragment>
			);
		});
  };

  render() {
    const { paymentConfirmationData, loading, error } = this.props;
    const { confirmationFormHeaderText, confirmationTabFields, confirmationPrimaryButton } = Object.keys(paymentConfirmationData).length && paymentConfirmationData.content.PaymentDetails.content
    return (
			<ReactAux>
    <React.Fragment>
      {loading ? (
        <Loader />
      ) : (
          <React.Fragment>
            {error ? (
              <ErrorMessage text={error} />
            ) : (
                <React.Fragment>
                  {paymentConfirmationData && paymentConfirmationData.config ? <div
                    id={`${paymentConfirmationData.config.id} || benefits-wrapper`}
                    className={`dashboard-benefits-content-container
                    ${paymentConfirmationData.config.theme || "theme-background-light"}
                    ${paymentConfirmationData.config.className} ${paymentConfirmationData.config.height || "tall"}`}
                  >
                    {paymentConfirmationData &&
                      paymentConfirmationData.content ?                          
                            <div className="benefit-content-block">
                            <React.Fragment>
                                    {paymentConfirmationData.content.header ?
                                      <Header
                                        {...paymentConfirmationData.content.header}
                                        onLanguageChange=
                                        {this.onChangeFetchPaymentDetail} />
                                      : ''
                                    }

                                    {paymentConfirmationData.content.banner ?
                                      <Banner
                                        config={paymentConfirmationData.content.banner.config}
                                        content={paymentConfirmationData.content.banner.content}
                                      /> : ''
                                    }
                                    <div className={`dashboard-container
                                    ${paymentConfirmationData.config.className || 'dashboard'}
                                    ${paymentConfirmationData.config.theme || 'theme-background-light-grey'}`}
                                    id={paymentConfirmationData.config.id || 'dashboard'}>
                                    {paymentConfirmationData.content.benefitHeaderLinks &&
                                      paymentConfirmationData.content.benefitHeaderLinks.length > 0 &&
                                      <div className="d-flex flex-column flex-sm-row
                                      justify-content-end dashboard-header-link mb-3">
                                        {this.renderDashboardHeaderLinks(paymentConfirmationData.content.benefitHeaderLinks)}
                                        {paymentConfirmationData.content.modal && paymentConfirmationData.content.modal[0] ? '' : ''}
                                      </div>
                                    }
                                     <Card className="benefit-card-wrap">
                                <Card.Header>
                                  <Card.Title className="text-center">
                                    {paymentConfirmationData.content.PaymentDetails && paymentConfirmationData.content.PaymentDetails.config 
                                      && paymentConfirmationData.content.PaymentDetails.config.confirmationHeaderText}
                                  </Card.Title>
                                </Card.Header>
                                <Card.Body>
                                <Form.Group
                                  key={1}
                                  md={12}
                                  className={`text-md-${confirmationFormHeaderText.textAlign} text-center p-root ${confirmationFormHeaderText.className ? confirmationFormHeaderText.className : ''}`}
                                >
                                  <Form.Label>
                                    {this.htmlToReactParser.parse(confirmationFormHeaderText.defaultValue)}
                                  </Form.Label>
                                </Form.Group>
                                      {paymentConfirmationData.content.PaymentDetails && paymentConfirmationData.content.PaymentDetails.content ?
                                        <React.Fragment>
                                        <Card className="inner-card ">
                                          
                                          <Card.Body>
                                            <div className="tile">
                                              {confirmationTabFields &&
                                                confirmationTabFields.map((item, key) => {
                                                  return <Tiles {...item} {...this.state.paymentDetails} key={key} />
                                                })}
                                            </div>
                                          </Card.Body>
                                        </Card>
                                        <Form.Group
                                  key={1}
                                  md={12}
                                  className="text-center"
                                >
                                        <Button type="button" variant="dark" className = "text-center" onMouseDown={(e) =>
                                          this.onOkClick(confirmationPrimaryButton[0].href)}>
                                          {confirmationPrimaryButton[0].text.toUpperCase()}
                                      </Button>
                                      </Form.Group>
                                      </React.Fragment>
                                        : ''
                                      }

                                </Card.Body>
                                <Card.Footer>

                                </Card.Footer>
                              </Card>
                              
                                  </div>
                                  </React.Fragment>
                             {paymentConfirmationData.content.footer ?
                                <Footer
                                  {...paymentConfirmationData.content.footer} /> : ''
                              }
                            </div>
                          :null
                      }
                  </div> : null}
                </React.Fragment>
              )}
          </React.Fragment>
        )}
    </React.Fragment>
    </ReactAux>
    );
};
}


const mapStateToProps = state => ({
	loading: state.premiumPaymentReducer.loading,
	error: state.premiumPaymentReducer.error,
	paymentConfirmationData: state.premiumPaymentReducer.benefitsPaymentDetailsData,
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		loadPaymentDetailsPage
	},
	dispatch
);
export default connect(mapStateToProps, mapDispatchToProps)(PremiumPaymentConfirmation);
