
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import InlineTooltip from '../../inlineTooltip/inlineTooltip';

const Select = props => {
	const {
		input,
		type,
		controlId,
		label,
		options,
		defaultValue,
		descriptiveText,
		error
	} = props;
	input.value = undefined;
	return (
		<Form.Group as={Col} md={12} controlId={controlId} >
			<Form.Label id={input.name}>
				<InlineTooltip
					text={label}
					tooltips={descriptiveText}
					trigger='hover'
					placement='bottom'/>
			</Form.Label>

			<Row>
				<Col md={12}>
					<Form.Control
						as={type}
						{...input}
						defaultValue={defaultValue}
						isInvalid={!!error}
						className="cst-w-100 custom-select">
						{
							options.map((option) => {
								return (<option
									key={option.value}
									value={option.value}>
									{option.title}
								</option>);
							})
						}
					</Form.Control>
				</Col>
			</Row>
			<Form.Control.Feedback type="invalid" className="d-flex">
				{error ? (
					<React.Fragment>
						<span>
							{error}
						</span>
						<figure>
							<img
								src="/src/resources/images/error_icon.png"
								alt={''}
							/>
						</figure>
					</React.Fragment>
				) : ''}
			</Form.Control.Feedback>
		</Form.Group>
	);
};

Select.propTypes = {
	type: PropTypes.string.isRequired,
	controlId: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	input: PropTypes.any,
	cols: PropTypes.string,
	error: PropTypes.string,
	defaultValue: PropTypes.any,
	options: PropTypes.arrayOf(
		PropTypes.shape({
			value: PropTypes.string.isRequired,
			title: PropTypes.string.isRequired
		})
	),
	descriptiveText: PropTypes.arrayOf(
		PropTypes.shape({
			word: PropTypes.string.isRequired,
			description: PropTypes.string.isRequired
		})
	)
};

export default Select;
