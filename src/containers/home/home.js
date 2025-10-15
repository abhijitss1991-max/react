/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from "react";
import { connect } from "react-redux";
import PropTypes from "prop-types";
import { bindActionCreators } from "redux";

import Announcement from "../../components/announcement/announcement";
import Banner from "../../components/banner/banner";
import CreateAccount from "../../components/createAccount/createAccount";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";
import ProgramCarousel from "../../components/programCarousel/programCarousel";
import ProgramPanel from "../../components/programPanel/programPanel";
import Loader from "../../components/loader/loader";
import ErrorMessage from "../../components/errorMessage/errorMessage";

import { fetchHomePageData } from "../../actions/home/homeActions";
import { setEligibilityPrograms } from "../../actions/eligibilityResult/eligibilityResultActions";

import Storage from "../../utils/storage";

class Home extends React.Component {
  componentDidMount() {
    if (Storage.getItem("defaultLangCode")) {
      this.props.fetchHomePageData(Storage.getItem("defaultLangCode"));
    } else {
      this.props.fetchHomePageData();
    }
  }

  onClickCreateAccount = () => {
    this.props.history.push("/create-account");
  };

  fetchHomePageData = languageOption => {
    this.props.fetchHomePageData(languageOption.value);
  };

	modalButtonClick = () => {
		try { window.appInsights.trackEvent('User started screening', { 'userid': "GuestUser" }); }
		catch { 
			// console.log('trackevent not working'); 
		}
		this.props.history.push('/eligibility-questions');
	}

  onApplyNowButtonClick = () => {
    this.props.history.push("/login");
  };

  handleCheckedChange = (checked, id) => {
    this.props.setEligibilityPrograms(checked, id);
  };

  render() {
    const { homePageData, loading, error } = this.props;
    //console.log("home props: ", this.props);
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
                {homePageData &&
                homePageData.content &&
                homePageData.content.header ? (
                  <Header
                    {...homePageData.content.header}
                    onLanguageChange={this.fetchHomePageData}
                  />
                ) : (
                  ""
                )}

                {homePageData &&
                homePageData.content &&
                homePageData.content.announcement ? (
                  <Announcement
                    config={homePageData.content.announcement.config}
                    content={homePageData.content.announcement.content}
                  />
                ) : (
                  ""
                )}

                {homePageData &&
                homePageData.content &&
                homePageData.content.banner ? (
                  <Banner
                    config={homePageData.content.banner.config}
                    content={homePageData.content.banner.content}
                    onModalButtonClick={this.modalButtonClick}
                  />
                ) : (
                  ""
                )}

                {homePageData &&
                homePageData.content &&
                homePageData.content.createAccount ? (
                  <CreateAccount
                    onClickCreateAccount={this.onClickCreateAccount}
                    {...homePageData.content.createAccount}
                  />
                ) : (
                  ""
                )}

                {homePageData &&
                homePageData.content &&
                homePageData.content.programPanel ? (
                  <ProgramPanel
                    onApplyNowButtonClick={this.onApplyNowButtonClick}
                    {...homePageData.content.programPanel}
                    onCheckedChanged={this.handleCheckedChange}
                  />
                ) : (
                  ""
                )}

                {homePageData &&
                homePageData.content &&
                homePageData.content.programCarousel ? (
                  <ProgramCarousel
                    config={homePageData.content.programCarousel.config}
                    content={homePageData.content.programCarousel.content}
                  />
                ) : (
                  ""
                )}

                {homePageData &&
                homePageData.content &&
                homePageData.content.footer ? (
                  <Footer {...homePageData.content.footer} />
                ) : (
                  ""
                )}
              </React.Fragment>
            )}
          </React.Fragment>
        )}
      </React.Fragment>
    );
  }
}

const mapStateToProps = state => ({
  homePageData: state.homeReducer.homePageData.homePageData,
  loading: state.homeReducer.loading,
  error: state.homeReducer.error
});

const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      fetchHomePageData,
      setEligibilityPrograms
    },
    dispatch
  );

