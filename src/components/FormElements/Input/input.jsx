
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';
import InlineTooltip from '../../inlineTooltip/inlineTooltip';

const Input = props => {
	const {
		input,
		dataType,
		controlId,
		label,
		cols,
		prefix,
		suffix,
		defaultValue,
		hint,
		descriptiveText,
		error
	} = props;
	input.value = undefined;
	if(parseInt(cols) === 2){
	/* istanbul ignore next */
		return (
			<Form.Group as={Row} controlId={`col-7-${controlId}`}>
				<Form.Label column md={7} id={input.name}>
					<InlineTooltip
						text={label}
						tooltips={descriptiveText}
						trigger='hover'
						placement='bottom'/>
				</Form.Label>
				<Col md={5}>
					<Form.Control
						type={dataType}
						{...input}
						className="cst-w-100"
						value={defaultValue}
						isInvalid={!!error}
						autoComplete="off"/>
					<Form.Control.Feedback
						type="invalid"
						className="d-flex">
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
				</Col>
			</Form.Group>
		);
	}else{
		return (
			<Form.Group as={Col} md={12} controlId={`col-12-${controlId}`}>
				<Form.Label id={input.name}>
					<InlineTooltip
						text={label}
						tooltips={descriptiveText}
						trigger='hover'
						placement='bottom'/>
				</Form.Label>
				<Row>
					<Col md={12} className="d-flex">
						<span className="align-self-center font-weight-bold">
							{prefix}
						</span>
						<Form.Control
							type={dataType}
							{...input}
							className="cst-w-100"
							value={defaultValue}
							isInvalid={!!error}
							autoComplete="off"/>
						<span className="align-self-center font-weight-bold">
							{suffix}
						</span>
					</Col>
				</Row>
				<Form.Text className="text-hint">{hint}</Form.Text>
				<Form.Control.Feedback
					type="invalid"
					className="d-flex">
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
	}
};

Input.propTypes = {
	type: PropTypes.string.isRequired,
	dataType: PropTypes.string.isRequired,
	controlId: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	attributes: PropTypes.any,
	error: PropTypes.string,
	cols: PropTypes.string,
	defaultValue: PropTypes.any,
	prefix: PropTypes.string,
	suffix: PropTypes.string,
	hint: PropTypes.string,
	minLength: PropTypes.string,
	maxLength: PropTypes.string,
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

export default Input;
