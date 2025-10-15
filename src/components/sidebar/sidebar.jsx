/*
 * This component is used to render
 * sidebar after a user has logged in.
 */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import './sidebar.less';

import SidebarHeader from '../sidebarHeader/sidebarHeader';
import MenuItem from '../menuItem/menuItem';

class Sidebar extends Component {
	render() {
		const {
			sidebar
		} = this.props;
		return (
			<div className='sidebar-container'>
				<SidebarHeader
					primaryText={sidebar.headline.primaryText}
					secondaryText={sidebar.headline.secondaryText}/>

				{sidebar.navigationDetails.map((item, i) => {
					return <MenuItem
						{...item} key={`progress-menu-item-${i}-${item.id}`}
						isFormCompleted={this.props.isFormCompleted}/>;
				})}
			</div>
		);
	}
}

Sidebar.propTypes = {
	isFormCompleted: PropTypes.bool,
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
};

Sidebar.defaultProps = {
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
};

export default Sidebar;
