
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * Registration form component
 */

import React from 'react';
import PropTypes from 'prop-types';
import { Field, reduxForm } from 'redux-form';
import { Button, Form } from 'react-bootstrap';
import GenerateInputs from '../components/generateInputs';
import fields from '../constants/data';
import validate from '../constants/validations';

let RegistrationForm = props => {
	const {
		handleSubmit,
		pristine,
		submitting,
		invalid
	} = props;
	return (
		<div className='container'>
			<h3 className="heading">Redux Form with Validation</h3>
			<form onSubmit={handleSubmit}>
				{
					Object.entries(fields.fields).map(([key, value]) => {
						return (
							<Form.Group controlId={value.name} key={key}>
								<Form.Label
									column
									md="2"
									htmlFor={value.name}>
									{value.label}
								</Form.Label>
								<Field
									name={value.name}
									component={GenerateInputs}
									label={value.label}
									required={value.required} />
							</Form.Group>
						);
					})
				}
				<Form.Group controlId="submit">
					<Button
						type="submit"
						disabled={pristine || submitting || invalid}
						className="btn btn-primary">
						Submit
					</Button>
				</Form.Group>
			</form>
		</div>
	);
};

RegistrationForm.propTypes = {
	handleSubmit: PropTypes.func.isRequired,
	pristine: PropTypes.bool,
	submitting: PropTypes.bool,
	invalid: PropTypes.bool
};

RegistrationForm = reduxForm({
	form: 'RegistrationForm',
	validate
})(RegistrationForm);

export default RegistrationForm;
