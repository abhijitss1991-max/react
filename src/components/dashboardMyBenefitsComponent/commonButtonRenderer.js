/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inifinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 * This component renders the Button/Buttons as a prop
 * buttonData : [{...data1},{...data2}] OR {...data}
 * onClickHandler : {prop event}
 */
import React from "react";
import { Button } from "react-bootstrap";

const CommonButtonRenderer = props => {
 return props && props.buttonData && Array.isArray(props.buttonData) ? (
    props.buttonData.map((btn, index) => {
      return (
        <Button
          onClick={/* istanbul ignore next */e =>
            props.onClickHandler(btn.target, btn.ref ? btn.ref : btn.name)
          }
          className={`${btn.className ? btn.className : ""} ripple`}
          disabled={(btn.name === "printThisPage") ? props.isDisabled : btn.isDisabled}
          key={btn.text + index}
        >
          {btn.text || ""}
        </Button>
      );
    })
  ) : (
    <Button
      onClick={/* istanbul ignore next */e =>
        props.onClickHandler(
          props.buttonData.target,
          props.buttonData.ref ? props.buttonData.ref : {}
        )
      }
      className={
        props &&
        props.buttonData &&
        `${props.buttonData.className ? props.buttonData.className : ""} ripple`
      }
      disabled={props && props.isDisabled ? (props.isDisabled ): (props && props.buttonData && props.buttonData.isDisabled)}
    >
      {props && props.buttonData && props.buttonData.text
        ? props.buttonData.text
        : ""}
    </Button>
  );
};

export default CommonButtonRenderer;
