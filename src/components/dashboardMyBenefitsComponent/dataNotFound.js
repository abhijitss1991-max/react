/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 */
import React, { Component } from "react";
import { Container, Alert } from "react-bootstrap";
import "./dashboardMyBenefits.less";

const DataNotFound = (props) => {
  return (
    <Container className={`${props.style} no-data-block`}>
      <Alert variant={props.variant}>{props.text}</Alert>
    </Container>
  );
};

export default DataNotFound;