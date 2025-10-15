import React from 'react';
import './planCard.css';
import './rating.css';
import RatingComponent from './rating';

import ReactHtmlParser from 'html-react-parser';
 
const selectedBenefits = (props) => {
    
    const descriptionContent = (name) => {
        let text = '';
        if (name !== undefined){
            text = ReactHtmlParser(name);
        }
        return text;
    }
    const classNamecreate  = (name) => {
        let  result = name.replace(/\s/g, "");
        return result;
    }
    
    return(
        <>        
        {props.selectedBenifitProps.map((benefitsItems) =>            
            <div className="custom-description-section">
                <div className = {classNamecreate(benefitsItems.name)} >
                    <div className="custom-selected-plan-description-section">
                        <h3>{benefitsItems.name}</h3>
                        <div className="custom-rating-section">                           
                                <p className="custom-rating-start">
                                    <span className="rating-content">{parseFloat(benefitsItems.Rating).toFixed(1)}</span>
                                    <RatingComponent Rate={benefitsItems.Rating} />
                                </p>
                        </div>
                        <div className="custom-benefits-description-content">
                        <div className="custom-card-html-content">{descriptionContent(benefitsItems.Description)}</div>
                        </div>
                    </div>
                </div>
            </div>        
        
        )}        
        </>
    )
}


export default selectedBenefits;