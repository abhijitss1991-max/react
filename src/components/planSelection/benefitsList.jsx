import React from 'react';
import './planCard.css';
import './rating.css';
import RatingComponent from './rating';

import ReactHtmlParser from 'html-react-parser';
 
const benefitsList = (props) => {
    const classNamecreate  = (name) => {
        let  result = '';
        if (name !== undefined){
         result = name.replace(/\s/g, "");
        }
        return result;
    }
    const descriptionContent = (name) => {
        let text = '';
        if (name !== undefined){
            text = ReactHtmlParser(name);
        }
        return text;
    }
    
    return(
        <>
        {props.benifitProps.map((benefitsItems) =>            
            <div className="custom-description-section">
                <div className={classNamecreate(benefitsItems.name)} >
                    <div className="custom-accordion-third-description-section">
                        <p className="benefitsTitle">{benefitsItems.name}</p>
                        <div className="custom-rating-section">                           
                                <p className="custom-rating-start">
                                    {benefitsItems.Rating !== undefined ? 
                                    <span className="rating-content">{parseFloat(benefitsItems.Rating).toFixed(1)}</span> : ""}
                                    {benefitsItems.Rating !== undefined ? 
                                    <RatingComponent Rate={benefitsItems.Rating} /> 
                                    : ""}
                                </p>
                        </div>
                        <div className="custom-four-description-content">
                        <div className="custom-card-html-content">{descriptionContent(benefitsItems.Description)}</div>
                        </div>
                    </div>
                </div>
            </div>        
        
        )}        
        </>
    )
}


export default benefitsList;