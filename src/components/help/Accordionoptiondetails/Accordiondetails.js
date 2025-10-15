import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import ReactHtmlParser from 'html-react-parser';


const Accordionoptiondetails = props => {
  const [backToGlosary, setBackToGlosary] = useState(false);

  useEffect(()=>{
    window.scrollTo(0, 0);
    showBackToGlosary();
  },[])

  function renderText(data) {
    window.scrollTo(0, 0);
    return (
      <React.Fragment>
        <p>{ReactHtmlParser(data.text)}</p>
      </React.Fragment>
    );
  }

  const showBackToGlosary = () => {
    let mainId = props.content.id.split('.')[0];
    //console.log(mainId);
    if(mainId === '106'){
      setBackToGlosary(true);
    }else{
      setBackToGlosary(false);
    }
  }

  function renderTable(data) {
    return (
      <div className="accordiontable">
        <center>
          <Table border="1" className="helpTable" >
            <th colSpan="2" color=""><center>{data.table.mainHeadline}</center></th>
            {
              data.table.tablevalues.map(value => {
                return (
                  <tr>
                    <td>{value.rowheader === 'img' ? <img src={value.imgUrl} style={{ height: `${value.imgHeight}px`, width: 'auto' }} /> : ReactHtmlParser(value.rowheader)}</td>
                    {value.rowvalue ? <td>{ReactHtmlParser(value.rowvalue)}</td> : ''}
                  </tr>
                )
              }

              )
            }

          </Table>
        </center>
      </div>
    );
  }

  return (
    <div>
      <div className="accordionoptionheader">
        <b>{props.content.name}</b>
      </div>
      {props.content.details && props.content.details.map(comp => {
        return (
          <div>
            {(comp.text && renderText(comp)) ||
              (comp.table && renderTable(comp))}
          </div>
        );
      })}
      {backToGlosary ? <div className='backToGlossary'><a href="javascript:void(0)" onClick={props.backToGlosaryClick}>{'< Back to Glossary Index'}</a></div> : ''}
    </div>
  );
};

export default Accordionoptiondetails;
