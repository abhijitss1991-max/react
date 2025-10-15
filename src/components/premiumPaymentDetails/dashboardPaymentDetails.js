
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inifinite Computer Solutions, Sep 2021.
 * Author: Mounika Velkur
 */
import { Card } from "react-bootstrap";;

import {loadPaymentDetailsPage,submitPayment,setFormData} from "../../actions/premiumPaymentDetails/premiumPaymentDetailsAction";
import { submitPayementData } from "../../actions/premiumPaymentDetails/premiumPaymentDetailsService";
import "./dashboardPaymentDetails.less";
import Loader from "../loader/loader";
import ErrorMessage from "../errorMessage/errorMessage";
import Header from '../header/header';
import Banner from '../banner/banner';
import Footer from '../footer/footer';
import CustomModal from '../modal/customModal';
import PaymentDetailsForm from './paymentDetailsForm';

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import ReactAux from '../../hoc/reactAux/reactAux';
import {addressSuggestionsService} from "../../actions/meMyHousehold/addressSuggestionsService"
import DEV_CONFIG from '../../config/config.dev';
import Storage from "../../utils/storage"

class DashboardPaymentDetails extends Component {
constructor(props){
  super(props);
  this.state={
    showVideo:false,
			formErrors: null,
			formDataSet: null,
			formDate: null,
			formValid: false,
      isFormSubmited: false,
      isNextClicked: false,
      showSubmitModal: false,
      nextLocation: '',
			showWarningModal: false,
			isBlocking: true,
			isRedirectLogin: false,
      setBackToBenefits : props.location.state && props.location.state.setBackToBenefits,
      paymentAmount: props.location.state ? props.location.state.paymentAmount : Storage.getItem("premiumPendingAmnt")
  }
}



componentDidMount(){
  const defaultLangObj = Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.loadPaymentDetailsPage(defaultLangObj).then(() => {
				this.setInitialState();
			});
		} else {
			this.props.loadPaymentDetailsPage().then(() => {
				this.setInitialState();
			});
		}
    this.scrollToTop();
}
componentWillUnmount(){
  this.props.setFormData();
}
onChangeFetchPaymentDetail = (languageOption) => {
  this.props.loadPaymentDetailsPage(languageOption.value).then(() => {
    this.setInitialState();
  });
  this.scrollToTop();
}

scrollToTop = () => {
  window.scrollTo(0, 0);
};

documentOffsetTop = (element) => {
  return element.offsetTop +
    (element.offsetParent ? this.documentOffsetTop(element.offsetParent) : 0);
};

scrollToErrorField = (formErrors) => {
  const { formDataSet } = this.state;
  let excludeList = [];
  if(formDataSet.paymentType === "Bank Transfer"){
    excludeList = ["cardHolderName", "cardNumber", "cardType", "expDate", "securityCode"]
  }
  else {
    excludeList = ["accountHolderName", "accountNumber", "accountType", "routingNumber", "reEnterCardNumber"]
  }
  setImmediate(() => {
    for (const field in formErrors) {
      if (!excludeList.includes(field) && !formErrors[field].isValid) {
        

        const top = this.documentOffsetTop(document.querySelector(`#${field}`)) - (window.innerHeight / 2);
        window.scrollTo(0, top);
        if (document.getElementById(field)) {
          document.getElementById(field).focus();
        }
        if (document.getElementById(`${field}-radio-0`)) {
          document.getElementById(`${field}-radio-0`).focus();
        }
        break;
      }
    }
  });
};


