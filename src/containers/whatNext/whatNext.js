/* Copyright (C) Conduent Inc. - All Rights Reserved
* Unauthorized copying of this file, via any medium is strictly prohibited
* Proprietary and confidential
* Written by Inadev Corporation, September 2019.
*/
import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import Loader from '../../components/loader/loader';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import DashboardMainPanel from '../../components/dashboardMainPanel/dashboardMainPanel';
import { fetchWhatNextData } from '../../actions/whatNext/whatNextActions';
import Storage from '../../utils/storage';
import WhatNextComponent from '../../components/whatNextComponent/whatNextComponent';

class WhatNext extends Component {
	constructor(props) {
		super(props);
		this.state = {
			showVideo: false,
			showSurveyModal: false,
			isTakeSuvey: ''
		};
	}

	componentDidMount() {
		const defaultLangObj = Storage.getItem('defaultLangCode');

		if (this.props.location.state && this.props.location.state.submitApplicationFlag) {
			if (defaultLangObj) {
				this.props.fetchWhatNextData(defaultLangObj).then(() => {
					createSetTimeoutPolyFill(() => {
						this.scrollToTop();
					}, 1000);
				});
			} else {
				this.props.fetchWhatNextData().then(() => {
					createSetTimeoutPolyFill(() => {
						this.scrollToTop();
					}, 1000);
				});
			}
		} else {
			this.props.history.push('/user/dashboard');
		}
	}

	fetchResultPageData = (languageOption) => {
		this.props.fetchWhatNextData(languageOption.value).then(() => {
			createSetTimeoutPolyFill(() => {
				this.scrollToTop();
			}, 1000);
		});
	};

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	};

	onShowVideo = (e) => {
		e.preventDefault();
		this.setState({
			showVideo: true
		});
	}

	onHideVideo = () => {
		this.setState({
			showVideo: false
		});
	}

	handleClose = () => {
		this.setState({ showSurveyModal: false });
	}

	onSurveyModalButtonClick = () => {
		const { whatNextData } = this.props;
		this.setState({ showSurveyModal: false },
			() => {

				if (this.state.isTakeSuvey.toLocaleLowerCase() === 'yes') {
					const windowReference = window.open("about:blank","_blank");
					windowReference.opener = null;
					// window.open(
					// 	whatNextData.content.whatNext.content.surveyModalFields[1].href,
					// 	'_blank'
					// );
					windowReference.location = whatNextData.content.whatNext.content.surveyModalFields[1].href;
				}

				this.props.history.push('/user/dashboard');
			}
		);
	}

	handleChange = (e) => {
		this.setState({
			[e.target.name]: e.target.value
		});
	};

	onClickNextButton = (e) => {
		this.props.history.push(
			{
				pathname: '/user/voter-registration',
				state: {
					whatsNextFlag: true
				}
			}
		);
	};

	onClickBackToHomeButton = (e) => {
		this.setState({
			showSurveyModal: true
		});
	}

	render() {
		const { whatNextData, loading, error } = this.props;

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
										{whatNextData && whatNextData.content && whatNextData.content.header ? (
											<Header
												{...whatNextData.content.header}
												onLanguageChange={this.fetchResultPageData}
											/>
										) : (
												''
											)}

										{whatNextData && whatNextData.content && whatNextData.content.banner ? (
											<Banner {...whatNextData.content.banner} />
										) : (
												''
											)}

										{whatNextData &&
											whatNextData.content.dashboardMainPanel ?
											<DashboardMainPanel
												{...whatNextData.content.dashboardMainPanel}
												onShowVideo={this.onShowVideo}
												onHideVideo={this.onHideVideo}
												showVideo={this.state.showVideo}
												isFormCompleted={true}
											>
												<React.Fragment>
													{whatNextData && whatNextData.content && whatNextData.content.whatNext ? (
														<WhatNextComponent
															{...whatNextData.content.whatNext}
															onClickNextButton={this.onClickNextButton}
															onClickBackToHomeButton={this.onClickBackToHomeButton}
															currentPageIndex={1}
															meMyHouseholdFormData={{ lastSaved: '' }}
															showSurveyModal={this.state.showSurveyModal}
															onHandleClose={this.handleClose}
															onSurveyModalButtonClick={this.onSurveyModalButtonClick}
															isTakeSuvey={this.state.isTakeSuvey}
															handleChange={this.handleChange}
														/>
													) : (
															''
														)}
												</React.Fragment>
											</DashboardMainPanel> : ''
										}

										{whatNextData && whatNextData.content && whatNextData.content.footer ? (
											<Footer {...whatNextData.content.footer} />
										) : (
												''
											)}
									</React.Fragment>
								)}
						</React.Fragment>
					)}
			</React.Fragment>
		);
	}
}
const mapStateToProps = (state) => ({
	whatNextData: state.whatNextReducer.whatNextData.data,
	loading: state.whatNextReducer.loading,
	error: state.whatNextReducer.error
});

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			fetchWhatNextData
		},
		dispatch
	);

