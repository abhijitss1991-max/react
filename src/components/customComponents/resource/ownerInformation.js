import React from "react";
import { FormLabel } from "react-bootstrap";
//import { MultiSelect } from "react-multi-select-component";
import { MultiSelectCheckboxGroup } from "../meAndMyHouseHold/multiSelectCheckbox/multiSelectCheckboxGroup";
import "../../componentStyle.css";
import InputLabel from '@material-ui/core/InputLabel';
import Input from '@material-ui/core/Input';
import FormControl from '@material-ui/core/FormControl';
import FormGroup from '@material-ui/core/FormGroup';
import Grid from '@material-ui/core/Grid';
import CustomModal from "../../../components/modal/customModal";
import { getLangCdTxtJson } from "../../../containers/wizard/moduleLevelJSONs/pageTemplateJson";
import debounce from 'lodash/debounce';
import * as constants from "../../../containers/wizard/commonConstant";
import Storage from "../../../utils/storage"
import createSetTimeoutPolyFill from '../../../createSetTimeoutPolyFill'


class OwnerInformation extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            datalist: JSON.parse(JSON.stringify(props.members)),
            selected: props.ivalue ? props.ivalue : [],
            ownerInfo: [],
            percentage: "",
            confirmBeforeClear: false,
            memArr: [],
            chGrp: [],
            error: "",
            currencyval: null,
            isDisabled: false
        };

    }
/* istanbul ignore next */
    handleOnChange = (e, type) => {
        let arr = [];
        e.forEach(m => {
            let mem = {
                memberDetails: {
                    personFullName: m.label,
                    personNameIndex: m.personNameIndex
                },

            }

            if (type == "ownerPercentage") {
                mem["percentageOfOwnership"] = m.percentageOfOwnership ? m.percentageOfOwnership : ""
            } else {
                mem["fundValue"] = m.fundValue ? m.fundValue : ""
            }

            arr.push(mem)
        })
        if (this.state.selected.length > arr.length) {
            this.setState({ confirmBeforeClear: true, memArr: arr, chGrp: e });
        } else {
            let num = arr.length;
            if (num < 6) {
                this.setState({ selected: e, ownerInfo: arr });
                this.props.customControlOnChange(arr);
            }

        }

    }
    
    customValueRenderer = (selected, _options) => {
        return selected.length
            ? selected.map(s => s.label).join(", ")
            : null;
    }
    /* istanbul ignore next */
    changeMember = () => {
        this.setState({ selected: this.state.chGrp, ownerInfo: this.state.memArr, confirmBeforeClear: false, error: '' });
        this.newErrMsg = '';
        //Below setTimeout is added for react-select component
        createSetTimeoutPolyFill(() => {
           
            document.activeElement.blur();
          }, 0)
        this.props.customControlOnChange(this.state.memArr);
        
    }
    
    modalClose = () => {
        this.setState({ confirmBeforeClear: false });
    }
    /* istanbul ignore next */
    onChange = (e, id, type, currencylength) => {
        let arr = this.state.ownerInfo;
        let currency
        if (type === "currency") {
            var dotIndex = e.target.value.indexOf('.');
            if (dotIndex === 0 && e.target.value.length === 1) {
                currency = e.target.value.replace(/./g, '');
                return;
            }
            var beforeDecimal = parseInt(currencylength) - 2;
            currency = e.target.value.replace(/[^\d.]/g, '').replace(new RegExp(`(^[\\d]{${beforeDecimal}})[\\d]`, "g"), '$1').replace(/(\..*)\./g, '$1').replace(new RegExp("(\\.[\\d]{2}).", "g"), '$1');

            arr[id][e.target.name] = currency;
            this.setState({ ownerInfo: arr, percentage: currency });
            this.validateFund(arr, id);
        } if (type === "number") {
            var zeroIndex = e.target.value.indexOf('0');
            if (zeroIndex === 0) {
                e.target.value = e.target.value.substring(1);
            }
            e.target.value = e.target.value.replace(/\D/g, '');
            arr[id][e.target.name] = e.target.value;
            this.setState({ ownerInfo: arr, percentage: e.target.value });
            this.sendOnChange(arr);
            this.validatePerc(arr, id);
        }
        this.handleBlur(arr)
    }

    newErrMsg = ''; //this is used for fixing on blur defect members chackbox #SSP50 it4
