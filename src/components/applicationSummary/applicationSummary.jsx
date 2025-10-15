/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Col, Container, Row, Button } from 'react-bootstrap';

import './applicationSummary.less';
import InfoTable from '../infoTable/infoTable';

const ApplicationSummary = (props) => {
	const { content, meMyHouseholdFormData, currentPageIndex, componentState } = props;
	const { pages, controls, country } = content;
	const getHatchText = (control) => {
		return control.content.hatchText && meMyHouseholdFormData.lastSaved ? (
			<div className='meMyHousehold-controls-hatchText'>
				{control.content.hatchText}{meMyHouseholdFormData.lastSaved}
			</div>) : null;
	};

	const getButtonDetails = (control) => {
		if (control.className === 'backButton') {
			return (
				<div
					className={`btn-${control.className} my-3`}>
					<Button
						onClick={/* istanbul ignore next */(e) => props.onClickBackButton(e)}
						variant={control.config.theme}
						className={+currentPageIndex < 1 ? `btn-disabled ${control.className}` : control.className}
						disabled={+currentPageIndex < 1 ? true : false}
					>
						{control.content.text.toUpperCase()}
					</Button>
					{getHatchText(control)}
				</div>
			);
		} else if (control.className === 'nextButton') {
			return (
				<div
					className={`btn-${control.className} my-3 pl-md-4`}>
					<Button
						onClick={/* istanbul ignore next */(e) => props.onClickNextButton(e)}
						variant={control.config.theme}
						className={control.className}
						disabled={false}
					>
						{control.content.text.toUpperCase()}
					</Button>
					{getHatchText(control)}
				</div>
			);
		}
	/* istanbul ignore next */
		return null;
	};

	return (
		<div className="app-summary-container">
			<Container fluid="true">
				{pages[0].sections.map((section, index) => {
					return (
						<React.Fragment key={`${section.id}-${index}`}>
							{section.headline.text ? (
								<Row className="section-header">
									<Col md={12}>
										<div className={'page-head'}>
											{section.headline.text}
										</div>
									</Col>
								</Row>
							) : null}
							{section.subSections.map((subSection, indx) => {
								return (
									<InfoTable key={`${subSection.id}-${indx}`} elem={subSection} componentState={componentState} onClickRedirection={props.onClickRedirection} country={country} householdSaveData={props.householdSaveData} />
								);
							})}
						</React.Fragment>
					);
				})}
				{controls.length ?
					<div className='meMyHousehold-controls my-3 d-md-flex justify-content-md-end'>
						{controls.map((control, key) => {
							return (
								<React.Fragment key={key}>{getButtonDetails(control)}</React.Fragment>
							);
						})}
					</div> : ''
				}
			</Container>
		</div>
	);
};

ApplicationSummary.propTypes = {
	onClicksaveAsDraftButton: PropTypes.func.isRequired,
	onClickBackButton: PropTypes.func.isRequired,
	onClickNextButton: PropTypes.func.isRequired,
	onClickRedirection: PropTypes.func.isRequired,
	currentPageIndex: PropTypes.number,
	componentState: PropTypes.object,
	meMyHouseholdFormData: PropTypes.shape({
		lastSaved: PropTypes.string
	}),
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
								fields: PropTypes.arrayOf(
									PropTypes.shape({
										fieldType: PropTypes.string,
										fieldName: PropTypes.string,
										fieldLabel: PropTypes.string,
										fieldValue: PropTypes.string,
										subFields: PropTypes.arrayOf(
											PropTypes.shape({
												id: PropTypes.string,
												name: PropTypes.string,
												fields: PropTypes.arrayOf(
													PropTypes.shape({
														fieldType: PropTypes.string,
														fieldName: PropTypes.string,
														fieldLabel: PropTypes.string,
														fieldValue: PropTypes.string,
														textAlign: PropTypes.string
													})
												)
											})
										),
										table: PropTypes.shape({
											headers: PropTypes.arrayOf(
												PropTypes.shape({
													fieldType: PropTypes.string,
													fieldName: PropTypes.string,
													fieldLabel: PropTypes.string,
													fieldValue: PropTypes.string
												})
											),
											tbody: PropTypes.arrayOf(
												PropTypes.shape({
													id: PropTypes.string,
													fields: PropTypes.arrayOf(
														PropTypes.shape({
															fieldType: PropTypes.string,
															fieldName: PropTypes.string,
															fieldLabel: PropTypes.string,
															fieldValue: PropTypes.string
														})
													)
												})
											)
										})
									})
								)
							})
						)
					})
				)
			})
		),
		controls: PropTypes.arrayOf(
			PropTypes.shape({
				config: PropTypes.shape({
					theme: PropTypes.string
				}),
				content: PropTypes.shape({
					text: PropTypes.string,
					hatchText: PropTypes.string
				}),
				className: PropTypes.string
			})
		),
		country: PropTypes.arrayOf(
			PropTypes.shape({
				title: PropTypes.string,
				value: PropTypes.string
			})
		)
	})
};
export default ApplicationSummary;
