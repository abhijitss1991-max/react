import React from "react";
import { Col, Container, Row, Form } from "react-bootstrap";
import FormGroup from "@material-ui/core/FormGroup";
import htmlToReact from "html-to-react";
import Button from '@material-ui/core/Button';

import { WizardContext,WizardProviderInstance } from "./contextProvider";
import CustomModal from "../../components/modal/customModal";
import JSONSteps from "./jsonSteps";
import { withRouter } from "react-router-dom"
import {getLangCdTxtJson} from "./moduleLevelJSONs/pageTemplateJson";
import Survey from "../../components/Survey/Survey"

import "../../components/whatNextComponent/whatNextComponent.less";
import Storage from "../../utils/storage";

class WhatsNext extends React.Component {
  constructor(props) {
    super(props);
    this.errors = "";
    this.state = {
      openModal: false,
      showSurveyModal: false,
      surveySwitchOff: true
		};
	}

	// showModal = (e) => {
	//   this.setState(prevState => ({
	//     openModal: !prevState.openModal
	//   }))
  // }

  turnoffSurvey = () => {
		this.setState({ surveySwitchOff: false });
  };
  
  onSurveyCloseHandle = (isSubmitted,isSurveyPosted=false) => {
		this.setState(
			{
				showSurveyModal: false
			},
			() => {
				if (isSubmitted) {
          if(isSurveyPosted){
            this.turnoffSurvey();
            this.props.history.push("/user/dashboard")
          }else{
            this.props.history.push("/user/dashboard")
          }					  
				} else {
          this.turnoffSurvey();
          this.props.history.push("/user/dashboard")
					return false;
				}
			}
		);
	};

	renderSurveyModal = modalState => {
		return (
      Storage.getItem('retrievalType') == "Renew" ? 
      <Survey
				showSurveyModal={modalState}
				screenName="renewal"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
      /> :
			<Survey
				showSurveyModal={modalState}
				screenName="reportchange"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
		);
	};

	goToDashboard = () => {
    //window.location.href="/consumer/user/dashboard"
    this.state.surveySwitchOff ?
    this.setState(
      {
        showSurveyModal: true
      }
    ) : this.props.history.push("/user/dashboard");
		
	};

