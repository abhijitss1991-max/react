import React from "react";
import htmlToReact from "html-to-react";
import { Container, Row, Col } from "react-bootstrap";
import './LoggedInTiles.less'

const LoggedInTile = (props) => {
    //console.log(props.content);
    return (
        <div className="row no-gutters logged-in-tiles">
            {props.content.items.map(item => (
                <div className="col-12 col-md-3 col-lg-4 justify-content-center text-center">
                    <button className='tile-btn' onClick={()=>props.ontileclick(item)}>
                        {item.text}
                    </button>
                </div>
            ))}

        </div>
    )
}

export default LoggedInTile