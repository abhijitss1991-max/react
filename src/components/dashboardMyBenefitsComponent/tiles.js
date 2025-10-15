import React from "react";
import { Row, Card, Col } from "react-bootstrap";
import { convertDate } from "./myBenefitUtil";

const Tiles = props => {
  const { currentDueAmt, pastDueAmount, dueDate, referenceId } = props;
  const handleButtonCLick = caller => props.tileEventHandler(caller);

  const formatDecimal = value => {
    if(value === 0 || value){
      if(isNaN(value)){
        return value;
      }
      else {
        return parseFloat(value).toFixed(2);
      }
    }
    else return value;
  }

  const renderBox = () => {
    switch (props.type) {
      case "currentPayment":
        return (
          <div className="content-wrapper">
            <p className="box-label-head">{props.text}</p>
            <p className="box-label-value">
              {props.currency_prefix}
              {formatDecimal(currentDueAmt)}
            </p>
          </div>
        );
      case "dueDate":
        return (
          <div className="content-wrapper">
            <p className="box-label-head">{props.text}</p>
            <p className="box-label-value">{convertDate(dueDate)}</p>
          </div>
        );
      case "referenceId":
        return (
          <div className="content-wrapper">
            <p className="box-label-head">{props.text}</p>
            <p className="box-label-value">{referenceId}</p>
          </div>
      );
      case "paymentTotal":
        return (
          <div className="content-wrapper">
            <div className="box-subtext">
              <span className="payment-t1">{props.subtext_1}</span>
              <span>
                {props.currency_prefix}
                {formatDecimal(currentDueAmt)}
              </span>
            </div>
            <div className="box-subtext">
              <span>{props.subtext_2}</span>
              <span>
                {props.currency_prefix}
                {formatDecimal(pastDueAmount)}
              </span>
            </div>
            <div className="box-subtext totalamount">
              <span>{props.text}</span>
              <span className="total-pay">
                {props.currency_prefix}
                {formatDecimal(currentDueAmt + pastDueAmount)}
              </span>
            </div>
          </div>
        );
      case "payNow":
        return (
          <div className="content-outer-wrapper">
            <div className="content-inner-wrapper">
              {props.payNowButton && props.payNowButton.type == "button" ? (
                <button
                  className={`${props.payNowButton.className} ripple`}
                  disabled = {(currentDueAmt<=0) ?true:false}
                  onClick={(e) => handleButtonCLick("paynow")}
                >
                  {props.payNowButton.text}
                </button>
              ) : null}
            </div>
            <div className="static-content">
              <p className="box-label-value">{props.or && props.or.text}</p> 
            </div>
            <div className="content-inner-wrapper">
              <p className="box-label-label">{props.mailtoCheck.text}</p>
              <p className="box-label-value">{props.mailtoCheck.label}</p>
            </div>
          </div>
        );

      default:
        break;
    }
  };
  return <div className="tile-inner">{renderBox()}</div>;
};

export default Tiles;