getFormErrorRules = (item) => {
  return {
    isValid: item.isRequired ? item.defaultValue ? true : false : true,
    isTouched: false,
    activeValidator: {},
    validations: item.validations,
    isRequired: item.isRequired,
    minLength: item.minLength,
    maxLength: item.maxLength
  };
}
setPrevActiveValidator = (curFormErrors, item) => {
  const { formErrors } = this.state;
  if (formErrors) {
    curFormErrors[item.name].isValid = formErrors[item.name].isValid;
    curFormErrors[item.name].isTouched = formErrors[item.name].isTouched;
    if (formErrors[item.name].activeValidator !== {} && formErrors[item.name].activeValidator.type) {
      const activeValidator = curFormErrors[item.name].validations.filter((elem) => elem.type === formErrors[item.name].activeValidator.type);
      if (activeValidator.length) {
        let currValidator = {...activeValidator[0]}
        if(currValidator.maxValue){
          let currMaxVal = parseFloat(currValidator.maxValue);
          if(currValidator.errorMessage.includes("$")){

          }
          else {
            currValidator.errorMessage = currValidator.errorMessage + " $ " + currMaxVal.toFixed(2);
          }
        }
        curFormErrors[item.name].activeValidator = currValidator;
      }
    }
  }
  return curFormErrors;
}
handleDateChange = (e, field) => {
  var date = new Date(e);
    field.value = date;
  let formDataSet = {};
  const fields = {};
  if(field.dataType === 'date'){
    fields.expDate = date;
  }
  this.validateField(
    field.name, e, fields, true
  );
  formDataSet = {
    ...this.state.formDataSet,
    ...fields
  }; 
  this.setState({
    formDataSet: formDataSet,isBlocking: false
  });
}
handleChange = (e, field) => {
  let formDataSet = {};
  const fields = {};
  let target = e.target;
  const fieldValidationErrors = {...this.state.formErrors};
  let formValid = this.state.formValid;
  let fieldName, fieldValue;
  fieldName = target.name;
  fieldValue = target.value;  
  let numberFields = ["cardNumber", "securityCode", "accountNumber", "reEnterCardNumber", "routingNumber", "premiumAmt"]
  // added card number validation restricting to numbers only
  
  if(numberFields.includes(fieldName)){
    if(fieldName ==="premiumAmt"){
      fieldValue = fieldValue.replace(/[^0-9\.]/g,'')
    }
    else{
      fieldValue = fieldValue.replace(/-/g,'').replace(/[^0-9]/g,'')
    }   
    let cardType = this.state.formDataSet.cardType;
    cardType = cardType ? cardType.replace(' ','').toLowerCase() : null;
    if(fieldName ==="cardNumber"){
      cardType ==="americanexpress" ? field.maxLength = 15 : field.maxLength = 16
    }
    if(fieldName === "securityCode"){ 
      cardType ==="americanexpress" ? field.maxLength = 4 : field.maxLength = 3
    }
  }
  /**
   * Prevent typing if allowed field length is reached.
   */
  let maxLength = 0;
  if (field && field.maxLength) {
    maxLength = parseInt(field.maxLength);
  }
  if (maxLength > 0 && fieldValue.length > maxLength) {
    e.target.value = fieldValue.substring(0, maxLength);
    return;
  }
  fields[fieldName] = fieldValue;
  /**
   * End of maxLength checking
   */
  

  if(fieldName === "paymentType"){
    let bankTransferList = ["cardHolderName", "cardNumber", "cardType", "expDate", "securityCode"];
    let cardList = ["accountHolderName", "accountNumber", "accountType", "routingNumber", "reEnterCardNumber"]
    
    if(fieldValue === "Card"){
      bankTransferList.forEach(item => {
        fieldValidationErrors[item].isValid = true;
        fields[item] = "";
      });
      cardList.forEach(item => {
        fieldValidationErrors[item].isValid = false;
      });
      fieldValidationErrors.cardNumber.disabled = true;
      fieldValidationErrors.securityCode.disabled = true;
      fieldValidationErrors.expDate.disabled = true; 
    }
    else {
      bankTransferList.forEach(item => {
        fieldValidationErrors[item].isValid = false;
      });
      cardList.forEach(item => {
        fieldValidationErrors[item].isValid = true;
        fields[item] = "";
      });
      fieldValidationErrors.cardNumber.disabled = false;
      fieldValidationErrors.securityCode.disabled = false;
      fieldValidationErrors.expDate.disabled = false; 
    }
    formValid = false;
  }
  if(fieldName === "premiumInd"){
    if(fieldValue === "NO" && this.state.paymentAmount){
      formDataSet.premiumAmt = this.formatDecimal(this.state.paymentAmount)
      fields["premiumAmt"] = this.formatDecimal(this.state.paymentAmount)
      fieldValidationErrors.premiumAmt.isValid = true;
      fieldValidationErrors.premiumAmt.disabled = true;
    }
    else{
      formDataSet.premiumAmt = "";
      fields["premiumAmt"] = "";
      fieldValidationErrors.premiumAmt.disabled = false;
      formValid = false;
    }
  }
  if(fieldName === "cardType"){
    if(fieldValue){
      formDataSet.cardNumber = "";
      formDataSet.securityCode = "";
      formDataSet.expDate = "";
      fields["cardNumber"] = "";
      fields["securityCode"] = "";
      fields["expDate"] = "";
      fieldValidationErrors.cardNumber.disabled = false;
      fieldValidationErrors.securityCode.disabled = false;
      fieldValidationErrors.expDate.disabled = false; 
    }else{
      fieldValidationErrors.cardNumber.disabled = true;
      fieldValidationErrors.securityCode.disabled = true;
      fieldValidationErrors.expDate.disabled = true;
    }
  }
  

    formDataSet = {
      ...this.state.formDataSet,
      ...fields
    };

    this.setState({
      formDataSet: formDataSet,
      formErrors : fieldValidationErrors,
      formValid: formValid,
      isBlocking: false
    });

    let formData = {...formDataSet};
    this.setLocalStorageRedux(formData)   
}



callAddressValidation(addressObj) {
    return addressSuggestionsService(addressObj)
}

