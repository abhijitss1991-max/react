/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import { Select, MenuItem } from '@material-ui/core';


const FormSelect = props => {
	const {
		field, fieldError, errorMessage, formData, handleChange, handleBlur
	} = props;

	return (
		<FormControl
			fullWidth
			required={field.isRequired ? true : false}
			error={fieldError}
		>
			{field.fieldLabel ? (<InputLabel htmlFor={field.name}>{field.fieldLabel}</InputLabel>) : ''}
			<Select
				value={formData}
				onChange={handleChange}
				onBlur={handleBlur}
				inputProps={{
					name: field.name,
					id: field.name,
				  }} 
			>
				{field.options
					.map((
						option,
						optionIndex
					) => {
						return (
							<MenuItem
								value={
									option.value
								}
								key={
									`${field.name}-option-${optionIndex}`
								}
							>{option.title}</MenuItem>
						);
					})}
			</Select>
			{ fieldError ? (
				<FormHelperText className="d-flex justify-content-between">
					<span>
						{errorMessage}
					</span>
					<span>
						<img src="/src/resources/images/error_icon.png" alt={''} />
					</span>
				</FormHelperText>
			)
				: ''
			}
		</FormControl>
	);
};
FormSelect.propTypes = {
	handleChange: PropTypes.func,
	handleBlur:PropTypes.func,
	fieldError: PropTypes.bool,
	formData: PropTypes.any,
	showPassword: PropTypes.any,
	field: PropTypes.shape({
		fieldType: PropTypes.string,
		dataType: PropTypes.string,
		fieldLabel: PropTypes.string,
		placeHolder: PropTypes.string,
		validations: PropTypes.arrayOf(
			PropTypes.shape({
				type: PropTypes.string,
				validationRule: PropTypes.string,
				errorMessage: PropTypes.string
			})
		),
		defaultValue: PropTypes.string,
		textAlign: PropTypes.string,
		hint: PropTypes.string,
		name: PropTypes.string,
		isRequired: PropTypes.number.isRequired,
		prefix: PropTypes.string,
		suffix: PropTypes.string,
		options: PropTypes.arrayOf(
			PropTypes.shape({
				value: PropTypes
					.string.isRequired,
				title: PropTypes
					.string.isRequired
			})
		),
		minLength: PropTypes.string,
		maxLength: PropTypes.string,
		minValue: PropTypes.string,
		maxValue: PropTypes.string
	}),
	errorMessage: PropTypes.string
};
export default FormSelect;