/* istanbul ignore next */
    validatePerc = (arr, id) => {
        if (arr && arr.length > 0) {
            let perc = 0;
            let zeroCheck = false
            for (let i = 0; i < arr.length; i++) {
                let val = arr[i];
                let percentageOfOwnership = parseInt(val.percentageOfOwnership);
                perc = val.percentageOfOwnership ? perc + percentageOfOwnership : perc + 0;
                if (!val.percentageOfOwnership || percentageOfOwnership === 0) {
                    zeroCheck = true;
                    let error = this.props.validations.filter(v => v.validation === constants.zerPercCheck)[0]
                    //this.setState({ error:error.message,errorType:error.validation});
                    if (id === i) {
                        val.error = error.message;
                        val.errorType = error.validation
                    }
                } else {
                    val.error = "";
                    val.errorType = "";
                }
            }
            if (perc !== 100 && !zeroCheck) {
                let error = this.props.validations.filter(v => v.validation === constants.percCheck)[0]
                this.setState({ error: error.message, errorType: error.validation });
                this.newErrMsg = error.message;
            } else if (!zeroCheck) {
                this.setState({ error: "", errorType: "" })
                this.newErrMsg = '';
            }
        } else {
            let error = this.props.validations.filter(v => v.validation === constants.is_mand)[0]
            this.setState({ error: error.message, errorType: error.validation })
            this.newErrMsg = error.message;
        }
        this.setState({ ownerInfo: arr })
    }
