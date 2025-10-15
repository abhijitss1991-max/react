/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';

import './disclaimerHolder.less';
import { Card, Col } from 'react-bootstrap';


const DisclaimerHolder = (props) => {
	const { fieldIndex, fieldLabel, disclaimerFields } = props;
	const htmlToReactParser = new htmlToReact.Parser();

	return (
		<li className="row no-gutters">
			<Card
				className="details-card col-md-12"
			>
				<Card.Header>
					<Card.Title className="mb-0">
						{fieldLabel}
					</Card.Title>
				</Card.Header>
				<Card.Body>
					{disclaimerFields.map((subField, subFieldIndex) => {
						return (
							<ul key={`${fieldIndex}-${subFieldIndex}`} className="section-list col-12">
								{subField.fields.map((nextField, nextFieldIndex) => {
									return (
										<li className="row no-gutters" key={`${fieldIndex}-${subFieldIndex}-${nextFieldIndex}`}>
											{nextField.fieldValue ? (
												<React.Fragment>
													<Col className="fieldLabel pr-3" md={6}>{htmlToReactParser.parse(nextField.fieldLabel)}</Col>
													<Col className="fieldValue" md={6}>{htmlToReactParser.parse(nextField.fieldValue)}</Col>
												</React.Fragment>
											) : (
												<Col className={`fieldValue text-${nextField.textAlign ? nextField.textAlign : 'left'}`} md={12}>{htmlToReactParser.parse(nextField.fieldLabel)}</Col>
											)}
										</li>
									);
								})}
							</ul>
						);
					})}
				</Card.Body>
			</Card>
		</li>
	);
};

DisclaimerHolder.propTypes = {
	fieldIndex: PropTypes.number,
	fieldType: PropTypes.string,
	fieldName: PropTypes.string,
	fieldLabel: PropTypes.string,
	fieldValue: PropTypes.string,
	disclaimerFields: PropTypes.arrayOf(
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
};
export default DisclaimerHolder;
