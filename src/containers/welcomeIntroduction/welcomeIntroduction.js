import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';
import ErrorMessage from '../../components/errorMessage/errorMessage';
import WelcomeAndIntroduction
	from '../../components/welcomeAndIntroduction/welcomeAndIntroduction';

import {
	fetchWelcomeIntroductionData
} from '../../actions/welcomeIntroduction/welcomeIntroductionActions';

import Storage from '../../utils/storage';

class WelomeIntroduction extends Component {
	constructor(props) {
		super(props);
		this.state = {
			healthcoverageProgram: this.props.eligibilityResultData.programs[0].checked ? 'YES' : 'NO',
			snapProgram: this.props.eligibilityResultData.programs[2].checked ? 'YES' : 'NO',
			tanfProgram: this.props.eligibilityResultData.programs[1].checked ? 'YES' : 'NO',
			liheapProgram: this.props.eligibilityResultData.programs[3].checked ? 'YES' : 'NO'
		};
	}
	componentDidMount() {
		if (this.props.applicationTrackingId || this.state.healthcoverageProgram === 'YES' 
		|| this.state.snapProgram === 'YES' || this.state.tanfProgram === 'YES' || this.state.liheapProgram === 'YES') {
			if (Storage.getItem('defaultLangCode')) {
				this.props
					.fetchWelcomeIntroductionData(
						Storage.getItem('defaultLangCode')
					);
			} else {
				this.props.fetchWelcomeIntroductionData();
			}
		} else {
			this.props.history.push('/user/dashboard');
		}
		this.scrollToTop();
	}

	scrollToTop = () => {
		window.scroll({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	}

	fetchWelcomeIntroductionData = languageOption => {
		this.props.fetchWelcomeIntroductionData(languageOption.value);
	}

	handleButtonClick = () => {
		this.props.history.push('/user/me-my-household');
	}

	render() {
		const {
			welcomeIntroductionData,
			loading,
			error
		} = this.props;
		return (
			<ReactAux>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{welcomeIntroductionData &&
									welcomeIntroductionData.content.header ?
									<Header
										{...welcomeIntroductionData
											.content.header}
										onLanguageChange=
										{this.fetchWelcomeIntroductionData}
										username={Storage.getItem('firstName')} />
									: ''
								}

								{welcomeIntroductionData &&
									welcomeIntroductionData.content.banner ?
									<Banner
										{...welcomeIntroductionData
											.content.banner} /> : ''
								}

								{welcomeIntroductionData &&
									welcomeIntroductionData.content.footer ?
									<WelcomeAndIntroduction
										{...welcomeIntroductionData
											.content.welcomeIntroduction}
										onButtonClick={
											this.handleButtonClick
										} /> : ''}

								{welcomeIntroductionData &&
									welcomeIntroductionData.content.footer ?
									<Footer
										{...welcomeIntroductionData
											.content.footer} /> : ''
								}
							</React.Fragment>
						}
					</React.Fragment>
				}
			</ReactAux>
		);
	}
}

const mapStateToProps = state => ({
	welcomeIntroductionData: state.welcomeIntroductionReducer
		.welcomeIntroductionData.welcomeIntroductionData,
	loading: state.welcomeIntroductionReducer.loading,
	error: state.welcomeIntroductionReducer.error,
	eligibilityResultData: state.eligibilityResultReducer
		.eligibilityResultData.eligibilityResultData,
	applicationTrackingId: state.userDashboardReducer.applicationTrackingId
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchWelcomeIntroductionData
	},
	dispatch
);

WelomeIntroduction.propTypes = {
	fetchWelcomeIntroductionData: PropTypes.func.isRequired,
	error: PropTypes.string,
	loading: PropTypes.bool,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	welcomeIntroductionData: PropTypes.shape({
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
			welcomeIntroduction: PropTypes.shape({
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
				}),
				content: PropTypes.shape({
					headline: PropTypes.shape({
						text: PropTypes.string.isRequired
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
						})
					}),
					instructions: PropTypes.arrayOf(PropTypes.shape({
						id: PropTypes.string.isRequired,
						headline: PropTypes.shape({
							text: PropTypes.string.isRequired,
							links: PropTypes.shape({
								id: PropTypes.string.isRequired,
								text: PropTypes.string.isRequired,
								href: PropTypes.string.isRequired,
								target: PropTypes.string
							}),
							iconDetails: PropTypes.shape({
								url: PropTypes.string.isRequired,
								altText: PropTypes.string.isRequired,
								title: PropTypes.string.isRequired
							})
						}).isRequired,
						video: PropTypes.shape({
							url: PropTypes.string,
							autoPlay: PropTypes.bool,
							muted: PropTypes.bool
						}),
						programs: PropTypes.arrayOf(PropTypes.shape({
							id: PropTypes.string.isRequired,
							programId: PropTypes.string,
							text: PropTypes.string.isRequired,
							programContent: PropTypes.string.isRequired,
							tooltipLink: PropTypes.shape({
								text: PropTypes.string.isRequired,
								href: PropTypes.string.isRequired,
								target: PropTypes.string,
								title: PropTypes.string
							})
						})),
						progress: PropTypes.arrayOf(PropTypes.shape({
							id: PropTypes.string,
							title: PropTypes.string,
							description: PropTypes.string,
							complete: PropTypes.bool
						}))
					})),
					primaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(['_self', '_blank', ''])
					})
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
			})
		})
	})
};

export default connect(mapStateToProps, mapDispatchToProps)(WelomeIntroduction);
