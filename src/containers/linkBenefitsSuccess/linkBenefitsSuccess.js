import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from "prop-types";
import { bindActionCreators } from "redux";
import Storage from "../../utils/storage";
import { fetchLinkBenefitsSuccessData } from "../../actions/linkBenefitsSuccess/linkBenefitsSuccessActions";
import Loader from "../../components/loader/loader";
import Header from "../../components/header/header";
import ErrorMessage from "../../components/errorMessage/errorMessage";
import Banner from "../../components/banner/banner";
import Footer from "../../components/footer/footer";
import LinkBenefitsSuccessForm from "../../components/linkBenefitsSuccess/linkBenefitsSuccess";
import { withRouter } from "react-router-dom";
import Survey from "../../components/Survey/Survey";

class LinkBenefitsSuccess extends Component {
	constructor(props) {
		super(props);
		this.onClickButton = this.onClickButton.bind(this);
		this.state = {
			showSurveyModal: false,
			navigateLink: "",
			surveySwitchOff : true
		};
	}
	componentDidMount() {
		const defaultLangObj = Storage.getItem("defaultLangCode");
		//window.appInsights.trackEvent('New Page', { 'userid': 'Track Page' });
		//window.appInsights.trackEvent('User started Create Account', { 'userid': "GuestUser" });
		if (defaultLangObj) {
			this.props.fetchLinkBenefitsSuccessData(defaultLangObj).then(() => {
				this.scrollToTop();
			});
		} else {
			this.props.fetchLinkBenefitsSuccessData().then(() => {
				this.scrollToTop();
			});
		}
	}

