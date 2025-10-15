/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import DateFnsUtils from '@date-io/date-fns';
import {
  MuiPickersUtilsProvider,
  KeyboardDatePicker,
} from '@material-ui/pickers';


const FormDatePicker = props => {
	const {
		field, fieldError, errorMessage, formData, handleDateChange, 
		handleBlur,pickerShowType,pickerShowTypeExists,format,isClearable,disabled
	} = props;
	const [selectedDate, setSelectedDate] = React.useState(null);
	const dateChange = (date) => {
		setSelectedDate(date);
		props.handleDateChange(date);
	  };
	  //@Mounika - added date for max and min data validation
	let maxDateValidation = new Date("2100-01-01");
	if(field.validations.some(function(o){return o["validationRule"] === "disableFuture"})){
		maxDateValidation = new Date();
	}
	let minDateValidation = new Date("1900-01-01");
	if(field.validations.some(function(o){return o["validationRule"] === "disablePast"})){
		minDateValidation = new Date();
	}
	
	//@Nipjyoti - Added for making datepicker clearable
	var fData = null;
	if(isClearable){
		fData = formData ? formData : null;
	}else{
		fData = selectedDate;
	}
	return (
		<FormControl
			fullWidth
			required={field.isRequired ? true : false}
			error={fieldError}
		>
			<MuiPickersUtilsProvider utils={DateFnsUtils}>
				<KeyboardDatePicker
					variant="inline"
					format={format ? format :"MM/dd/yyyy"}
					id={field.name}
					name={field.name}
					error={fieldError}
					disabled={disabled ? disabled : false}
					autoOk={true}
					label={field.isRequired ? <span>{field.fieldLabel.replace(/\s+$/, '')}<span className={'MuiFormLabel-asterisk'}>&nbsp;*</span></span> : field.fieldLabel.replace(/\s+$/, '')}
					onChange={dateChange}
					value={fData}
					invalidDateMessage={false}
					InputProps={{ readOnly: true }}
					onBlur={handleBlur}
					maxDate={maxDateValidation}
					minDate={minDateValidation}
					KeyboardButtonProps={{
						'aria-label': field.fieldLabel,
					}}
					views={pickerShowTypeExists ? pickerShowType : ["year", "month", "date"]}
				/>
			</MuiPickersUtilsProvider>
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
FormDatePicker.propTypes = {
	handleChange: PropTypes.func,
	handleBlur: PropTypes.func,
	fieldError: PropTypes.bool,
	formData: PropTypes.any,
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
export default FormDatePicker;
