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
import Storage from '../../utils/storage';

import {
	fetchViewAnnouncementsData
} from '../../actions/viewAnnouncement/viewAnnouncementActions';

import ViewAnnouncement
	from '../../components/viewAnnouncements/viewAnnouncements';

class ViewAnnouncements extends Component {
	constructor(props) {
		super(props);
	}

	componentDidMount() {
		if (Storage.getItem('defaultLangCode')) {
			this.props
				.fetchViewAnnouncementsData(
					Storage.getItem('defaultLangCode')
				);
		} else {
			this.props.fetchViewAnnouncementsData();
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

	fetchViewAnnouncementsData = languageOption => {
		this.props.fetchViewAnnouncementsData(languageOption.value);
	}

	handleButtonClick = () => {
		this.props.history.push('/user/dashboard');
	}

	render() {
		const {
			ViewAnnouncementsData,
			loading,
			error
		} = this.props;
		return (
			<ReactAux>
				{loading ? <Loader /> :
					<React.Fragment>
						{error ? <ErrorMessage text={error} /> :
							<React.Fragment>
								{ViewAnnouncementsData &&
									ViewAnnouncementsData.content.header ?
									<Header
										{...ViewAnnouncementsData
											.content.header}
										onLanguageChange=
										{this.fetchViewAnnouncementsData}
										username={Storage.getItem('firstName')} />
									: ''
								}

								{ViewAnnouncementsData &&
									ViewAnnouncementsData.content.banner ?
									<Banner
										{...ViewAnnouncementsData
											.content.banner} /> : ''
								}

								{ViewAnnouncementsData &&
									ViewAnnouncementsData.content.footer ?
									<ViewAnnouncement
										{...ViewAnnouncementsData
											.content.ViewAnnouncement}
										onButtonClick={
											this.handleButtonClick
										} /> : ''}

								{ViewAnnouncementsData &&
									ViewAnnouncementsData.content.footer ?
									<Footer
										{...ViewAnnouncementsData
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
	ViewAnnouncementsData: state.viewAnnouncementReducer
		.ViewAnnouncementsData.ViewAnnouncementsData,
	loading: state.viewAnnouncementReducer.loading,
	error: state.viewAnnouncementReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchViewAnnouncementsData
	},
	dispatch
);

ViewAnnouncements.propTypes = {
	fetchViewAnnouncementsData: PropTypes.func.isRequired,
	error: PropTypes.string,
	loading: PropTypes.bool,
	ViewAnnouncementsData: PropTypes.shape({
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
			viewAnnouncement: PropTypes.shape({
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
					announcements: PropTypes.arrayOf(PropTypes.shape({
						id: PropTypes.string.isRequired,
						headline: PropTypes.shape({
							title: PropTypes.string.isRequired,
							text: PropTypes.string.isRequired,
						}).isRequired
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

export default connect(mapStateToProps, mapDispatchToProps)(ViewAnnouncements);