Home.propTypes = {
  setEligibilityPrograms: PropTypes.func.isRequired,
  fetchHomePageData: PropTypes.func.isRequired,
  error: PropTypes.string,
  loading: PropTypes.bool,
  history: PropTypes.shape({
    push: PropTypes.func
  }),
  homePageData: PropTypes.shape({
    stateCode: PropTypes.string,
    langCode: PropTypes.string,
    pageId: PropTypes.string,
    pageName: PropTypes.string,
    config: PropTypes.shape({
      id: PropTypes.string,
      align: PropTypes.string,
      backgroundImage: PropTypes.shape({
        url: PropTypes.string,
        size: PropTypes.string,
        alt: PropTypes.string,
        position: PropTypes.string
      })
    }),
    content: PropTypes.shape({
      header: PropTypes.shape({
        config: PropTypes.shape({
          id: PropTypes.string,
          align: PropTypes.string,
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ])
        }).isRequired,
        content: PropTypes.shape({
          logoDetails: PropTypes.shape({
            items: PropTypes.arrayOf(
              PropTypes.shape({
                id: PropTypes.string.isRequired,
                url: PropTypes.string.isRequired,
                altText: PropTypes.string,
                title: PropTypes.string,
                textAlign: PropTypes.string,
                href: PropTypes.string.isRequired,
                target: PropTypes.string
              })
            ).isRequired
          }).isRequired,
          navigationDetails: PropTypes.shape({
            textAlign: PropTypes.string,
            items: PropTypes.arrayOf(
              PropTypes.shape({
                id: PropTypes.string.isRequired,
                text: PropTypes.string.isRequired,
                href: PropTypes.string.isRequired,
                target: PropTypes.string,
                highlight: PropTypes.bool
              })
            ).isRequired
          }).isRequired,
          languageDetails: PropTypes.shape({
            textAlign: PropTypes.string,
            defaultLang: PropTypes.shape({
              value: PropTypes.string.isRequired,
              title: PropTypes.string.isRequired
            }).isRequired,
            options: PropTypes.arrayOf(
              PropTypes.shape({
                value: PropTypes.string.isRequired,
                title: PropTypes.string.isRequired
              })
            ).isRequired
          }).isRequired
        }).isRequired,
        onLanguageChange: PropTypes.func,
        className: PropTypes.string
      }),
      banner: PropTypes.shape({
        config: PropTypes.shape({
          id: PropTypes.string,
          bannerImage: PropTypes.shape({
            url: PropTypes.string.isRequired,
            alt: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired
          }).isRequired,
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ]),
          height: PropTypes.oneOf(["short", "tall"]),
          align: PropTypes.oneOf(["right", "left"]).isRequired
        }),
        content: PropTypes.shape({
          headline: PropTypes.shape({
            text: PropTypes.string.isRequired
          }).isRequired,
          paragraph: PropTypes.shape({
            text: PropTypes.string.isRequired
          }),
          primaryButton: PropTypes.shape({
            href: PropTypes.string.isRequired,
            text: PropTypes.string.isRequired,
            id: PropTypes.string,
            target: PropTypes.oneOf(["_self", "_blank"])
          }),
          hatchText: PropTypes.shape({
            text: PropTypes.string
          }),
          modal: PropTypes.shape({
            id: PropTypes.string,
            title: PropTypes.string.isRequired,
            paragraph: PropTypes.string.isRequired,
            primaryButton: PropTypes.shape({
              href: PropTypes.string.isRequired,
              text: PropTypes.string.isRequired,
              id: PropTypes.string,
              target: PropTypes.oneOf(["_self", "_blank"])
            }),
            closeLink: PropTypes.shape({
              image_url: PropTypes.string.isRequired,
              altText: PropTypes.string,
              title: PropTypes.string
            })
          })
        }),
        className: PropTypes.string,
        onModalButtonClick: PropTypes.func
      }),
      announcement: PropTypes.shape({
        config: PropTypes.shape({
          id: PropTypes.string,
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ]),
          height: PropTypes.oneOf(["short", "tall"]),
          align: PropTypes.oneOf(["right", "center", "left"])
        }),
        content: PropTypes.shape({
          announcements: PropTypes.arrayOf(
            PropTypes.shape({
              text: PropTypes.string,
              icon: PropTypes.shape({
                className: PropTypes.string,
                url: PropTypes.string,
                alt: PropTypes.string,
                title: PropTypes.string
              })
            })
          )
        }),
        className: PropTypes.string
      }),
      createAccount: PropTypes.shape({
        viewport: PropTypes.string,
        config: PropTypes.shape({
          id: PropTypes.string,
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ]),
          height: PropTypes.oneOf(["short", "tall"]),
          align: PropTypes.oneOf(["right", "left", "center"])
        }),
        content: PropTypes.shape({
          createLink: PropTypes.shape({
            text: PropTypes.string.isRequired,
            textAlign: PropTypes.oneOf(["right", "left", "center"])
          }).isRequired,
          benefits: PropTypes.shape({
            headline: PropTypes.shape({
              text: PropTypes.string.isRequired
            }),
            textAlign: PropTypes.oneOf(["right", "left", "center"]),
            items: PropTypes.arrayOf(
              PropTypes.shape({
                id: PropTypes.string.isRequired,
                text: PropTypes.string.isRequired,
                iconDetails: PropTypes.shape({
                  url: PropTypes.string.isRequired,
                  altText: PropTypes.string,
                  title: PropTypes.string
                })
              })
            ).isRequired
          }).isRequired
        }),
        className: PropTypes.string
      }),
      programPanel: PropTypes.shape({
        config: PropTypes.shape({
          id: PropTypes.string,
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ]),
          height: PropTypes.oneOf(["short", "tall"]),
          align: PropTypes.oneOf(["right", "left", "center"])
        }),
        content: PropTypes.shape({
          headline: PropTypes.shape({
            text: PropTypes.string.isRequired,
            textAlign: PropTypes.oneOf(["right", "left", "center"])
          }).isRequired,
          applyButton: PropTypes.shape({
            buttonText: PropTypes.string.isRequired,
            textAlign: PropTypes.oneOf(["right", "left", "center"])
          }).isRequired,
          programs: PropTypes.shape({
            textAlign: PropTypes.oneOf(["right", "left", "center"]),
            items: PropTypes.arrayOf(
              PropTypes.shape({
                id: PropTypes.string.isRequired,
                text: PropTypes.string.isRequired,
                isChecked: PropTypes.bool,
                programContent: PropTypes.string.isRequired,
                tooltipContent: PropTypes.string,
                iconDetails: PropTypes.shape({
                  url: PropTypes.string.isRequired,
                  alt: PropTypes.string,
                  title: PropTypes.string
                }),
                tooltipLink: PropTypes.shape({
                  text: PropTypes.string.isRequired,
                  href: PropTypes.string.isRequired,
                  target: PropTypes.string,
                  title: PropTypes.string
                })
              })
            ).isRequired
          }).isRequired
        }),
        className: PropTypes.string
      }),
      programCarousel: PropTypes.shape({
        config: PropTypes.shape({
          id: PropTypes.string,
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ]),
          height: PropTypes.oneOf(["short", "tall"]),
          align: PropTypes.oneOf(["right", "center", "left"]).isRequired
        }),
        content: PropTypes.shape({
          headline: PropTypes.shape({
            text: PropTypes.string.isRequired
          }).isRequired,
          programs: PropTypes.arrayOf(
            PropTypes.shape({
              text: PropTypes.string.isRequired,
              icon: PropTypes.shape({
                className: PropTypes.string.isRequired,
                url: PropTypes.string.isRequired,
                alt: PropTypes.string.isRequired,
                title: PropTypes.string.isRequired
              })
            })
          ).isRequired
        }),
        className: PropTypes.string
      }),
      footer: PropTypes.shape({
        config: PropTypes.shape({
          id: PropTypes.string,
          align: PropTypes.string,
          theme: PropTypes.oneOf([
            "theme-background-dark",
            "theme-background-light",
            "theme-background-light-grey",
            "theme-background-grey",
            "theme-background-dark-grey"
          ])
        }).isRequired,
        content: PropTypes.shape({
          mainContent: PropTypes.shape({
            textAlign: PropTypes.string,
            headline: PropTypes.shape({
              text: PropTypes.string.isRequired
            }).isRequired,
            text: PropTypes.string.isRequired
          }).isRequired,
          contactDetails: PropTypes.shape({
            textAlign: PropTypes.string,
            items: PropTypes.arrayOf(
              PropTypes.shape({
                id: PropTypes.string.isRequired,
                text: PropTypes.string.isRequired,
                iconDetails: PropTypes.shape({
                  url: PropTypes.string.isRequired,
                  altText: PropTypes.string,
                  title: PropTypes.string
                }),
                target: PropTypes.string,
                href: PropTypes.string.isRequired
              })
            ).isRequired
          }).isRequired,
          policyLinks: PropTypes.shape({
            textAlign: PropTypes.string,
            items: PropTypes.arrayOf(
              PropTypes.shape({
                id: PropTypes.string.isRequired,
                text: PropTypes.string.isRequired,
                href: PropTypes.string.isRequired,
                target: PropTypes.string
              })
            ).isRequired
          }).isRequired,
          copyright: PropTypes.shape({
            textAlign: PropTypes.string,
            text: PropTypes.string.isRequired
          }).isRequired
        }).isRequired,
        className: PropTypes.string
      })
    })
  })
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Home);
