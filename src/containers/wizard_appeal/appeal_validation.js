import { getField, getSubField } from "./appeal_helper"
import moment from 'moment';
import * as constants from "./commonConstant"
export const validateDate = (val, validations, isSubField, currentField, currentStepIndex) => {

	var error = null;
	var errorType = null;
	validations && validations.forEach((validateRule) => {
		if (validateRule.toggleValidation && validateRule.toggleValidation === "disable") {
			errorType = '';
			error = '';
			return;
		}
		if (validateRule.validation === 'IsMandatory') {

			if (!val) {
				error = validateRule.message;
				errorType = validateRule.validation;
			}
		}
		if (validateRule.validation === 'CheckDateRange') {
			let flag = false;
			flag = checkDateValidation(validateRule, isSubField, currentField, currentStepIndex);
			if (flag) {
				error = validateRule.message;
				errorType = validateRule.validation;
			}
		}
	});

	return { error: error, errorType: errorType };
}


export const validateRadio = (val, validations) => {

	var error = null;
	var errorType = null;
	validations && validations.forEach((validateRule) => {
		if (validateRule.validation === 'IsMandatory') {

			if (!val) {
				error = validateRule.message;
				errorType = validateRule.validation;
			}
		}
	});

	return { error: error, errorType: errorType };
}


export const validateSelect = (value, validations) => {

	var error = null;
	var errorType = null;

	if (validations !== null && typeof validations !== 'undefined')
		validations.forEach((validateRule) => {
			if (validateRule.validation === 'IsMandatory') {
				if (!value) {
					error = validateRule.message;
					errorType = validateRule.validation;
				}
			}
		})
	return { error: error, errorType: errorType };
}

