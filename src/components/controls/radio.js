import React from "react";
//import { FormLabel, ToggleButton, FormGroup } from "react-bootstrap";
import getValidationState from "./getValidationState";
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';
import Tooltip from '@material-ui/core/Tooltip';
import { makeStyles } from '@material-ui/core/styles';
import "../componentStyle.css";
import { renderReactParser } from "../../containers/wizard/customControl";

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
    padding:'10px'
  },
}));

/* istanbul ignore next */
function BootstrapTooltip(props) {
  const classes = useStylesBootstrap();

  return <Tooltip arrow style={{ cursor: "pointer" }} classes={classes} {...props} />;
}

export default class Input extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      error: ""
    }
  }
  /* istanbul ignore next */
  onChange = (value, id) => {
    this.props.input.onChange(value, id);
    var error = null;
    this.props && this.props.validations && this.props.validations.forEach((validateRule) => {

      if (validateRule.validation === 'IsMandatory') {
        if (value === "") {
          error = validateRule.message;
        }
      }
    });
    this.setState({
      error: error
    })
  };
  /* istanbul ignore next */
  onBlur = (e, id) => {
    this.props.input.onBlur(e, id);
    var error = null;
    this.props && this.props.validations && this.props.validations.forEach((validateRule) => {

      if (validateRule.validation === 'IsMandatory') {
        if (e.target.value === "") {
          error = validateRule.message;
        }
      }
    });
    this.setState({
      error: error
    })
  };
  
  render() {
    const { input, meta, label, options, id, ivalue, style, required, validations, currentStepIndex,tooltipRequired, errorMessage,disabled } = this.props;
    return (
      <FormControl>
        <FormLabel for={label.toString().replace(/\s+$/, '')} className="label-design cust-caption">
          {renderReactParser(label.toString().replace(/\s+$/, ''))}
          {required ? <span style={{ color: "#c92500" }}> *</span> : ""}
          {tooltipRequired && tooltipRequired.required ? (<BootstrapTooltip title={tooltipRequired.message} placement="bottom" enterTouchDelay={0}><img src="/src/resources/images/info_icon.png" alt="info"  style={{marginLeft: "10px"}}/></BootstrapTooltip>): null}
        </FormLabel>

        <RadioGroup row aria-label={label.toString().replace(/\s+$/, '')} name={label} validationState={getValidationState(meta)} >
          {
            options && options.map(({ value, title }, index) => (
              <FormControlLabel
                value={this.props.ivalue}
                control={<Radio color="primary" />}
                label={title}
                checked={String(value).toLowerCase() === (ivalue?String(ivalue).toLowerCase():null)}
                onChange={/* istanbul ignore next */() => this.onChange(value, id)}
                //onBlur={(e) => this.onBlur(e, id)}
                key={`${value}_${index}`}
                disabled={disabled ? disabled:false}   
                id={id}            
              />
            ))
          }
          {errorMessage ?
          <div className="errormessage-radio-class">
            <span className="error-text">
              {this.state.error === "" || this.state.error === null ? errorMessage : this.state.error}
            </span>
            <span className="error-icon">
              <img src="/src/resources/images/error_icon.png" alt={''} />
            </span>
          </div>
          : null }
        </RadioGroup>
      </FormControl>
    );
  };
}