  render() {
    const { subFields, fields, section } = this.props;
    const htmlToReactParser = new htmlToReact.Parser();
    var templateContent = getLangCdTxtJson();
    var steps = null;
    if (JSONSteps.steps != null) {
      steps = JSONSteps.steps;
    }

    steps.forEach((step, stepIndex) => {
      step.sections.forEach(section => {
        let fieldDetails = section.fields.filter(
          f => f.component == "houseHoldMembers"
        );
        if (fieldDetails && fieldDetails.length > 0) {
          let snapVal = [];
          let healthVal = [];
          let tanfVal = [];
          let liheapVal = [];
          fieldDetails.forEach(fieldDetail => {
            if (
              fieldDetail &&
              fieldDetail.currentValue &&
              fieldDetail.currentValue.length > 0
            ) {
              snapVal = fieldDetail.currentValue.filter(
                c => c.snapInd == "YES"
              );
              healthVal = fieldDetail.currentValue.filter(
                c => c.healthcareInd == "YES"
              );
              tanfVal = fieldDetail.currentValue.filter(
                c => c.tanfInd == "YES"
              );
              liheapVal = fieldDetail.currentValue.filter(
                c => c.energyAssistanceInd == "YES"
              );
            }
          });
          if (healthVal && healthVal.length > 0) {
            subFields &&
              subFields.forEach(subField => {
                if (subField && subField.name == "healthCoverageSection") {
                  subField.shouldBeRendered = true;
                }
              });
          }
          if (snapVal && snapVal.length > 0) {
            subFields.forEach(subField => {
              if (subField && subField.name == "snapSection") {
                subField.shouldBeRendered = true;
              }
            });
          }
          if (tanfVal && tanfVal.length > 0) {
            subFields.forEach(subField => {
              if (subField && subField.name == "tanfSection") {
                subField.shouldBeRendered = true;
              }
            });
          }
          if (liheapVal && liheapVal.length > 0) {
            subFields.forEach(subField => {
              if (subField && subField.name == "liheapSection") {
                subField.shouldBeRendered = true;
              }
            });
          }
        }
      });
    });
    return (
      <FormGroup>
        <WizardContext.Consumer>
          {({
            currentStepIndex,
            goToStep
          }) => (
            <div className="what-next-container">
              <Container fluid="true">
                {subFields.map((sf, sfIndex) => (
                  <React.Fragment key={`${sfIndex}-${sf.id}`}>
                    <Row className="sub-section-header">
                      <Col md={12}>
                        {sf.headline.text && sf.shouldBeRendered == true && (
                          <div className={"page-head"}>
                            <a
                              className="custom-section-head-link"
                              href={sf.headline.href}
                              target={
                                sf.href !== "" && sf.href !== "#"
                                  ? "_blank"
                                  : ""
                              }
                            >
                              {sf.headline.text}
                            </a>
                          </div>
                        )}
                      </Col>
                    </Row>
                    <Row className="sub-section-body">
                      <Col md={12}>
                        {sf.subFieldSectionType == "successInfo" ? (
                          <div className="d-flex flex-column align-items-center successinfo-container py-1">
                            {sf.subFieldType == "image" ? (
                              <img
                                key={`${sfIndex}-${sf.id}`}
                                src={sf.iconDetails.url}
                                className="align-self-center mr-3"
                                alt={sf.iconDetails.altText}
                              />
                            ) : sf.subFieldType == "header" ? (
                              <span
                                key={`${sfIndex}-${sf.id}`}
                                className="header-style"
                              >
                                {htmlToReactParser.parse(sf.text)}
                              </span>
                            ) : sf.subFieldType == "paragraph" ? (
                              <span
                                key={`${sfIndex}-${sf.id}`}
                                className="content-style"
                              >
                                {htmlToReactParser.parse(sf.text)}
                              </span>
                            ) : sf.subFieldType == "description" ? (
                              <span
                                key={`${sfIndex}-${sf.id}`}
                                className="desc-style"
                              >
                                {htmlToReactParser.parse(sf.text)}
                              </span>
                            ) : null}
                          </div>
                        ) : sf.subFieldSectionType == "control" ? (
                          <>
                            {
                              WizardProviderInstance.state.isRegisteredVoter && sf.name == "backToHomeButton" ?(<Col
                                md={{ span: 12 }}
                                className={`btn-${sf.className} my-3 d-flex justify-content-center justify-content-md-end`}
                              >
                                <Button 
                                  variant={sf.config.theme}
                                  onClick={(e)=>this.goToDashboard(e)}
                                  className={sf.className}
                                  disabled={false}
                                >
                                  {sf.content.text.toUpperCase()}
                                </Button>
                              </Col>): null
                            }
                            {
                              WizardProviderInstance.state.isRegisteredVoter == false && sf.name=="nextButton"? (<Col
                                md={{ span: 12 }}
                                className={`btn-${sf.className} my-3 d-flex justify-content-center justify-content-md-end`}
                              >
                                <Button 
                                  onClick={goToStep(currentStepIndex+1, false, false, '', true)}
                                  variant={sf.config.theme}
                                  className={sf.className}
                                  disabled={false}
                                >
                                  {sf.content.text.toUpperCase()}
                                </Button>
                              </Col>):null
                            }
                            
                          </>
                        )  : (
                          <div className="media page-body">
                            {sf.subFieldType == "image" &&
                            sf.shouldBeRendered == true ? (
                              <img
                                key={`${sfIndex}-${sf.id}`}
                                src={sf.iconDetails.url}
                                className="align-self-start mb-3 mr-md-3"
                                alt={sf.iconDetails.altText}
                              />
                            ) : sf.subFieldType == "paragraph" &&
                              sf.shouldBeRendered == true ? (
                              <div
                                key={`${sfIndex}-${sf.id}`}
                                className="media-body"
                              >
                                {htmlToReactParser.parse(sf.text)}
                              </div>
                            ) : sf.subFieldType == "video" &&
                              sf.shouldBeRendered == true ? (
                              <Row
                                key={`${sfIndex}-${sf.id}`}
                                className="ml-md-3 mt-3 mt-md-0"
                              >
                                <Col md={{ span: 12 }} className="thumbnail">
                                  {sf.thumbnail &&
                                    sf.thumbnail.url &&
                                    sf.iconDetails.url && (
                                      <React.Fragment>
                                        <img
                                          src={sf.thumbnail.url || ""}
                                          alt={sf.thumbnail.altText || ""}
                                        />

                                        <a
                                          className="play-button"
                                          href={sf.iconDetails.url}
                                          target="_blank"
                                        >
                                          <span className="d-none">play</span>
                                        </a>
                                      </React.Fragment>
                                    )}
                                </Col>
                              </Row>
                            ) : sf.subFieldType == "imageWithText" &&
                              sf.shouldBeRendered == true ? (
                              <Row key={`${sfIndex}-${sf.id}`}>
                                <Col sm={4}>
                                  <img
                                    key={`${sfIndex}-${sf.id}`}
                                    src={sf.iconDetails.url}
                                    className="align-self-start mb-3 mr-md-3"
                                    alt={sf.iconDetails.altText}
                                  />
                                </Col>
                                <Col sm={8}>
                                  <div
                                    key={`${sfIndex}-${sf.id}`}
                                    className="paragraph-body"
                                  >
                                    {htmlToReactParser.parse(sf.text)}
                                  </div>
                                </Col>
                              </Row>
                            ) : sf.subFieldType == "videoWithText" &&
                              sf.shouldBeRendered == true ? (
                              <Row>
                                <Col sm={8}>
                                  <div
                                    key={`${sfIndex}-${sf.id}`}
                                    className="media-body"
                                  >
                                    {htmlToReactParser.parse(sf.text)}
                                  </div>
                                </Col>
                                <Col sm={4}>
                                  <Row
                                    key={`${sfIndex}-${sf.id}`}
                                    className="mr-md-0 mt-3 mt-md-0"
                                  >
                                    <Col
                                      md={{ span: 12 }}
                                      className="thumbnail"
                                    >
                                      {sf.thumbnail &&
                                        sf.thumbnail.url &&
                                        sf.iconDetails.url && (
                                          <React.Fragment>
                                            <img
                                              src={sf.thumbnail.url || ""}
                                              alt={sf.thumbnail.altText || ""}
                                            />

                                            <a
                                              className="play-button"
                                              href={sf.iconDetails.url}
                                              target="_blank"
                                            >
                                              <span className="d-none">
                                                play
                                              </span>
                                            </a>
                                          </React.Fragment>
                                        )}
                                    </Col>
                                  </Row>
                                </Col>
                              </Row>
                            ) : null}
                          </div>
                        )}
                      </Col>
                    </Row>
                  </React.Fragment>
                ))}
              </Container>
              {/* {this.state.openModal == true ? (<CustomModal
                      paragraph=""
                      title={templateContent.whatsNextTitle}
                      onHide={(e) => {
                        this.showModal(e)
                      }}
                      onModalButtonClick={(e) => {
                        this.showModal(e)
                        this.goToDashboard()
                      }}
                      containsControl={true}
                      primaryButton= {{
                        id: '',
                        href: '/consumer/user/dashboard',
                        text: templateContent.understand,
                        target: '',
          
                      }}
                      show={this.state.openModal}
                      closeLink={{
                        image_url: "/src/resources/images/modal_close.png",
                        altText: "close",
                        title: ""
                      }}
                    />): null} */}
            </div>
          )}
        </WizardContext.Consumer>
            {this.state.showSurveyModal ? (
									this.renderSurveyModal(this.state.showSurveyModal)
						) : (	"" )}
      </FormGroup>
    );
  }
}

export default withRouter(WhatsNext);