handleBlur = (e, field) => {
  const fields = {};
  const target = e.target;
  let value = '';
  fields[target.name] = target.value;
  value = target.value;
  let fieldName = target.name;
  if(fieldName === "premiumAmt" && value){
    let formDataSet = {};
    fields[fieldName] = this.formatDecimal(value);
    formDataSet = {
      ...this.state.formDataSet,
      ...fields
    };
    this.setState({
      formDataSet: formDataSet
    });
  
}
    this.validateField(
      fieldName, value, fields, true
    );
  if(fieldName === "cardNumber"){
    const fieldValidationErrors = {...this.state.formErrors};
    let formDataSet = {};
    if(fieldValidationErrors[fieldName].isValid){
      let cardSplit, currentVal = value; 
      fieldName === "cardNumber" ? currentVal = currentVal && currentVal.replace(/-/g,'') : currentVal;
      let valLength = currentVal.length;
      if(valLength === 15){
          let tempVal = currentVal.replace(/\s/g, '');
          cardSplit = (tempVal.slice(0,4).replace(/(.{4})/g, '$1-') + 
            tempVal.slice(4,10).replace(/(.{6})/g, '$1-') +
            tempVal.slice(10,15)).trim();
      }else {
        let tempVal = currentVal.replace(/\s/g, '');
          cardSplit = (tempVal.slice(0,4).replace(/(.{4})/g, '$1-') + 
            tempVal.slice(4,8).replace(/(.{4})/g, '$1-') + tempVal.slice(8,12).replace(/(.{4})/g, '$1-') +
            tempVal.slice(12,16)).trim();
        //cardSplit = currentVal.replace(/\s/g, '').replace(/(.{4})/g, '$1-').trim();
      }
      fields[fieldName] = cardSplit;
      
      formDataSet = {
        ...this.state.formDataSet,
        ...fields
      };
      this.setState({
        formDataSet: formDataSet
      });
    }
  }
  
  if(field && field.isAddValidationReq){
    if(DEV_CONFIG && DEV_CONFIG.disableMelissa)
    return;
    else{
      let addressObj = {
        "addressLine1":this.state.formDataSet["addressLine1"],
        "addressLine2":this.state.formDataSet["addressLine2"],
        "city":this.state.formDataSet["city"],
        "state":this.state.formDataSet["state"],
        "zipCode":this.state.formDataSet["zipcode"],
      }
      this.callAddressValidation(addressObj).then(response=>{
        if(response.statusCode==200){
          let address = []
          address.push(response.data)
          if(address.length>0){
            this.setState({addressValidData:address,addressPopup:true})
          }         
        }      
      })
    }
   
  }
}

validateField(fieldName, value, fields, isTouched) {
  const fieldValidationErrors = {
    ...this.state.formErrors
  };
  let fieldValidationError = null;
  const fieldKey = Object.keys(fields)[0];
    fieldValidationError = fieldValidationErrors[fieldName];
  if (isTouched !== undefined) {
    fieldValidationError ? (fieldValidationError.isTouched = isTouched) : null;
  }
  let validationObj = {};
  validationObj =
    this.getFieldIsValid(
      value,
      fieldValidationError,
      fieldName
    );

    fieldValidationErrors[fieldName] = {
      ...validationObj.fieldValidationError
  }
  this.customValidation(
    fieldName,validationObj
  );
}

getFieldIsValid = (value, fieldValidationError, fieldName) => {
  let validationObj = {
    fieldValidationError: fieldValidationError,
    errcount: 0
  };
  if (+fieldValidationError.isRequired === 1) {
    validationObj =
      this.checkValidationByValidationTypes(value, fieldValidationError, fieldName);
  } else {
    if (value) {
      validationObj =
        this.checkValidationByValidationTypes(value, fieldValidationError, fieldName);
    }
  }
  return validationObj;
}

