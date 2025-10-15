
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import InlineTooltip from '../../inlineTooltip/inlineTooltip';

import './radio.less';

const Radio = props => {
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
	input.checked = undefined;

	return (
		<Form.Group as={Col} md={12} controlId={controlId} >
			<Form.Label id={input.name}>
				<InlineTooltip
					text={label}
					tooltips={descriptiveText}
					trigger='hover'
					placement='bottom' />
			</Form.Label>
			<Row>
				<Col sm={10} className="mb-3">
					{options.map((option, index) => {
						return (
							<div className="mat-radio" key={option.value}>
								<Form.Check
									custom
									id={`${input.name}-${type}-${index}`}
									{...input}
									type={type}
									label={option.title}
									value={option.value}
									inline
									defaultChecked=
										{option.value === defaultValue.toString() ?
											true : false}
									isInvalid={!!error}
								/>
							</div>
						);
					})}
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

Radio.propTypes = {
	type: PropTypes.string.isRequired,
	controlId: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	input: PropTypes.any,
	error: PropTypes.string,
	cols: PropTypes.string,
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

export default Radio;
