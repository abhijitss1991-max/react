/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import FormControl from '@material-ui/core/FormControl';
import { FormControlLabel, Checkbox } from '@material-ui/core';


const FormCheckbox = props => {
    const {
        field, fieldError, errorMessage, formData, handleChange, handleBlur
    } = props;
    return (
        <FormControl>
            <FormControlLabel
                className="mb-0 mr-0"
                control={
                    <Checkbox
                        required={field.isRequired ? true : false}
                        checked={!!formData}
                        color="primary"
                        name={field.name}
                        value={formData}
						onChange={handleChange}
						onBlur={handleBlur}
                    />
                }
                label={field.fieldLabel}
            />
        </FormControl>
    );
};
FormCheckbox.propTypes = {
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
export default FormCheckbox;