checkValidationByValidationTypes = (value, fieldValidationError, fieldName) => {
  const validationTypes = ['empty', 'card', 'integer', 'characterMismatch', 'maxValue', 'minValue'];
  let errcount = 0;
  let activeValidator = null;
  validationTypes.forEach(validationType => {
    
    activeValidator = fieldValidationError.validations && fieldValidationError.validations
      .filter(validation =>
        validation.type === validationType);
    if (activeValidator && activeValidator.length) {
      if (validationType === 'empty') {
        if (fieldName === 'userId' && value.length !== 0) {
          const userId = value;
          const newUserId = userId.replace(/\s+/g, ' ').trim();
          if (newUserId.length === 0) {
            errcount++;
            fieldValidationError
              .activeValidator = activeValidator[0];
          }
        } else {
          if (!value) {
            errcount++;
            fieldValidationError
              .activeValidator = activeValidator[0];
          }
        }
      }
      if (!errcount) {
        if (validationType === 'integer') {
          if (fieldName === 'zipcode') {
            let validateRule = activeValidator[0].validationRule;
            var filter = new RegExp(validateRule);
            if(validateRule === "^\\d{5}(?:[-]\\d{4})?$"){
              if(value.includes("-")){
                if(!filter.test(value)){
                  errcount++;
                  fieldValidationError.activeValidator = activeValidator[0];
                }
              }else{
                if(!(value.length === 9) && !(value.length === 5)){
                  errcount++;
                  fieldValidationError.activeValidator = activeValidator[0];
                }
                var reg = new RegExp('^[0-9]*$');
                if(!(reg.test(value))){
                  errcount++;
                  fieldValidationError.activeValidator = activeValidator[0];
                }
              }
            }
            else{
              errcount++;
              fieldValidationError.activeValidator = activeValidator[0];
            }
          }
          else{
            let currentRule = activeValidator[0].validationRule;
            let currentVal = value;
            if(fieldName === 'securityCode' || fieldName === 'cardNumber'){
              let cardType = this.state.formDataSet.cardType;
              fieldName === "cardNumber" ? currentVal = currentVal.replace(/-/g,'') : currentVal;
              cardType = cardType ? cardType.replace(' ','').toLowerCase() : null;
              if(cardType ==="americanexpress"){
                fieldName === 'securityCode' ? currentRule = "^\\d{4}$" : currentRule
                fieldName === 'cardNumber' ? currentRule = "^\\d{15}$" : currentRule
              }
              else {
                fieldName === 'securityCode' ? currentRule = "^\\d{3}$" : currentRule
                fieldName === 'cardNumber' ? currentRule = "^\\d{16}$" : currentRule
              }
            }
            if (!new RegExp(currentRule).test(currentVal)) {
              errcount++;
              fieldValidationError.activeValidator = activeValidator[0];
            } else if (fieldValidationError.minValue && +value <= fieldValidationError.minValue) {
              errcount++;
              fieldValidationError.activeValidator = activeValidator[0];
            }
          }
          
        } else if (validationType === 'characterMismatch') {
          let isError = false;
          if(fieldName === "reEnterCardNumber"){
            let accNumber = this.state.formDataSet.accountNumber;
            if(accNumber){
              value === accNumber ? isError = false : isError = true;
            }
          }
          else if(fieldName === "accountNumber"){
            let reEnterAccNumber = this.state.formDataSet.reEnterCardNumber;
            if(reEnterAccNumber){
              value === reEnterAccNumber ? isError = false : isError = true;
            }
          }
          if(isError){
            errcount++;
            fieldValidationError.activeValidator = activeValidator[0];
          }
        } else if (validationType === 'maxValue' || validationType === 'minValue') {
          let isError = false;
          let hasMaxValue = false;
          let currMaxVal;
          if(fieldName === "premiumAmt"){
            let premiumInd = this.state.formDataSet.premiumInd;
            if(premiumInd === "YES"){
              let currVal = parseFloat(value);
              if(validationType === 'maxValue'){
                let maxVal = activeValidator[0].maxValue;
                currMaxVal = parseFloat(maxVal);
                currVal && (currVal > currMaxVal) ? isError = true : isError = false;
                hasMaxValue = true;
              }
              else {
                let minVal = activeValidator[0].minValue;
                let currMinVal = parseFloat(minVal);
                currVal && (currVal > currMinVal) ? isError = false : isError = true;
              }
            }
          }
          if(isError){
            errcount++;
            let currValidator = {...activeValidator[0]}
            if(hasMaxValue){
              if(currValidator.errorMessage.includes("$")){

              }
              else {
                currValidator.errorMessage = currValidator.errorMessage + " $ " + currMaxVal.toFixed(2);
              }
            }
            fieldValidationError.activeValidator = currValidator;
          }
        } else {
          if (!new RegExp(activeValidator[0].validationRule).test(value)) {
            errcount++;
            fieldValidationError.activeValidator = activeValidator[0];
          }
        }
      }
    }
  });
  return {
    fieldValidationError: fieldValidationError,
    errcount: errcount
  };
}

customValidation = (
  fieldName, validationObj,
) => {
  const { formErrors } = this.state;
  const fieldValidationErrors = {
    ...formErrors
  };
  let errcount = validationObj.errcount;
    if (!errcount) {
      fieldValidationErrors[fieldName].isValid = true;
      fieldValidationErrors[fieldName].activeValidator = {};
    } else {
      fieldValidationErrors[fieldName].isValid = false;
    }
    this.setState({
      formErrors: fieldValidationErrors
    } /* , this.validateForm */ );
}

