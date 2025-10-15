
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React, { Component } from 'react';
import { Card } from 'react-bootstrap';
import PropTypes from 'prop-types';

import './programCard.less';

class ProgramCard extends Component {
/* istanbul ignore next */
	handleChange = (e, id) => {
		this.props.onCheckedChanged(e.target.checked, id);
	}

	render () {
		const {item, isChecked, hasBorder, programId} = this.props;
		return (
			<Card
				style={{ width: '25rem' }}
				className={`shadow card-container
			${(hasBorder && isChecked) ? 'card-border' : ''}`}>
				<div className="mat-checkbox">
					<div
						className="custom-control custom-checkbox position-absolute"
						style={{ top: '5px', left: '10px' }}>
						<input type="checkbox" className="custom-control-input"
							id={`customCheck${item.id || ''}`}
							checked={isChecked || false}
							onChange={/* istanbul ignore next */(e) => this.handleChange(e,
								(item.programId || programId)
							)}/>
						<label className="custom-control-label"
							htmlFor={`customCheck${item.id || ''}`}>
							<span className="d-none">Program</span>
						</label>
					</div>
				</div>
				<Card.Body className="text-center card-content">
					<Card.Title
						className="d-flex justify-content-center
					card-content-title">
						{item.iconDetails && item.iconDetails.url &&
							<img src={item.iconDetails.url || ''}
								alt={item.iconDetails.altText || ''}
								title={item.iconDetails.title || ''}
								className="ml-md-4 mr-2" height="50"/>
						}
						<p className="card-content-title-text text-uppercase">
							{item.text || ''}
						</p>
					</Card.Title>
					<Card.Text className="card-content-body">
						{item.programContent || ''}
					</Card.Text>
				</Card.Body>
				{item.tooltipLink && item.tooltipLink.text &&
						<a href={item.tooltipLink.href || ''}
							target={item.tooltipLink.target || ''}
							title={item.tooltipLink.title || ''}
							className="text-center card-link mb-3">
							{item.tooltipLink.text || ''}
						</a>
				}
			</Card>
		);
	}
}

ProgramCard.propTypes = {
	textAlign: PropTypes.oneOf(['right', 'left', 'center']),
	item: PropTypes.shape({
		id: PropTypes.string.isRequired,
		programId: PropTypes.string,
		text: PropTypes.string.isRequired,
		programContent: PropTypes.string.isRequired,
		tooltipContent: PropTypes.string,
		iconDetails: PropTypes.shape({
			url: PropTypes.string.isRequired,
			altText: PropTypes.string,
			title: PropTypes.string
		}),
		tooltipLink: PropTypes.shape({
			text: PropTypes.string.isRequired,
			href: PropTypes.string.isRequired,
			target: PropTypes.string,
			title: PropTypes.string
		})
	}).isRequired   ,
	isChecked: PropTypes.bool,
	hasBorder: PropTypes.bool,
	onCheckedChanged: PropTypes.func
};

ProgramCard.defaultProps = {
	textAlign: 'center',
	items: {
		id: '1',
		text: 'Health Coverage',
		programContent: 'Federal and state programs',
		tooltipContent: 'Lorem Ipsum is simply dummy text.',
		iconDetails: {
			url: '',
			altText: 'Health Coverage',
			title: 'Health Coverage'
		},
		tooltipLink: {
			text: 'WHAT IS THIS?',
			href: '',
			target: '',
			title: ''
		}
	},
	isChecked: false,
	hasBorder: false,
	onCheckedChanged: () => {

	}
};

export default ProgramCard;
