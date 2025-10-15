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
import Input from '@material-ui/core/Input';
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';
import InputAdornment from '@material-ui/core/InputAdornment';

//Changes for tooltip styling
const useStylesBootstrap = makeStyles((theme) => ({
	arrow: {
	  color: theme.palette.common.white,
	  "&::before": {
		border: "1px solid rgba(0,0,0,.2)",
		backgroundColor: "#fff",
		boxSizing: "border-box"
	  }
	},
	tooltip: {
	  backgroundColor: theme.palette.common.white,
	  color: 'rgba(0, 0, 0, 0.87)',
	  fontSize: 14,
	  border: '1px solid rgba(0,0,0,.2)',
	  padding: '10px'
	},
  }));
  /* istanbul ignore next */
  function BootstrapTooltip(props) {
	const classes = useStylesBootstrap();
  
	return <Tooltip arrow style={{ cursor: "pointer" }} classes={classes} {...props} />;
  }

const FormInput = props => {
	const {
		field, fieldError, errorMessage, formData, showPassword, handleChange, handleBlur, disabled, tooltipRequired
	} = props;
	const getInputType = (dataType, name) => {
		let type = dataType;
		switch (dataType) {
		case 'password':
			if (name === 'password' || name === 'newPassword') {
				if (showPassword) {
					type = 'text';
				} else {
					type = dataType;
				}
			}
			if (name === 'confirmPassword' || name === 'confirmNewPassword') {
				if (showPassword) {
					type = 'text';
				} else {
					type = dataType;
				}
			}
			break;
		default:
			type;
		}
		return type;
	};

	return (
		<FormControl
			fullWidth
			required={field.isRequired ? true : false}
			error={fieldError}
		>
			<InputLabel htmlFor={field.name} disabled={disabled ? disabled : false} style={field.name === 'premiumAmt' ?  {'display' : 'none'} : null}>{field.fieldLabel}</InputLabel>
			<Input
				autoComplete="off"
				name={field.name}
				type={
					getInputType(field.dataType, field.name)
				}
				disabled={disabled ? disabled : false}
				id={field.name}
				value={formData}
				onChange={handleChange}
				onBlur={handleBlur}
				endAdornment={
					tooltipRequired && tooltipRequired.required === true && tooltipRequired.tooltipDisplayOnInputEnd === true ? (<InputAdornment position="end">
					  <BootstrapTooltip title={tooltipRequired.message} placement="bottom" enterTouchDelay={0}><img src="/src/resources/images/info_icon.png" alt="info" /></BootstrapTooltip>
					</InputAdornment>) : null
				  }
				inputProps={{ maxLength: field.maxLength }}
			/>
			{
				fieldError ? (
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
FormInput.propTypes = {
	handleChange: PropTypes.func,
	handleBlur: PropTypes.func,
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
export default FormInput;
