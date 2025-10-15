/*
 * This component is used to render
 * the user dashboard main panel after login where other primary
 * components are rendered.
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Container } from 'react-bootstrap';

import './dashboardMainPanel.less';

import Sidebar from '../sidebar/sidebar';
import CustomModal from '../modal/customModal';

const DashboardMainPanel = (props) => {
	const [sidebarVisible, setSidebarVisibility] = useState(false);
	const [containerHeight, setContainerHeight] = useState('0px');

	const getContainerHeight = () => {
		if (document.querySelector('.dashboard-main-content-container')) {
			const height = document.querySelector('.dashboard-main-content-container').offsetHeight;
			setContainerHeight(`${height}px`);
		}
	};

	useEffect(() => {
		getContainerHeight();
		window.addEventListener('resize', () => {
			getContainerHeight();
		});
	});

	const renderHeaderLinks = () => {
		return props.content.headerLinks.map((item, i) => {
			return (
				<React.Fragment key={`dashboard-header-link-${item.id}-${i}`}>
					{item.show ? (
						<div
							className="dashboard-header-link">
							{item.href !== '/src/resources/videos/instruction_video.mp4' &&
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
										onClick={(e) => {
											e.preventDefault();
											try { window.appInsights.trackEvent('Dashboard', { 'eventName': 'Video Started' }); }
											catch { 
												// console.log('trackevent not working'); 
											}
											props.onShowVideo(e);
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
										onHide={(e) => props.onHideVideo(e)}
										onModalButtonClick={() => {}}
										show={props.showVideo}
										primaryButton={null}
										secondaryButton={null}
										closeLink={{
											image_url: '/src/resources/images/modal_close.png',
											altText: 'close',
											title: ''
										}}/>
								</React.Fragment>
							}
						</div>
					) : ''}
				</React.Fragment>
			);
		});
	};

	const {
		config,
		content,
		className
	} = props;

	return (
		<div className={`dashboard-main-content-container
		${className || 'dashboardMainPanel'}
		${config.theme || 'theme-background-light-grey'}`}
		id={config.id || 'dashboardMainPanel'}>
			<div className="sidebar d-none d-lg-block">
				<Sidebar sidebar={content.sidebar} isFormCompleted={props.isFormCompleted}/>
			</div>
			{!sidebarVisible &&
				<div className="sidebar-toggle d-block d-lg-none" onClick={() => setSidebarVisibility(true)}>
					<div className="sidebar-toggle-arrow"></div>
				</div>
			}

			<div className={`sidebar-mobile d-block d-lg-none ${(sidebarVisible) ? 'slide-in' : ''}`} style={{height: containerHeight}}>
				<Sidebar sidebar={content.sidebar} isFormCompleted={props.isFormCompleted}/>
			</div>
			{sidebarVisible &&
				<div className="sidebar-overlay d-block d-lg-none" style={{height: containerHeight}} onClick={() => setSidebarVisibility(false)}></div>
			}
			<div className="main-panel">
				<React.Fragment>
					{content.headerLinks &&
					content.headerLinks.length > 0 &&
						<Container className="px-0">
							<div className="d-flex flex-column flex-sm-row
							justify-content-end dashboard-header-link mb-3">
								{renderHeaderLinks()}
							</div>
						</Container>
					}
					{props.children}
				</React.Fragment>
			</div>
		</div>
	);
};

DashboardMainPanel.propTypes = {
	showVideo: PropTypes.bool.isRequired,
	isFormCompleted: PropTypes.bool,
	onShowVideo: PropTypes.func,
	onHideVideo: PropTypes.func,
	children: PropTypes.element,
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
		headerLinks: PropTypes.arrayOf(PropTypes.shape({
			id: PropTypes.string.isRequired,
			text: PropTypes.string.isRequired,
			href: PropTypes.string,
			target: PropTypes.string,
			iconDetails: PropTypes.shape({
				url: PropTypes.string.isRequired,
				altText: PropTypes.string
			})
		})),
		sidebar: PropTypes.shape({
			headline: PropTypes.shape({
				primaryText: PropTypes.string,
				secondaryText: PropTypes.string
			}).isRequired,
			navigationDetails: PropTypes.arrayOf(PropTypes.shape({
				id: PropTypes.string,
				label: PropTypes.string,
				progressBar: PropTypes.bool,
				complete: PropTypes.bool,
				disabled: PropTypes.bool,
				href: PropTypes.string.isRequired,
				target: PropTypes.oneOf([
					'_self',
					'_blank'
				])
			}))
		}).isRequired
	}),
	className: PropTypes.string
};

DashboardMainPanel.defaultProps = {
	config: {
		id: 'dashboardMainPanel',
		align: 'center',
		theme: 'theme-background-light-grey'
	},
	content: {
		headerLinks: [
			{
				id: '1',
				text: 'PH - Application Walkthrough',
				href: 'https://google.com',
				target: '_blank',
				iconDetails: {
					url: '/src/resources/images/application_workthrough.png',
					altText: 'PH-Application Walkthrough'
				},
				show: true
			},
			{
				id: '2',
				text: 'Help - Dashboard',
				href: 'https://facebook.com',
				target: '_blank',
				iconDetails: {
					url: '/src/resources/images/help_dashboard.png',
					altText: 'Help - Dashboard'
				},
				show: true
			}
		],
		sidebar: {
			headline: {
				primaryText: 'Application',
				secondaryText: 'Progress'
			},
			navigationDetails: [
				{
					id: '1',
					label: 'Me and My Household',
					progressBar: true,
					complete: true,
					href: '/user/me-my-household',
					target: '_self'
				},
				{
					id: '2',
					label: 'Income Information',
					progressBar: true,
					complete: false,
					href: '/user/income-information',
					target: '_self'
				},
				{
					id: '3',
					label: 'Expenses',
					progressBar: true,
					complete: false,
					href: '/user/expenses',
					target: '_self'
				},
				{
					id: '4',
					label: 'Document Upload',
					progressBar: false,
					complete: false,
					href: '/user/document-upload',
					target: '_self'
				},
				{
					id: '5',
					label: 'Summary of the Application',
					progressBar: false,
					complete: false,
					href: '/user/application-summary',
					target: '_self'
				},
				{
					id: '6',
					label: 'Submit Application',
					progressBar: false,
					complete: false,
					href: '/user/submit-application',
					target: '_self'
				},
				{
					id: '7',
					label: 'What\'s next',
					progressBar: false,
					complete: false,
					href: '/user/whats-next',
					target: '_self'
				},
				{
					id: '8',
					label: 'Voter Registration',
					progressBar: false,
					complete: false,
					href: '/user/voter-registration',
					target: '_self'
				}
			]
		}
	},
	className: 'dashboardMainPanel'
};

export default DashboardMainPanel;
