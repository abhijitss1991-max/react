
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Form, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import InlineTooltip from '../../inlineTooltip/inlineTooltip';

const Checkbox = props => {
	const {
		input,
		type,
		controlId,
		label,
		defaultValue,
		descriptiveText,
		error,
		checkboxLabel,
		checkboxValue
	} = props;
	input.checked = undefined;

	return (
		<Form.Group as={Col} md={12} controlId={controlId} >
			<Form.Label for={label} id={input.name}>
				<InlineTooltip
					text={label}
					tooltips={descriptiveText}
					trigger='hover'
					placement='bottom'/>
			</Form.Label>
			<Form.Check
				{...input}
				type={type}
				label={checkboxLabel}
				value={checkboxValue}
				custom
				inline
				defaultChecked={defaultValue ? true : false}
				isInvalid={!!error}
			/>
			<Form.Control.Feedback type="invalid" className="d-flex">
				{error}
			</Form.Control.Feedback>
		</Form.Group>
	);
};

Checkbox.propTypes = {
	type: PropTypes.string.isRequired,
	controlId: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	input: PropTypes.any,
	error: PropTypes.string,
	cols: PropTypes.string,
	checkboxLabel: PropTypes.string,
	checkboxValue: PropTypes.any,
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

export default Checkbox;