/* istanbul ignore next */
    validateFund = (arr, id) => {
        if (arr && arr.length > 0) {
            for (let i = 0; i < arr.length; i++) {
                let val = arr[i];
                if (!val.fundValue) {
                    let error = this.props.validations.filter(v => v.validation === constants.IsNotEmpty)[0]
                    //this.setState({error: error.message, errorType:error.validation});
                    if (id === i) {
                        val.error = error.message;
                        val.errorType = error.validation
                    }
                } else {
                    val.error = "";
                    val.errorType = ""
                }
            }
            this.setState({ ownerInfo: arr })
        }
    }
    
    handleBlur = (arr) => {
        if (arr && arr.length > 0) {
            if (this.newErrMsg !== '') {
                this.setState({ error: this.newErrMsg });
            } else {
                this.setState({ error: "", errorType: "" });
            }
        } else {
            let error = this.props.validations.filter(v => v.validation === constants.is_mand)[0]
            this.setState({ error: error.message, errorType: error.validation })
        }
    }
    /* istanbul ignore next */
    handleOnBlur = (e, id, type) => {
        let arr = this.state.ownerInfo;
        if (type === "currency") {
            e.target.value = parseFloat(e.target.value).toFixed(2);
            var dotIndex = e.target.value && e.target.value.indexOf('.');
            if ((dotIndex === 0 && e.target.value !== 0) || (e.target.value === "NaN")) {
                e.target.value = "";
            }

            arr[id][e.target.name] = e.target.value;
            this.setState({ ownerInfo: arr, percentage: e.target.value });
            this.validateFund(arr, id);
        }
        if (type === "number") {
            var zeroIndex = e.target.value.indexOf('0');
            if (zeroIndex === 0) {
                e.target.value = e.target.value.substring(1);
            }
            e.target.value = e.target.value.replace(/\D/g, '')
            arr[id][e.target.name] = e.target.value;
            this.setState({ ownerInfo: arr, percentage: e.target.value });
            this.validatePerc(arr, id);
        }

    }
    
    sendOnChange = (arr) => {
        this.props.customControlOnChange(arr);
    };
    /* istanbul ignore next */
    static getDerivedStateFromProps(props, state) {
        let ownerInfo = props.ivalue
        let selected = [];
        let updatedList = [];
        let members = JSON.parse(JSON.stringify(props.members));
        if (members && members.length > 0) {
            let other = members.filter(s => s.personNameIndex == 0)
            if (other.length === 0 && props.type === "ownerPercentage") {
                members.push(
                    {
                        label: "Other",
                        personNameIndex: 0,
                        value: 0
                    })
            }
        }
        let fieldErr = false
        ownerInfo && ownerInfo.forEach(o => {
            if (o.memberDetails) {
                let memObj = {}
                let person = members.filter(m => m.personNameIndex === o.memberDetails.personNameIndex)
                if (person && person.length === 0) {
                    let removeMem = ownerInfo.findIndex(p => p.memberDetails && p.memberDetails.personNameIndex === o.memberDetails.personNameIndex)
                    if (removeMem >= 0) ownerInfo.splice(removeMem, 1)
                    props.customControlOnChange(ownerInfo,"","",true)
                } else {
                    memObj = {
                        label: person[0].label,
                        personNameIndex: o.memberDetails.personNameIndex,
                        value: o.memberDetails.personNameIndex,
                    }
                    o.memberDetails.personFullName = person[0].label
                    if (o.memberDetails.personFullName !== person[0].label) {
                        props.customControlOnChange(ownerInfo,"","",true)
                    }
                    if (props.type == "ownerPercentage") {
                        memObj["percentageOfOwnership"] = o.percentageOfOwnership
                    } else {
                        memObj["fundValue"] = o.fundValue
                    }
                    let errObj = props.validations.filter(v => v.validation === o.errorType)
                    if (errObj.length > 0) {
                        memObj["error"] = errObj[0].message
                        fieldErr = true;
                    }
                    selected.push(memObj);
                }


            }

        })

        if (selected.length > 0) {
            updatedList = selected
        } else {
            updatedList = state.selected
        }
        let compLevelError = state.error
        if (compLevelError) {
            let errObj = props.validations.filter(v => v.validation === state.errorType)
            if (errObj.length > 0) {
                compLevelError = errObj[0].message
            }

        }

        let error;
        if (!fieldErr) {
            error = props.errorMessage ? props.errorMessage : compLevelError;
        }
        
        return { selected: updatedList, ownerInfo: ownerInfo, error: error, datalist: members}
    }
     
    getLangSelectAll = () => {
        let langCode = Storage.getItem('defaultLangCode')
        switch (langCode) {
            case "en": return "Select all"
            case "es": return "Seleccionar todo"
            case "pt": return "Selecionar tudo"
            case "vi": return "Chọn tất cả"
            case "uk": return "Вибрати все"
            case "ru": return "Выбрать все"
            case "zh": return "全選"

            default: return "Select all"

        }
    }

    componentDidMount() {
        this.sendOnChange = debounce(this.sendOnChange, 1000);
        let selectedData = [];
        if(this.props.members && this.props.members.length === 1 && this.props.type !== "ownerPercentage") {
            let updatedList = [];
            let mem = {
                memberDetails: {
                    personFullName: this.props.members[0].label,
                    personNameIndex: this.props.members[0].personNameIndex
                },

            }
            if(this.props.ivalue){
                let member = this.props.ivalue
              mem["fundValue"] =  member[0] && member[0].fundValue ? parseFloat(member[0].fundValue).toFixed(2) : ""
            }
            updatedList.push(mem)
            this.props.customControlOnChange(updatedList,"","",true)

            let memObj = {
                label: this.props.members[0].label,
                personNameIndex: this.props.members[0].personNameIndex,
                value: this.props.members[0].personNameIndex,
            }
            selectedData.push(memObj);          
            this.setState({isDisabled : true, selected: selectedData});
            
        }
    }
    render() {
        var templateContent = getLangCdTxtJson();
        const { label, placeholder, required, type, customAttributes, caption } = this.props;

        return (
            <FormGroup>
                <div>
                    <FormLabel  className={this.state.error ? "checkboxGroupErrorLabel" : null}>{caption} {required && caption != '' ? (<span style={{ color: "#c92500" }}>&nbsp;*</span>) : ""}</FormLabel>
                    {/* <MultiSelect
                        className={this.state.error ? "checkboxGroupError" : null}
                        options={this.state.datalist}
                        value={this.state.selected}
                        showCheckbox={false}
                        onChange={e => this.handleOnChange(e, type)}
                        valueRenderer={this.customValueRenderer}
                        disabled={this.state.isDisabled}
                        disableSearch={true}
                        closeOnSelect={true}
                        hasSelectAll={false}
                        overrideStrings={
                            required && label == '' ?
                                { "selectSomeItems": <span>{placeholder}<span style={{ color: "#c92500" }}>&nbsp;*</span></span>, selectAll: this.getLangSelectAll(), } :
                                { "selectSomeItems": <span>{placeholder}</span>, selectAll: this.getLangSelectAll() }

                        }
                    /> */}
                    <MultiSelectCheckboxGroup
                        className={this.state.error ? "checkboxGroupError" : null}
                        options={this.state.datalist}
                        value={this.state.selected}
                        closeMenuOnSelect={true}
                        onChange={/* istanbul ignore next */e => this.handleOnChange(e, type)}
                        onBlur={/* istanbul ignore next */e => this.handleBlur(this.state.selected)}
                        selectAll={this.getLangSelectAll}
                        classNamePrefix={'new-checkbox-group'}
                        isSearchable={false}
                        showSelectAll={false}
                        isDisabled={this.state.isDisabled}
                        openOnClick={true}
                        placeholder={required && label == '' ?
                            <span>{placeholder}<span style={{ color: "#c92500" }}>&nbsp;*</span></span> :
                            <span>{placeholder}</span>}
                    />
                </div>
                <div class="row">
                    {this.state.selected.map((mem, id) => {
                        return (customAttributes && customAttributes.map((attr, aid) => {
                            var customId = Math.floor(Math.random() * 100) + 1;
                            return (<div className="dynamic-custcc-mrgn col-md-6">
                                {attr.label && attr.symbol ?
                                    <Grid container alignItems="flex-end" style={{ marginLeft: "2%" }}>
                                        <Grid item className="percentageAlignment">
                                            {attr.symbolName === "percentage" ? "%" : attr.symbolName === "dollar" ? "$" : ""}
                                        </Grid>
                                        <Grid item style={{ width: "98%" }}>
                                            <FormControl>
                                                {attr.caption ? <FormLabel>{attr.caption}</FormLabel> : null}

                                                <InputLabel htmlFor={aid + customId} error={mem.error ? true : null}>{attr.label}{attr.symbolName === "percentage" ? <span style={{ color: "#c92500" }}>&nbsp;*</span> : null}</InputLabel>
                                                <Input
                                                    name={attr.value}
                                                    inputProps={{ maxLength: attr.maxLength }}
                                                    id={aid + customId}
                                                    error={mem.error ? true : null}
                                                    disabled={attr.disable}
                                                    autoComplete="off"
                                                    value={mem[attr.value]}
                                                    className={this.props.style == 'cursive-text-field' ? 'cursive-text-field' : null}
                                                    onChange={/* istanbul ignore next */e => this.onChange(e, id, attr.type, attr.currencylength)}
                                                    onBlur={/* istanbul ignore next */e => this.handleOnBlur(e, id, attr.type, attr.currencylength)}
                                                />


                                            </FormControl>

                                        </Grid>
                                        {mem.error ?
                                            <div className="errormessageclass dollaramt">
                                                <span style={{ color: "#c92500", fontSize: "0.75rem" }}>
                                                    {mem.error}
                                                </span>
                                                <span style={{ float: "right" }}>
                                                    <img src="/src/resources/images/error_icon.png" alt={''} />
                                                </span>
                                            </div>
                                            : null}
                                    </Grid>

                                    :
                                    <FormControl>
                                        <FormLabel className="ownerLabel">{mem[attr.value]}</FormLabel>
                                    </FormControl>
                                }
                            </div>)

                        }))

                    })}
                </div>
                {this.state.confirmBeforeClear ? <CustomModal
                    paragraph=""
                    title={templateContent.customOwnrHeader}
                    onHide={/* istanbul ignore next */() => this.modalClose()}
                    onModalButtonClick={/* istanbul ignore next */(e) => this.changeMember()}
                    primaryButton={{
                        id: '',
                        href: '#',
                        text: templateContent.yes_txt,
                        target: '_blank',

                    }}
                    customSecondaryButton={true}
                    show={this.state.confirmBeforeClear}
                    secondaryButton={{
                        id: '',
                        href: '#',
                        text: templateContent.no_txt,
                        target: '_blank'
                    }}
                    onSecondaryButtonClick={/* istanbul ignore next */() => this.modalClose()}
                    closeLink={{
                        image_url: "/src/resources/images/modal_close.png",
                        altText: "close",
                        title: ""
                    }}
                /> : ""}

                <div> {this.state.error ?
                    <div className="errormessageclass">
                        <span style={{ color: "#c92500", fontSize: "0.75rem" }}>
                            {this.state.error}
                        </span>
                        <span style={{ float: "right" }}>
                            <img src="/src/resources/images/error_icon.png" alt={''} />
                        </span>
                    </div>
                    : null}</div>

            </FormGroup>

        );
    }
}

export default OwnerInformation;
