/*
 * This component is used to render
 * content of dashboard inbox my documents.
 */

import React from "react";
import { withRouter } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import PropTypes from "prop-types";

import "./dashboardInboxDocumentsContent.less";

const DashboardInboxDocumentsContent = props => {
  /* istanbul ignore next */
  const navigate = href => {
    if (href !== "") {
      props.history.push(href);
    }
  };

  return (
    <Container
      id={`${props.config.id}`}
      className={`dashboard-inbox-documents-content-container
			${props.config.theme || "theme-background-light"}
			${props.className} ${props.config.height || "tall"}`}
    >
      <Row>
        {props.content.sections.map((section, i) => {
          return (
            <Col
              id={section.config.id}
              lg={
                props.config.columns === "2"
                  ? 6
                  : props.config.columns === "3"
                  ? 4
                  : props.config.columns === "4"
                  ? 3
                  : 12
              }
              md={12}
              sm={12}
              key={`inbox-section-${section.config.id}-${i}`}
            >
              <div
                className={`uploadDocsIntro-content ${section.config.theme ||
                  "theme-background-light-grey"}
							text-${section.config.align}`}
              >
                <div className="uploadDocsIntro-header">
                  {section.content.iconDetails ? (
                    <img
                      className="uploadDocsIntro-header-icon"
                      src={section.content.iconDetails.url}
                      alt={section.content.iconDetails.alt || ""}
                      title={section.content.iconDetails.title}
                    />
                  ) : (
                    ""
                  )}
                  {section.content.headline && section.content.headline.text ? (
                    <h4 className="uploadDocsIntro-header-text">
                      {props.htmlToReactParser.parse(
                        section.content.headline.text
                      )}
                    </h4>
                  ) : (
                    ""
                  )}
                </div>
                {section.content.paragraph ? (
                  <div className="uploadDocsIntro-paragraph">
                    {section.content.paragraph.text ? (
                      <React.Fragment>
                        {props.htmlToReactParser.parse(
                          section.content.paragraph.text
                        )}
                      </React.Fragment>
                    ) : (
                      ""
                    )}
                  </div>
                ) : (
                  ""
                )}
                {section.content.primaryButton ? (
                  <div className="uploadDocsIntro-button">
                    {section.content.primaryButton.text ? (
                      <Button
                        variant="dark"
                        className="inbox-document-button"
                        onClick={
                          /* istanbul ignore next */ () =>
                            navigate(
                              section.content.primaryButton.href
                                ? section.content.primaryButton.href
                                : "#"
                            )
                        }
                      >
                        {section.content.primaryButton.text.toUpperCase()}
                      </Button>
                    ) : (
                      ""
                    )}
                  </div>
                ) : (
                  ""
                )}
              </div>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

DashboardInboxDocumentsContent.propTypes = {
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

DashboardInboxDocumentsContent.defaultProps = {
  config: {
    theme: "theme-background-light",
    id: "",
    align: "center",
    height: "tall",
    columns: "2"
  },
  content: {
    sections: [
      {
        config: {
          theme: "theme-background-light-grey",
          id: "",
          align: "center",
          height: "tall",
          columns: "2"
        },
        content: {
          headline: {
            text: "Upload and submit documents",
            iconDetails: {
              alt: "upload and submit documents icon",
              title: "upload and submit documents icon",
              url: "/src/resources/images/icon-Upload-Submit-Documents.png"
            }
          },
          paragraph: {
            text:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis lectus, molestie aliquet justo sit amet, sollicitudin cursus ipsum. In mattis lorem nec ipsum pulvinar pulvinar. Donec vulputate pharetra urna, id sollicitudin lacus cursus ac. Cras sed est lacus.Sed tristique elit tellus, id fermentum purus tempus non.Nunc gravida ac lorem egestas iaculis.Integer egestas lorem id viverra facilisis.Mauris sed lacus a ligula condimentum maximus a sed est.Curabitur vitae facilisis dui.Nulla vestibulum mauris posuere, elementum tellus id, faucibus ipsum.Sed luctus nibh nec nibh gravida, et pretium diam accumsan."
          },
          primaryButton: {
            href: "#",
            id: "93",
            target: "_self",
            text: "SELECT FILES TO UPLOAD"
          }
        }
      },
      {
        config: {
          theme: "theme-background-light-grey",
          id: "",
          align: "center",
          height: "tall",
          columns: "2"
        },
        content: {
          headline: {
            text: "My saved documents",
            iconDetails: {
              alt: "my saved documents icon",
              title: "my saved documents icon",
              url: "/src/resources/images/icon-My-Saved-Documents.png"
            }
          },
          paragraph: {
            text:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas felis lectus, molestie aliquet justo sit amet, sollicitudin cursus ipsum. In mattis lorem nec ipsum pulvinar pulvinar. Donec vulputate pharetra urna, id sollicitudin lacus cursus ac.<br/><br/>Cras sed est lacus.Sed tristique elit tellus, id fermentum purus tempus non.Nunc gravida ac lorem egestas iaculis.Integer egestas lorem id viverra facilisis.Mauris sed lacus a ligula condimentum maximus a sed est.Curabitur vitae facilisis dui."
          },
          primaryButton: {
            href: "#",
            id: "93",
            target: "_self",
            text: "SEND DOCUMENTS TO STATE"
          }
        }
      }
    ]
  },
  className: ""
};

export default withRouter(DashboardInboxDocumentsContent);
