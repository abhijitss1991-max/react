import React from "react";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AddCircle from "@material-ui/icons/AddCircle";
import { RemoveCircle } from "@material-ui/icons";
import { useEffect } from "react";
// import Aboutthesesite from "../jsonmodules/enaboutthisSite";
// import AboutApplicationProcess from "../jsonmodules/enaboutapplication";
// import Managemyaccount from "../jsonmodules/enmanageaccount";
// import Glossary from "../jsonmodules/enGlossary";

import "../../../components/componentStyle.css";
import "./AccordionHelp.less";

const GlossaryAccordion = props => {
  const [expanded, setExpanded] = React.useState(false);
  const [clicked, setClicked] = React.useState(false);
  const [defaultexpand, setdefaultexpand] = React.useState(true);
  const [Accordioncontent, setAccordioncontent] = React.useState(null);
  const [accordionId, setAccordionId] = React.useState(null);

  useEffect(() => {
    
    window.scrollTo(0, 0);
    for(var i=0; i<=props.accordionContent.length-1; i++){
      if(props.accordionContent[i].pageId && 
        props.accordionContent[i].pageId.toString() === props.content.id.toString()){
        props.onheadlinechange(props.accordionContent[i].headline);
        setAccordioncontent(props.accordionContent[i]);
        if(props.content.tileVal && props.content.tileVal !== ''){
          props.accordionContent[i].accordions.fields.forEach(f => {
            if(f.value == props.content.tileVal){
              setClicked(f.id);
              setAccordionId(f.id)
            }
          });
        }else if(props.content.linkId){
          props.accordionContent[i].accordions.fields.forEach(f => {
            if(f.id == props.content.linkId){
              setClicked(f.id);
              setAccordionId(f.id)
            }
          });
        }else{
          setClicked(props.accordionContent[i].accordions.fields[0].id)
        }
        if(accordionId){
          //console.log(document.getElementById(accordionId).parentElement);
          document.getElementById(accordionId).scrollIntoView(true);
          window.scrollBy(0, -104);
        }
        break;        
      }else{
        props.onheadlinechange(props.accordionContent[1].headline);
        setAccordioncontent(props.accordionContent[1]);
        setClicked(props.accordionContent[1].accordions.fields[0].id)

      }
    }

  },[props.content, accordionId]);

  const handleClick = currentAccordion => (event, isExpanded) => {
    //console.log(currentAccordion);
    setExpanded(isExpanded ? currentAccordion : false);
  };

  const handleIconClick = index => {
    if (clicked === index) {
      return setClicked(null);
    }
    setClicked(index);
  };

  return (
    <div>
      {Accordioncontent && Accordioncontent.accordions.fields.map((f, i) => (
        <div className="accordionSpace">
          <Accordion
            square
            className="accordion_bg"
            id={f.id}
            key={f.id}
            expanded={ clicked === f.id ? true : ''}
            //defaultExpanded={clicked === f.id ? true : false}
            onChange={() => handleClick(f.id)}
          >
            <AccordionSummary
              className="accordionHeader"
              aria-controls="panel1a-content"
              id="panel1a-header"
              onClick={() => handleIconClick(f.id)}
              expandIcon={
                clicked === f.id ? (
                  <RemoveCircle style={{ fill: "black" }} />
                ) : (
                  <AddCircle style={{ fill: "black" }} />
                )
              }
            >
              {" "}
              {f.name}
            </AccordionSummary>
            <div>
              <AccordionDetails className="accordionContent">
                {f.subFields.map(sub => (
                  <div id={sub.id} className="flex-container">
                    <div className="grid-item">
                      <u>
                        {" "}
                        <p className="linkCursor" role="link" tabIndex="0" 
                        onClick={()=>{props.onAcccordionoptionclick(sub)}}
                        onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? props.onAcccordionoptionclick(sub) : null}}>
                          {sub.name}
                          <br />
                        </p>
                      </u>
                    </div>
                  </div>
                ))}
              </AccordionDetails>
            </div>
          </Accordion>
        </div>
      ))}
    </div>
  );
};

export default GlossaryAccordion;