export const validateInput = (field, validations) => {

	var error = null;
	var errorType = null;
	var stripval = null;
	var stripvallen = null;
	var currencyval = null;
	var policyval = null;
	var usPhoneVal = null;

	if (validations) {
		for (var i = 0; i < validations.length; i++) {

			var validateRule = validations[i];

			if (validateRule.validation === 'IsMandatory') {
				if (field.type !== "checkbox") {
					if (field.value === "") {
						error = validateRule.message;
						errorType = validateRule.validation;
						break;
					}
				} else if (field.type === "checkbox") {
					if (field.checked === false) {
						error = validateRule.message;
						errorType = validateRule.validation;
						break;
					}
				}
			}
			if (validateRule.validation === 'minLength') {				
				if(field.value < parseInt(validateRule.minLength) && field.value.length > 0){
					error = validateRule.message;
					errorType = validateRule.validation;
				  }
			}
			if (validateRule.validation === 'HasNoSpaces') {
				var filter = new RegExp(validateRule.validateRule);
				if (field.value.match(filter)) {
					error = validateRule.message;
					errorType = validateRule.validation;
					break;
				}
			}
			if (validateRule.validation === constants.check_EIN) {
				if (field.value) {
					if (validateRule.validateRule === constants.regex_EIN) {
						var einValidate = checkEINValidation(field.value, validateRule.message, validateRule.validation, validateRule.validateRule)
						if(einValidate){
							if(einValidate.error &&  einValidate.errorType){
								error = einValidate.error;
								errorType = einValidate.errorType;
							}
							if(einValidate.newVal){
								stripval = einValidate.newVal;
							}
						}
					}
				}
			}
			if (validateRule.validation === 'CheckRegex') {
				if (field.value) {
					var filter = new RegExp(validateRule.validateRule);
					if (!filter.test(field.value)) {
						if (validateRule.validateRule === '^\\d{5}(?:[-]\\d{4})?$') {
							if (field.value.includes("-")) {
								if (!filter.test(field.value)) {
									error = validateRule.message;
									errorType = validateRule.validation;
									break;
								}
							} else {
								if (!(field.value.length === 9)) {
									error = validateRule.message;
									errorType = validateRule.validation;
									break;
								}
								var reg = new RegExp('^[0-9]*$');
								if (!(reg.test(field.value))) {
									error = validateRule.message;
									errorType = validateRule.validation;
									break;
								}
							}
						} else {
							error = validateRule.message;
							errorType = validateRule.validation;
							break;
						}
					}
				}
			}
			if (validateRule.validation === 'StripChar') {
				if (field.value) {
					stripvallen = validateRule.striplength;
					stripval = field.value.replace(/\D/g, '');
					if (stripvallen < stripval.length) {
						stripval = stripval.substring(0, stripvallen);
					}
				}
			}
			if (validateRule.validation === 'CurrencyChar') {
				if (field.value) {
					var dotIndex = field.value.indexOf('.');
					var beforeDecimal = parseInt(validateRule.currencylength) - 2;
					var newVal;
					var dcmlVal;
					if (dotIndex === 0 && field.value.length === 1) {
						currencyval = field.value.replace(/./g, '');
						return;
					}else if(field.value.length > (parseInt(validateRule.currencylength)+1)){
						// This will truncate all other digits except taking only upto 7 before decimal
						if(dotIndex === -1){
							var beforeDecimal = parseInt(validateRule.currencylength) - 2;
							newVal = field.value.substring(0, parseInt(beforeDecimal));
						}else{
							var arr = field.value.split('.');
							if(arr[0].length > beforeDecimal){
								newVal = field.value.substring(0, parseInt(beforeDecimal));
								dcmlVal = arr[1].substring(0, 2);
								newVal = newVal + '.' + dcmlVal;
							}else if(arr[1].length > 2){
								arr[1] = arr[1].replace(/\D/g, '');
								arr[1] = arr[1].substring(0, 2);
								newVal = arr[0] + '.' + arr[1];
							}
						}
					}

					field.value = newVal ? newVal : field.value;
					currencyval = field.value.replace(/[^\d.]/g, '').replace(new RegExp(`(^[\\d]{${beforeDecimal}})[\\d]`, "g"), '$1').replace(/(\..*)\./g, '$1').replace(new RegExp("(\\.[\\d]{2}).", "g"), '$1');
				}
			}
			if (validateRule.validation === 'IsNumeric') {
				if (isNaN(field.value)) {
					error = validateRule.message;
					errorType = validateRule.validation;
					break;
				}
			}
			if (validateRule.validation === constants.test_predefined) {
				errorType = validateRule.validation;

				var validateRulemessage = validateRule.message;
				validateRule.definedValues.forEach((value) => {

					if (field.value && value.toLowerCase() === field.value.toLowerCase()) {
						error = validateRulemessage;
					}
				})

				if (error)
					break;
			}
			if (validateRule.validation === 'AlphaNum') {
				policyval = field.value.replace(/[^\w\s]/gi, '').replace(/\s/g, '');
			}
			if(validateRule.validation === constants.CheckUSPhone) {
				
				if (field.value) {					
					usPhoneVal = field.value.replace(/\D/g, '')
					.replace(/^(\d)/, '+1-')
					.replace(/^(\(\d{3})/, '$1-')
					.replace(/(\d{3})(\d{1,5})/, '$1-$2')
					.replace(/(\d{3})(\d{1,5})/, '$1-$2')
					.replace(/(-\d{4})\d+?$/, '$1');
					
				}
			}
		}
	}
	return { error: error, errorType: errorType, stripval: stripval, stripvallen: stripvallen, currencyval: currencyval, policyval: policyval,usPhoneVal:usPhoneVal };
}

export const checkDateValidation = (validateRule, isSubField, currentField, currentStepIndex) => {
	let depFieldId, parentFieldId, depField, verror = "", verrorType = "";
	let depFieldObj = currentField.Dependency.filter((d) => { return d.DependencyType === "Compare" })[0]
	if (depFieldObj) {
		depFieldId = depFieldObj.DependencyID;
		if (isSubField) {
			parentFieldId = depFieldId.split(".").slice(0, 3).join(".");
			depField = getSubField(parentFieldId, depFieldId, currentStepIndex);
		}
		else depField = getField(depFieldId, currentStepIndex)
		if (depField && depField.currentValue && currentField.currentValue) {
			let startDate, endDate;
			let depValue = depFieldObj.DependencyValue.toLowerCase();
			let start = (depValue === "islesser") ? true : false;
			if (start) {
				startDate = depField.currentValue;
				endDate = currentField.currentValue;
			} else {
				startDate = currentField.currentValue;
				endDate = depField.currentValue;
			}
			let checkDate = moment(endDate).isAfter(startDate);
			if (checkDate) {
				depField.errorMessage = "";
				depField.errorType = "";
				return false;
			} else {
				return true;
			}
		}
		else {
			return false;
		}
	}
}


const checkEINValidation = (currVal, errMsg, errType, regEx) => {
	var filter = new RegExp(regEx);
	if (currVal.includes("-")) {
		let arr = currVal.split("-");
		let checkZero = /^0*$/.test(arr[1]);
		if(checkZero){
			return {
				error : errMsg,
				errorType : errType,
			}			
		}else if (!filter.test(currVal)) {
			return {
				error : errMsg,
				errorType : errType,
			}
		}
	} else {
		if (!(currVal.length === 9)) {
			return {
				error : errMsg,
				errorType : errType,
			}
		}else{
			let firstPart = currVal.substring(0, 2);
			let secondPart = currVal.substring(2, 9);
			//field.value = `${firstPart}-${secondPart}`;
			let stripval = `${firstPart}-${secondPart}`;
			let arrNew = stripval.split("-");
			let checkZero = /^0*$/.test(arrNew[1]);
			if(checkZero){
				return {
					error : errMsg,
					errorType : errType,
					newVal : stripval
				}
			}else if (!filter.test(stripval)) {
				return {
					error : errMsg,
					errorType : errType,
					newVal : stripval
				}
			}else{
				return {
					error : null,
					errorType : null,
					newVal : stripval
				}
			}
		}
		
	}
}