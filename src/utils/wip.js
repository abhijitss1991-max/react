/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 */

import React from "react";
import { Row, Col, Container} from "react-bootstrap";

const WIP = props => {
    return (<Container>
    <Row>
      <Col className="imageContainer"><img src={props.image}/></Col>
    </Row>
    <Row>
      <Col className="messageForCunstruction">{props && props.text}</Col>
    </Row>
  </Container>)
}

export default WIP;