	onChangefetchLinkBenefitsSuccessData = languageOption => {
		this.props.fetchLinkBenefitsSuccessData(languageOption.value).then(() => {
			this.scrollToTop();
		});
	};

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: "smooth"
		});
	};

	onClickButton = (href, isPrimaryBtn = false) => {
		if (isPrimaryBtn) {
			this.state.surveySwitchOff
				? this.setState({
						navigateLink: href,
						showSurveyModal: true
				  })
				: this.props.history.push(href);
		}else{
			if(href!="") this.props.history.push(href);
		}
	};
	
	turnoffSurvey = () => {
		this.setState({ surveySwitchOff: false });
	};

	onSurveyCloseHandle = (isSubmitted,isSurveyPosted=false) => {
		this.setState(
			{
				showSurveyModal: false
			},
			() => {
				if (this.state.navigateLink !== "" && isSubmitted) {
					if(isSurveyPosted){
						this.turnoffSurvey();
						this.props.history.push(this.state.navigateLink);
					}else{
						this.props.history.push(this.state.navigateLink);
					}
				} else {
					this.turnoffSurvey();
					this.props.history.push(this.state.navigateLink);
					return false;
				}
			}
		);
	};

	renderSurveyModal = modalState => {
		return (
			<Survey
				showSurveyModal={modalState}
				screenName="linkmybenefits"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
		);
	};

	render() {
		const { linkBenefitsSuccessData, loading, error } = this.props;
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
								{linkBenefitsSuccessData &&
								linkBenefitsSuccessData.content.header ? (
									<Header
										{...linkBenefitsSuccessData.content
											.header}
										onLanguageChange={
											this
												.onChangefetchLinkBenefitsSuccessData
										}
									/>
								) : (
									""
								)}

								{linkBenefitsSuccessData &&
								linkBenefitsSuccessData.content.banner ? (
									<Banner
										config={
											linkBenefitsSuccessData.content
												.banner.config
										}
										content={
											linkBenefitsSuccessData.content
												.banner.content
										}
									/>
								) : (
									""
								)}
								{linkBenefitsSuccessData &&
								linkBenefitsSuccessData.content.linkBenefitsSuccess ? (
									<LinkBenefitsSuccessForm
										{...linkBenefitsSuccessData.content
											.linkBenefitsSuccess}
										componentState={this.state}
										onClickButton={this.onClickButton}
										invalidData={this.props.invalidData}
									/>
								) : (
									""
								)}

								{this.state.showSurveyModal
									? this.renderSurveyModal(
											this.state.showSurveyModal
									  )
									: ""}

								{linkBenefitsSuccessData &&
								linkBenefitsSuccessData.content.footer ? (
									<Footer
										{...linkBenefitsSuccessData.content
											.footer}
									/>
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
	linkBenefitsSuccessData: state.linkBenefitsSuccessReducer.linkBenefitsSuccessData.data,
	invalidData: state.linkBenefitsSuccessReducer.invalidData,
	loading: state.linkBenefitsSuccessReducer.loading,
	error: state.linkBenefitsSuccessReducer.error
});

const mapDispatchToProps = dispatch =>
	bindActionCreators(
		{
			fetchLinkBenefitsSuccessData
		},
		dispatch
	);

LinkBenefitsSuccess.propTypes = {
	invalidData: PropTypes.any,
	fetchLinkBenefitsSuccessData: PropTypes.func.isRequired,
	error: PropTypes.any,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	loading: PropTypes.bool,
	linkBenefitsSuccessData: PropTypes.shape({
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
								target: PropTypes.string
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
						text: PropTypes.string
					}),
					paragraph: PropTypes.shape({
						text: PropTypes.string.isRequired
					}),
					secondaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(["_self", "_blank", ""])
					}),
					primaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(["_self", "_blank", ""])
					}),
					hatchText: PropTypes.shape({
						text: PropTypes.string
					}),
					modal: PropTypes.shape({
						id: PropTypes.string,
						title: PropTypes.string.isRequired,
						paragraph: PropTypes.string.isRequired,
						secondaryButton: PropTypes.shape({
							href: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
							id: PropTypes.string,
							target: PropTypes.oneOf(["_self", "_blank", ""])
						}),
						primaryButton: PropTypes.shape({
							href: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
							id: PropTypes.string,
							target: PropTypes.oneOf(["_self", "_blank", ""])
						}),
						closeLink: PropTypes.shape({
							url: PropTypes.string.isRequired,
							altText: PropTypes.string,
							title: PropTypes.string
						})
					})
				}),
				className: PropTypes.string,
				onModalButtonClick: PropTypes.func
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
			}),
			linkMyBenefits: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					theme: PropTypes.oneOf([
						"theme-background-dark",
						"theme-background-light",
						"theme-background-light-grey",
						"theme-background-grey",
						"theme-background-dark-grey"
					]),
					icon: PropTypes.shape({
						url: PropTypes.string,
						alt: PropTypes.string,
						title: PropTypes.string
					}),
					height: PropTypes.oneOf(["short", "tall"]),
					align: PropTypes.oneOf(["right", "left", "center"])
				}),
				content: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired,
						iconDetails: PropTypes.shape({
							url: PropTypes.string,
							altText: PropTypes.string
						})
					}).isRequired,

					secondaryFields: PropTypes.arrayOf(
						PropTypes.shape({
							fieldType: PropTypes.string,
							dataType: PropTypes.string,
							fieldLabel: PropTypes.string,
							placeHolder: PropTypes.string,
							validations: PropTypes.arrayOf(
								PropTypes.shape({
									type: PropTypes.string.isRequired,
									validationRule: PropTypes.string,
									errorMessage: PropTypes.string.isRequired
								})
							),
							defaultValue: PropTypes.string,
							textAlign: PropTypes.string,
							hint: PropTypes.string,
							name: PropTypes.string,
							isRequired: PropTypes.number.isRequired,
							prefix: PropTypes.string,
							suffix: PropTypes.string,
							options: PropTypes.arrayOf(
								PropTypes.shape({
									value: PropTypes.string.isRequired,
									title: PropTypes.string.isRequired
								})
							),
							minLength: PropTypes.string,
							maxLength: PropTypes.string,
							minValue: PropTypes.string,
							maxValue: PropTypes.string
						})
					),
					primaryFields: PropTypes.arrayOf(
						PropTypes.shape({
							fieldType: PropTypes.string,
							dataType: PropTypes.string,
							fieldLabel: PropTypes.string,
							placeHolder: PropTypes.string,
							validations: PropTypes.arrayOf(
								PropTypes.shape({
									type: PropTypes.string.isRequired,
									validationRule: PropTypes.string,
									errorMessage: PropTypes.string.isRequired
								})
							),
							defaultValue: PropTypes.string,
							textAlign: PropTypes.string,
							hint: PropTypes.string,
							name: PropTypes.string,
							isRequired: PropTypes.number.isRequired,
							prefix: PropTypes.string,
							suffix: PropTypes.string,
							options: PropTypes.arrayOf(
								PropTypes.shape({
									value: PropTypes.string.isRequired,
									title: PropTypes.string.isRequired
								})
							),
							minLength: PropTypes.string,
							maxLength: PropTypes.string,
							minValue: PropTypes.string,
							maxValue: PropTypes.string
						})
					),
					primaryButton: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string,
							name: PropTypes.string,
							href: PropTypes.string,
							text: PropTypes.string.isRequired,
							target: PropTypes.string
						}).isRequired
					),
					secondaryButton: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string,
							name: PropTypes.string,
							href: PropTypes.string,
							text: PropTypes.string.isRequired,
							target: PropTypes.string
						}).isRequired
					),
					modal: PropTypes.arrayOf(
						PropTypes.shape({
							submitModal: PropTypes.shape({
								id: PropTypes.string,
								title: PropTypes.string.isRequired,
								paragraph: PropTypes.string.isRequired,
								primaryButton: PropTypes.shape({
									href: PropTypes.string.isRequired,
									text: PropTypes.string.isRequired,
									id: PropTypes.string,
									target: PropTypes.oneOf(["_self", "_blank", ""])
								}),
								secondaryButton: PropTypes.shape({
									href: PropTypes.string.isRequired,
									text: PropTypes.string.isRequired,
									id: PropTypes.string,
									target: PropTypes.oneOf(["_self", "_blank", ""])
								}),
								closeLink: PropTypes.shape({
									image_url: PropTypes.string,
									altText: PropTypes.string,
									title: PropTypes.string
								}),
								guidelineInfo: PropTypes.shape({
									config: PropTypes.shape({
										theme: PropTypes.string,
										id: PropTypes.string,
										align: PropTypes.string
									}),
									content: PropTypes.shape({
										id: PropTypes.string,
										title: PropTypes.string.isRequired,
										iconDetails: PropTypes.shape({
											url: PropTypes.string,
											altText: PropTypes.string
										}),
										guidelines: PropTypes.arrayOf(
											PropTypes.string
										)
									})
								})
							})
						})
					)
				})
			})
		})
	})
};

export default withRouter(
	connect(
		mapStateToProps,
		mapDispatchToProps
	)(LinkBenefitsSuccess)
);