validateForm() {
  let formValid = true;
  const { formErrors, formDataSet } = this.state;
  let excludeList = [];
  if(formDataSet.paymentType === "Bank Transfer"){
    excludeList = ["cardHolderName", "cardNumber", "cardType", "expDate", "securityCode"]
  }
  else {
    excludeList = ["accountHolderName", "accountNumber", "accountType", "routingNumber", "reEnterCardNumber"]
  }
  const formErrorKeys = Object.keys(formErrors);
  for (let i = 0; i < formErrorKeys.length; i++) {
    const fieldName = formErrorKeys[i];
    if(!excludeList.includes(fieldName)){
      if (typeof formDataSet[fieldName] === 'object') {
        for (let j = 0; j < formErrors[fieldName].length; j++) {
          const fieldObj = formErrors[fieldName][j];
          const fieldKeys = Object.keys(fieldObj);
          for (let k = 0; k < fieldKeys.length; k++) {
            if (!fieldObj[fieldKeys[k]].isValid) {
              formValid = fieldObj[fieldKeys[k]].isValid;
              return formValid;
            }
          }
          if (!formValid) break;
        }
        if (!formValid) break;
      } else {
        if (!formErrors[fieldName].isValid) {
          formValid = formErrors[fieldName].isValid;
          return formValid;
        }
      }
    }
    
  }
 
  return formValid;

}

onClickSubmit = (href,name) => {
  let isFormValid;
  const { formDataSet, formErrors } = this.state;
		const fieldValidationErrors = {
			...formErrors
    };
    this.setState({ isFormSubmited: true });
		//fieldName, value, fields, subIndex, isTouched
	Object.keys(fieldValidationErrors).forEach((fieldName, index) => {
			if (fieldName != "expDate" && typeof formDataSet[fieldName] === 'object') {
				formDataSet[fieldName].forEach((fieldObj, fieldIndex) => {
					Object.keys(fieldObj).forEach(fldName => {
						this.validateField(
							fldName,
							fieldObj[fldName] === 'q0' ?
								'' : fieldObj[fldName],
							{ [fieldName]: formDataSet[fieldName] }
						);
					});
				});
			} else {
				this.validateField(
					fieldName,
					formDataSet[fieldName],
					{ [fieldName]: formDataSet[fieldName] }
				);
			}
    }); 
    isFormValid = this.validateForm();
  if(isFormValid){
    let formData = {...formDataSet}
    this.scrollToTop();    
    this.setLocalStorageRedux(formData,true)
    this.setState({ isNextClicked: true, formValid: isFormValid });
  }
  else {
    this.setState({
      formValid: isFormValid
    });
		this.scrollToErrorField(formErrors);
  }  
  if( isFormValid && name==="paymentSubmit"){
    let formatDate = formDataSet["expDate"];
    if(formatDate){
      let currValue  = new Date(formatDate);
		  let month = currValue.getMonth() > 8 ? (currValue.getMonth() + 1) : ('0' + (currValue.getMonth() + 1))
		  formatDate = month + '/' + currValue.getFullYear();
    }
    let bankTransfer = {
      "accountHolderName": formDataSet["accountHolderName"],
      "accountNumber": formDataSet["accountNumber"],
      "accountType":formDataSet["accountType"],
      "routingNumber": formDataSet["routingNumber"]
    }

    let creditcardInfo = {
      "cardHolderName": formDataSet["cardHolderName"],
      "cardNumber": formDataSet["cardNumber"],
      "cardType": formDataSet["cardType"],
      "expiryDate": formatDate,
      "securityCode": formDataSet["securityCode"]
    }

    let submitObj = {
      "billingInfo": {
        "addressLine1": formDataSet["addressLine1"],
        "addressLine2": formDataSet["addressLine2"],
        "city": formDataSet["city"],
        "state": formDataSet["state"],
        "zipcode": formDataSet["zipcode"]
      },      
      "paymentType": formDataSet["paymentType"],
      "premiumInd":formDataSet["premiumInd"],
      "premiumAmt":formDataSet["premiumAmt"],

      "consumerAccountId":Storage.getItem("consumerAccountId"),
      "authToken":Storage.getItem("token"),
      "userId":Storage.getItem("userId"),      
    }

    if(formDataSet.paymentType === "Bank Transfer"){
      submitObj['bankTransfer'] = bankTransfer
    } else if(formDataSet.paymentType === "Card"){
      submitObj['creditcardInfo'] = creditcardInfo
    }
    
    submitPayementData(submitObj).then((res) => {
      let respData = res;
      if(respData && respData.statusCode === 200){
        if (href !== '') {
          this.setState({ isBlocking: true });
          this.props.setFormData();
          this.props.history.push({
            pathname: href,
            state : {
              setBackToBenefits : this.state.setBackToBenefits,
              confirmationData: {currentDueAmt : respData.premiumAmount, dueDate : respData.paymentDate, referenceId : respData.referenceId}
            }
          });
        }
      }
      else if(respData && respData.statusCode === 412){
        
        this.setState({ showSubmitModal: true });
      }
    }, err => {
      this.props.setFormData();
      /* this.props.history.push({
        pathname: href,
        state : {
          setBackToBenefits : this.state.setBackToBenefits,
        }
      });  */
      
    })
  
    }
   
}
onClickBack = (name)=>{
  let modal = true;
  let isNxt = this.state.isNextClicked;
  const formDataSet = this.state.formDataSet;
  if(isNxt && name!=="paymentCancel"){
    modal= false
    isNxt = false
    let formData = {...formDataSet}
    this.scrollToTop();
    this.setLocalStorageRedux(formData,false)
  }
  this.setState({ showBackClkModal:modal ,isNextClicked: isNxt});
}
onBackModalCancelClick = () =>{
  this.setState({ showBackClkModal:false,showWarningModal:false })
}

