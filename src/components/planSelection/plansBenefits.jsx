import React, {useState, useEffect} from 'react';
import {  useSelector, useDispatch } from "react-redux";
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';

const plansBenefits = (props) => {   
    const [isBack, setIsBack] = useState(false); 
    const [isStoreCheckedBenifits, setIsStoreCheckedBenifits] = useState('');
    const [isCheckedBenifits, setIsCheckedBenifits] = useState(new Map());
    const selectedBenefitsStoreID  = useSelector(state => state.planSelectionReducer.storeBenefitID);
    	/* istanbul ignore next */
    const handleChange = (event) => {   
        event.persist();
        setIsCheckedBenifits(isCheckedBenifits => isCheckedBenifits.set(event.target.name, event.target.checked));
        props.getBenifits([event.target.name, event.target.checked],  selectedBenefitsStoreID && selectedBenefitsStoreID.storeBenefitID);
    }
    
    return(
        <div>           
            <div className="col-lg-12 custom-checkbox-planandprovider "> 
            {props.Benefits && props.Benefits.map((benefit) => 
                    <div className="col-lg-3 col-md-6" key={`benefit-${benefit.id}`}  id={`benefit-${benefit.id}`}>
                        <FormGroup aria-label={benefit.text}>
                            <FormControlLabel
                                control={<Checkbox color="primary" />}
                                label={benefit.text}
                                type="checkbox"
                                name={benefit.id} 
                                checked={props.storeSelectedPlans && props.storeSelectedPlans.indexOf(benefit.id) !== -1  ? true : false}
                                onChange={handleChange}
                                id={`custom-check-member-${benefit.id || ''}`}
                                value={benefit.id}
                                className="custom-benefits-checkbox"
                                // checked={}
                                // onChange={onChange(id)}
                            />
                        </FormGroup>
                    </div>
                )} 
            </div>
        </div>
    )
}
export default plansBenefits;