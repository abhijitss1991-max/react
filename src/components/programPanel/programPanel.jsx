
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Button, Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';

import './programPanel.less';
import ProgramCard from '../programCard/programCard';

class ProgramPanel extends React.Component {
	constructor(props) {
		super(props);

		this.state = {
			programChecked: []
		};
	}

	static getDerivedStateFromProps(props, state) {
		const { content } = props;
		if (content && content.programs && content.programs.items &&
			state.programChecked.length === 0
		) {
			const programs = content.programs.items.map((item, i) => {
				return {
					id: (i === 0) ? 'P01' : (i === 1) ? 'P03' : (i === 2) ? 'P02' :'P04',
					isChecked: false
				};
			});
			return {
				programChecked: programs
			};
		} else {
		/* istanbul ignore next */
			return null;
		}
	}

	isChecked = (id) => {
		let checked = false;
		for (const program of this.state.programChecked) {
			if (program.id === id) {
				checked = program.isChecked;
				break;
			}
		}
		return checked;
	}
/* istanbul ignore next */
	handleCheckedChange = (checked, id) => {
		const programs = this.state.programChecked.map((item) => {
			if (item.id === id) {
				item.isChecked = checked;
			}
			return item;
		});

		this.setState({
			programChecked: programs
		});
		this.props.onCheckedChanged(checked, id);
	}

	render() {
		return (
			<div className=
				{`${(this.props.config.theme || 'theme-background-light-grey')}
			program-panel-container py-3 ${(this.props.className || '')}`}
			id={this.props.config.id || ''}>
				<Row>
					<Col md={12}>
						{this.props.content.headline &&
						this.props.content.headline.text &&
						<div className="headline">
							<p dangerouslySetInnerHTML={{
								__html: (this.props
									.content.headline.text || '') }} />
						</div>
						}
					</Col>
				</Row>
				<Row className="mb-3">
					{this.props.content.programs &&
					this.props.content.programs.items &&
					this.props.content.programs.items.length > 0 &&
						this.props.content.programs.items.map((item, i) => (<Col
							lg={3}
							key={item.id || ''}
							className="d-flex justify-content-center
								py-4 px-0 px-lg-3">
							<ProgramCard
								textAlign={this.props
									.content.programs.textAlign}
								item={item}
								programId={this.state.programChecked[i].id}
								onCheckedChanged={this.handleCheckedChange}
								isChecked={this.isChecked(this.state.programChecked[i].id)}
								hasBorder={false} />
						</Col>
						))
					}
				</Row>
				<Row className="mb-3">
					{this.props.content.applyButton &&
					this.props.content.applyButton.buttonText &&
						<Button variant="dark mx-auto" className="ripple"
							onClick={this.props.onApplyNowButtonClick}>
							{this.props.content.applyButton
								.buttonText.toUpperCase()}
						</Button>
					}
				</Row>
			</div>
		);
	}
}

ProgramPanel.propTypes = {
	onCheckedChanged: PropTypes.func.isRequired,
	onApplyNowButtonClick: PropTypes.func.isRequired,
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
		headline: PropTypes.shape({
			text: PropTypes.string.isRequired,
			textAlign: PropTypes.oneOf(['right', 'left', 'center'])
		}).isRequired,
		applyButton: PropTypes.shape({
			buttonText: PropTypes.string.isRequired,
			textAlign: PropTypes.oneOf(['right', 'left', 'center'])
		}).isRequired,
		programs: PropTypes.shape({
			textAlign: PropTypes.oneOf(['right', 'left', 'center']),
			items: PropTypes.arrayOf(
				PropTypes.shape({
					id: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					isChecked: PropTypes.bool,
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
				})
			).isRequired
		}).isRequired
	}),
	className: PropTypes.string
};

ProgramPanel.defaultProps = {
	viewport: 'dedicated',
	config: {
		id: '1',
		textAlign: 'center',
		theme: 'theme-background-light-grey',
		height: 'tall'
	},
	content: {
		headline: {
			textAlign: 'center',
			text: 'Apply for one or more programs'
		},
		applyButton: {
			textAlign: 'center',
			buttonText: 'Apply Now'
		},
		programs: {
			textAlign: 'center',
			items: [{
				id: '1',
				text: 'Health Coverage',
				isChecked: false,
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
			{
				id: '2',
				text: 'Help Paying for Food',
				isChecked: true,
				programContent: 'Supplemental Nutrition Assistance Program',
				tooltipContent: 'Lorem Ipsum is simply dummy text.',
				iconDetails: {
					url: '',
					altText: 'Help Paying for Food',
					title: 'Help Paying for Food'
				},
				tooltipLink: {
					text: 'WHAT IS THIS?',
					href: '',
					target: '',
					title: ''
				}
			},
			{
				id: '3',
				text: 'Emergency Cash Assistance',
				isChecked: false,
				programContent: 'Temporary Assistance for Needy Families',
				tooltipContent: 'Lorem Ipsum is simply dummy text.',
				iconDetails: {
					url: '',
					altText: 'Emergency Cash Assistance',
					title: 'Emergency Cash Assistance'
				},
				tooltipLink: {
					text: 'WHAT IS THIS?',
					href: '',
					target: '',
					title: ''
				}
			}]
		}
	},
	className: 'programPanel'
};

export default ProgramPanel;