onBackModalOKClick = () =>{
  this.props.setFormData();  
  this.setState({ isBlocking: true },
    () =>
    this.props.history.push("/user/dashboard", {
      setTabFromBenefitHistory: this.state.setBackToBenefits
    }));

}

onSubmitOKCancelClick = () =>{
  this.props.setFormData();
  this.setState({ showSubmitModal: false, isNextClicked : false });
}
renderSubmitModal = (modal) => {
  let currentModel = {...modal};
  let currentLimit = this.props.benefitsPaymentDetailsData.content.PaymentDetails.content.primaryFields.formSelectionAmountFields[1].validations[2].maxValue;
  if(currentLimit && !currentModel.paragraph.includes("$")) {
    currentLimit = currentLimit ? parseFloat(currentLimit).toFixed(2) : null;
    currentModel.paragraph = currentModel.paragraph + " $ " + currentLimit;
  }
  return (
    <CustomModal
      {...currentModel}
      show={this.state.showSubmitModal}
      onHide={this.onSubmitOKCancelClick}
      onModalButtonClick={this.onSubmitOKCancelClick} 
      />
  );
};

setLocalStorageRedux = (formData,isNxt) =>{

  formData["isNextClicked"] = isNxt;
  formData["isBlocking"] = this.state.isBlocking;
  formData["setBackToBenefits"] = this.state.setBackToBenefits;
  this.props.setFormData(formData);

}

setInitialState() {
  const fields = {};
  const formData = {};
  let formErrors = {};
  const { content } = this.props.benefitsPaymentDetailsData.content.PaymentDetails;
  const { formDataSet } = this.state;

  const {
    primaryFields,
    formHeaderText,
  } = content;
  const fieldTypeArr = ['input', 'radio', 'select'];

  const fieldsForEach = (item) => {
    if (fieldTypeArr.includes(item.fieldType.toLowerCase())) {
      formData[item.name] = formDataSet && formDataSet[item.name] ? formDataSet[item.name] : item.defaultValue;
      formErrors[item.name] = this.getFormErrorRules(item);
      formErrors = { ...this.setPrevActiveValidator(formErrors, item) };
    }
  }
  
  const {
    billingInfo,
    bankTransfer,
    creditcardInfo,
    formSelectionAmountFields,
    formSelectionCardFields,
    formSelectionMailFields
  } = primaryFields;
  
  formSelectionAmountFields.forEach((item) => {
    fieldsForEach(item);
  });
  formSelectionCardFields.forEach((item) => {
    fieldsForEach(item);
  });
  formSelectionMailFields.forEach((item) => {
    fieldsForEach(item);
  });
  formHeaderText.forEach((item) => {
    fieldsForEach(item);
  });
  bankTransfer.forEach((item) => {
    fieldsForEach(item);
  });
  creditcardInfo.forEach((item) => {
    fieldsForEach(item);
  });
  billingInfo.forEach((item) => {
    fieldsForEach(item);
  });
 
  formData.premiumAmt = this.formatDecimal(this.state.paymentAmount);
  if(this.state.paymentAmount && formData.premiumInd==="NO"){
    formErrors.premiumAmt.disabled = true;
    formErrors.premiumAmt.isValid = true;
  }else{
    formErrors.premiumAmt.disabled = false;
  }

  if(this.state.cardType){
    formErrors.cardNumber.disabled = false;
    formErrors.securityCode.disabled = false;
    formErrors.expDate.disabled = false; 
  }else{
    formErrors.cardNumber.disabled = true;
    formErrors.securityCode.disabled = true;
    formErrors.expDate.disabled = true;
  }
  
  fields.formErrors = formErrors;
  fields.formDataSet = formData;

  if(this.props.paymentFormData){
    fields.formDataSet = this.props.paymentFormData;
    if(this.props.paymentFormData && this.props.paymentFormData.premiumInd==="NO"){
      formErrors.premiumAmt.disabled = true;
    }else{
      formErrors.premiumAmt.disabled = false;
    }
     if(this.props.paymentFormData && this.props.paymentFormData.cardType){
      formErrors.cardNumber.disabled = false;
      formErrors.securityCode.disabled = false;
      formErrors.expDate.disabled = false; 
    }else{
      formErrors.cardNumber.disabled = true;
      formErrors.securityCode.disabled = true;
      formErrors.expDate.disabled = true;
    } 
    let isNxt = this.props.paymentFormData.isNextClicked;
    let formValues = this.props.paymentFormData
    this.setState({isNextClicked:isNxt,isBlocking:formValues.isBlocking,setBackToBenefits:formValues.setBackToBenefits});
  }
  this.setState(fields);
}