WhatNext.propTypes = {
	fetchWhatNextData: PropTypes.func.isRequired,
	error: PropTypes.string,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	whatNextData: PropTypes.shape({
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
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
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
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]),
					height: PropTypes.oneOf(['short', 'tall']),
					align: PropTypes.oneOf(['right', 'left']).isRequired
				}),
				content: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired
					}).isRequired,
					paragraph: PropTypes.shape({
						text: PropTypes.string.isRequired
					})
				}),
				className: PropTypes.string,
				onModalButtonClick: PropTypes.func
			}),
			dashboardMainPanel: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]),
					height: PropTypes.oneOf(['short', 'tall']),
					align: PropTypes.oneOf(['right', 'left', 'center'])
				}),
				content: PropTypes.shape({
					sidebar: PropTypes.shape({
						headline: PropTypes.shape({
							primaryText: PropTypes.string,
							secondaryText: PropTypes.string
						}).isRequired
					}).isRequired,
					// Main panel may be moved to outer level if needed.
					// Modify this structure as per your component.
					mainPanel: PropTypes.shape({
						headline: PropTypes.shape({
							text: PropTypes.string
						}).isRequired
					}).isRequired
				})
			}),
			footer: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					align: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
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
			whatNext: PropTypes.shape({
				config: PropTypes.shape({
					id: PropTypes.string,
					align: PropTypes.string,
					theme: PropTypes.oneOf([
						'theme-background-dark',
						'theme-background-light',
						'theme-background-light-grey',
						'theme-background-grey',
						'theme-background-dark-grey'
					]),
					height: PropTypes.oneOf(['short', 'tall'])
				}),
				content: PropTypes.shape({
					id: PropTypes.string,
					headline: PropTypes.shape({
						text: PropTypes.string,
						iconDetails: PropTypes.shape({
							url: PropTypes.string,
							altText: PropTypes.string
						})
					}).isRequired,
					pages: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string,
							sections: PropTypes.arrayOf(
								PropTypes.shape({
									id: PropTypes.string,
									name: PropTypes.string,
									headline: PropTypes.shape({
										text: PropTypes.string,
										iconDetails: PropTypes.shape({
											url: PropTypes.string,
											altText: PropTypes.string
										})
									}),
									subSections: PropTypes.arrayOf(
										PropTypes.shape({
											id: PropTypes.string,
											name: PropTypes.string,
											headline: PropTypes.shape({
												text: PropTypes.string,
												link: PropTypes.shape({
													id: PropTypes.string,
													name: PropTypes.string,
													href: PropTypes.string,
													text: PropTypes.string.isRequired,
													target: PropTypes.string,
													iconDetails: PropTypes.shape({
														url: PropTypes.string,
														altText: PropTypes.string
													})
												})
											}),
											sectionType: PropTypes.string,
											fields: PropTypes.arrayOf(
												PropTypes.shape({
													fieldType: PropTypes.string,
													fieldName: PropTypes.string,
													fieldLabel: PropTypes.string,
													fieldValue: PropTypes.string,
													iconDetails: PropTypes.shape({
														url: PropTypes.string,
														altText: PropTypes.string
													})
												})
											)
										})
									)
								})
							)
						})
					)
				})
			})
		})
	})
};

export default connect(mapStateToProps, mapDispatchToProps)(WhatNext);
