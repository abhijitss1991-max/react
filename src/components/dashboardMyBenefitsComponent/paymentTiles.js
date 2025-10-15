import React from "react";
import { Row, Card, Col } from "react-bootstrap";
import Tiles from "./tiles";
import "./dashboardMyBenefits.less";

const PaymentTiles = props => {
  const { currentDueAmt, currentPaymentTile, dueDate, pastDueAmount } = props;
  const paymentDetails = {currentDueAmt,dueDate,pastDueAmount}

  const tileEventHandlerForPayment = (caller) => props.buttonEventHandler({eventCaller:caller})
  
  return (
    <React.Fragment>
      <Card className="inner-card b-line">
        <Card.Header>
          <Card.Title className="text-left">
            {props && props.config && props.config.headerText}
          </Card.Title>
        </Card.Header>
        <Card.Body>
          <div className="tile">
            {currentPaymentTile &&  
              currentPaymentTile.map((item, key) => {
                return <Tiles {...item} {...paymentDetails} key={key} tileEventHandler = {tileEventHandlerForPayment} />
              })}
          </div>
        </Card.Body>
      </Card>
    </React.Fragment>
  );
};

export default PaymentTiles;