formatDecimal = value => {
  if(value){
    if(isNaN(value)){

    }
    else {
      return parseFloat(value).toFixed(2);
    }
  }
  else return;
}

   onShowVideo = (e) => {
  	e.preventDefault();
	try { window.appInsights.trackEvent('Benefit help video', { 'eventName': 'Video Started' }); }
	catch { 
    // console.log('trackevent not working'); 
  }
    this.setState({showVideo:true})
  }

   onHideVideo = (e) => {
  	e.preventDefault();
  	this.setState({showVideo:false})
  }

 
  onShowSubmitModal = ()=>{
    this.setState({ showWarningModal: false })
  }

  onSubmitModalButtonClick = (type) => {
		if (type === 'warningModal') {
			this.setState({ isBlocking: true },
				() =>
					this.props.history.push(this.state.nextLocation));
		}
		else this.onShowSubmitModal();
  }
  
	handleBlockedNavigation = (nextLocation) => {
		if (!this.state.isBlocking) {
			this.handleShowWarningModal(nextLocation);
			return false;
		}
		return true;
  }
  
	handleShowWarningModal = (nextLocation) => {
		this.setState({
			showWarningModal: true,
			nextLocation: nextLocation.pathname
		});
	}

  
  renderDashboardHeaderLinks = (benefitHeaderLinks) => {
		return benefitHeaderLinks.map((item, i) => {
			return (
				<React.Fragment key={`dashboard-header-link-${item.id}-${i}`}>
					{item.show && i < 2 ? (
						<div
							className="dashboard-header-link">
							{(item.href.indexOf('gateway.ga.gov') > -1) &&
								<a
									href={item.href || ''}
									target={item.target || '_blank'}
									className="d-flex align-items-center">
									{item.iconDetails &&
										<img
											src={item.iconDetails.url || ''}
											alt={item.iconDetails.altText || ''}
											className="mr-2"/>
									}
									<p className="my-0">{item.text}</p>
								</a>
							}

							{item.href === '/src/resources/videos/instruction_video.mp4' &&
								<React.Fragment>
									<a
										href=""
									onClick={/* istanbul ignore next */
										(e) => {
											e.preventDefault();
											try { window.appInsights.trackEvent('Benefit help video', { 'eventName': 'Video Started' }); }
											catch { 
                        // console.log('trackevent not working');
                       }
											this.onShowVideo(e);
										}}
										className="d-flex align-items-center video-link">
										{item.iconDetails &&
											<img
												src={item.iconDetails.url || ''}
												alt={item.iconDetails.altText || ''}
												className="mr-2"/>
										}
										<p className="my-0">{item.text}</p>
									</a>
                  <CustomModal
                    paragraph=""
                    title=""
                    url={item.href}
                    autoPlay={false}
                    muted={true}
                    onHide={/* istanbul ignore next */ e => this.onHideVideo(e)}
                    onModalButtonClick={() => {}}
                    show={this.state.showVideo}
                    primaryButton={null}
                    secondaryButton={null}
                    closeLink={{
                      image_url: "/src/resources/images/modal_close.png",
                      altText: "close",
                      title: ""
                    }}
                  />
								</React.Fragment>
							}
						</div>
					) : ''}
				</React.Fragment>
			);
		});
  };

  onClickMelisaAddress = () =>{
    let formData = this.state.formDataSet;
    let selectedAddr = this.state.addressValidData
    if(this.state.addressDataTarget==="outputData"){
      formData.addressLine1=selectedAddr[0].outputData.addressLine1
      formData.addressLine2=selectedAddr[0].outputData.addressLine2
      formData.city=selectedAddr[0].outputData.city
      formData.state=selectedAddr[0].outputData.state
      formData.zipcode=selectedAddr[0].outputData.zipCode
    }
    this.setState({addressPopup:false})
  }
  onMelisaaAddressSelection = e=>{
    let dataTarget = e.target.id;
    this.setState({addressDataTarget:dataTarget})
  }
 
  renderMelisaModal = (content) =>{    
      return (
        this.state.addressPopup ?
          <CustomModal
          {...content.showMelisaaModal.modal[0]}
          show={this.state.addressPopup}
          onModalButtonClick={this.onClickMelisaAddress} 
          onChange={this.onMelisaaAddressSelection}
          onHide={this.onClickMelisaAddress}
          data={this.state.addressValidData}         
          />:null
                
      );
  }
	render() {
		const { benefitsPaymentDetailsData, loading, error } = this.props;
		return (
			<ReactAux>
    <React.Fragment>
      {loading ? (
        <Loader />
      ) : (
          <React.Fragment>
            {error ? (
              <ErrorMessage text={error} />
            ) : (
                <React.Fragment>
                  {benefitsPaymentDetailsData && benefitsPaymentDetailsData.config ? <div
                    id={`${benefitsPaymentDetailsData.config.id} || benefits-wrapper`}
                    className={`dashboard-benefits-content-container
                    ${benefitsPaymentDetailsData.config.theme || "theme-background-light"}
                    ${benefitsPaymentDetailsData.config.className} ${benefitsPaymentDetailsData.config.height || "tall"}`}
                  >
                    {benefitsPaymentDetailsData &&
                      benefitsPaymentDetailsData.content ?                          
                            <div className="benefit-content-block">
                            <React.Fragment>
                                    {benefitsPaymentDetailsData.content.header ?
                                      <Header
                                        {...benefitsPaymentDetailsData.content.header}
                                        onLanguageChange=
                                        {this.onChangeFetchPaymentDetail} />
                                      : ''
                                    }

                                    {benefitsPaymentDetailsData.content.banner ?
                                      <Banner
                                        config={benefitsPaymentDetailsData.content.banner.config}
                                        content={benefitsPaymentDetailsData.content.banner.content}
                                      /> : ''
                                    }
                                    <div className={`dashboard-container
                                    ${benefitsPaymentDetailsData.config.className || 'dashboard'}
                                    ${benefitsPaymentDetailsData.config.theme || 'theme-background-light-grey'}`}
                                    id={benefitsPaymentDetailsData.config.id || 'dashboard'}>
                                    {benefitsPaymentDetailsData.content.benefitHeaderLinks &&
                                      benefitsPaymentDetailsData.content.benefitHeaderLinks.length > 0 &&
                                      <div className="d-flex flex-column flex-sm-row
                                      justify-content-end dashboard-header-link mb-3">
                                        {this.renderDashboardHeaderLinks(benefitsPaymentDetailsData.content.benefitHeaderLinks)}
                                        {benefitsPaymentDetailsData.content.modal && benefitsPaymentDetailsData.content.modal[0] ? '' : ''}
                                      </div>
                                    }
                                     <Card className="benefit-payment-card-wrap">
                                <Card.Header>
                                  <Card.Title className="text-center">
                                    {this.state.isNextClicked ? benefitsPaymentDetailsData.content.PaymentDetails && benefitsPaymentDetailsData.content.PaymentDetails.config 
                                      && benefitsPaymentDetailsData.content.PaymentDetails.config.reviewHeaderText : 
                                      benefitsPaymentDetailsData.content.PaymentDetails && benefitsPaymentDetailsData.content.PaymentDetails.config 
                                      && benefitsPaymentDetailsData.content.PaymentDetails.config.headerText}
                                  </Card.Title>
                                </Card.Header>
                                <Card.Body>
                                      {benefitsPaymentDetailsData.content.PaymentDetails && benefitsPaymentDetailsData.content.PaymentDetails.content ?
                                        <><PaymentDetailsForm
                                          {...benefitsPaymentDetailsData.content.PaymentDetails} 
                                          componentState={this.state}
                                          handleChange={this.handleChange}
                                          handleDateChange = {this.handleDateChange}
                                          handleBlur={this.handleBlur}
                                          isNextClicked = {this.state.isNextClicked}
                                          onClickSubmit={this.onClickSubmit}
                                          onClickBack = {this.onClickBack}
                                          showBackClkModal = {this.state.showBackClkModal}
                                          onBackModalOKClick = {this.onBackModalOKClick}
                                          onBackModalCancelClick = {this.onBackModalCancelClick}
                                          handleBlockedNavigation = {this.handleBlockedNavigation}
                                          onSubmitModalButtonClick = {this.onSubmitModalButtonClick}
                                        />
                                       {this.renderMelisaModal(benefitsPaymentDetailsData.content.PaymentDetails.content)}
                                       {this.state.showSubmitModal && benefitsPaymentDetailsData.content.PaymentDetails.content.showModalSubmitErrorFromPayment ? this.renderSubmitModal(benefitsPaymentDetailsData.content.PaymentDetails.content.showModalSubmitErrorFromPayment.modal[0]) : null}</>
                                        : ''
                                      }
                               
                                </Card.Body>
                                <Card.Footer>

                                </Card.Footer>
                              </Card>
                              
                                  </div>
                                  </React.Fragment>
                             {benefitsPaymentDetailsData.content.footer ?
                                <Footer
                                  {...benefitsPaymentDetailsData.content.footer} /> : ''
                              }
                            </div>
                          :null
                      }
                  </div> : null}
                </React.Fragment>
              )}
          </React.Fragment>
        )}
    </React.Fragment>
    </ReactAux>
    );
}
 

}
const mapStateToProps = state => ({
	loading: state.premiumPaymentReducer.loading,
	error: state.premiumPaymentReducer.error,
  benefitsPaymentDetailsData: state.premiumPaymentReducer.benefitsPaymentDetailsData,
  paymentFormData:state.premiumPaymentReducer.paymentFormData,
  submitPaymentData: state.premiumPaymentReducer.submitPaymentData
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
    loadPaymentDetailsPage,
    submitPayment,
    setFormData
	},
	dispatch
);
export default connect(mapStateToProps, mapDispatchToProps)(DashboardPaymentDetails);
