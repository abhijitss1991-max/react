/*
 * This component is used to render
 * progress bar with optional label after a user has logged in.
 */

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { ProgressBar as Progress } from 'react-bootstrap';
import { withRouter } from 'react-router-dom';

import './menuItem.less';

class MenuItem extends Component {

	navigate = (href) => {
		if (href !== '') {
			if (this.isClickable(href)) {
				this.props.history.push({
					pathname: href,
					state: {
						backToStart: true
					}
				});
			}
		}
	}

	isClickable = (href) => {

		/**
		 * All the navigable routes
		 */
		const allowedRoutes = [
			'/user/me-my-household',
			'/user/application-summary',
			'/user/submit-application',
			'/user/whats-next',
			'/user/voter-registration'
		];

		/**
		 * Work flow routes and may be complete or incomplete
		 */
		const workFlowRoutes = [
			'/user/me-my-household'
		];

		/**
		 * These routes are only accessible after certain steps.
		 * Only accesible after application is submitted
		 */
		const extraRoutes = [
			'/user/whats-next',
			'/user/voter-registration'
		];

		if (allowedRoutes.includes(href)) {
			// Do allow clicking on other menu item or from other routes.
			if (extraRoutes.includes(this.props.history.location.pathname) || extraRoutes.includes(href)) {
				return false;
			} else {
				if (workFlowRoutes.includes(this.props.history.location.pathname)) {
					return this.props.isFormCompleted;
				}
			}
			return true;
		} else {
			return false;
		}
	}

	render() {
		const progressBar = (typeof this.props.progressBar === 'boolean') ?
			this.props.progressBar : (this.props.progressBar === 'true');

		return (
			<div className='progress-bar-container' id={this.props.id || ''}>
				<a
					onClick={() => this.navigate(this.props.href)}
					href='javascript:void(0)'
					tabIndex={-1}
					target={this.props.target || ''}
					className={`${((this.props.history.location.pathname === this.props.href) ? 'active' : '')} ${((this.props.href === '/user/me-my-household') ? 'active' : '')} ${((this.isClickable(this.props.href) || this.props.history.location.pathname === this.props.href) ? '' : 'no-pointer')}`}>
					<div className={`progress-item ${!progressBar ?
						'no-progress-bar' : ''}`}>
						{this.props.label &&
							<p>
								{this.props.label}
							</p>}
						{progressBar &&
							<div className="custom-progress-bar">
								<Progress now={100}
									variant={`${(this.props.isFormCompleted) ?
										'success' : 'warning'}`} />
							</div>}
					</div>
				</a>
			</div>
		);
	}
}

MenuItem.propTypes = {
	history: PropTypes.shape({
		location: PropTypes.shape({
			pathname: PropTypes.string
		}),
		push: PropTypes.func
	}),
	id: PropTypes.string,
	label: PropTypes.string,
	progressBar: PropTypes.bool,
	complete: PropTypes.bool,
	href: PropTypes.string.isRequired,
	target: PropTypes.oneOf([
		'_self',
		'_blank'
	]),
	isFormCompleted: PropTypes.bool
};

MenuItem.defaultProps = {
	id: '1',
	label: 'Me and My Household',
	progressBar: true,
	complete: false,
	href: '/user/me-my-household',
	target: '_self'
};

export default withRouter(MenuItem);
