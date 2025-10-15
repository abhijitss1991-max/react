import React from 'react';
import './providerCard.css';
import './rating.css';
import RatingComponent from './rating';
import { Accordion, Card, Button } from 'react-bootstrap';
import { height } from '@material-ui/system';


const providerCard = (props) => {

    return (

        <div className="card" >
            {/* <div className="custom-compare-section ">
                <input type="checkbox" className="custom-control-input" id= {props.marker && props.marker.id} />
                <label className="custom-control-label" htmlFor= {props.marker && props.marker.id}  >
                    <span>Compare</span>
                </label>
            </div> */}
            <div className="custom-details">
                <div className="">
                    <strong>{props.marker && props.marker.providerName}{props.marker && props.marker.medicalDegree !== ""?", ":null}{ props.marker && props.marker.medicalDegree} {(props.marker && props.marker.providerName !== "" || props.marker && props.marker.medicalDegree !== "") && props.marker && props.marker.speciality[0] !== "" ? "|" : ""}  {props.marker && props.marker.speciality}</strong>
                    <div className="row mb-3">
                        <div className="col-md-12">
                            <div className="custom-rating-section">
                                <p className="custom-rating-start">
                                    <span className="rating-content">{props.marker && props.marker.rating !== "" ? props.marker && props.marker.rating : null}</span>
                                    {props.marker && props.marker.rating !== "" ?
                                        <RatingComponent Rate={props.marker && props.marker.rating} />
                                        : null}
                                </p>
                            </div>
                            <div className="custom-provider-experience">
                                {props.marker && props.marker.experience !== "" ? props.marker && props.marker.experience  + " Years of Experience" : null}
                            </div>
                            <div className="floatBottom">
                            <div className="custom-provider-name mb-2">
                                <strong>{props.marker && props.marker.providerHospital.AddressLine1 !== "" ? props.marker && props.marker.providerHospital.AddressLine1 : null}</strong>
                            </div>
                            <div className="custom-provider-experience">
                                {props.marker && props.marker.providerHospital.City !== "" ? props.marker && props.marker.providerHospital.City : null} {" "}
                                {props.marker && props.marker.providerHospital.ZipCode !== "" ? props.marker && props.marker.providerHospital.ZipCode : null} {" "}
                                {props.marker && props.marker.providerHospital.State !== "" ? props.marker && props.marker.providerHospital.State : null}
                            </div>
                            <div className="custom-provider-experience">
                                {props.marker && props.marker.providerHospital.HospitalPhone !== "" ? props.marker && props.marker.providerHospital.HospitalPhone : null}
                            </div>
                            <div className="custom-provider-experience">
                                {props.marker && props.marker.providerHospital.Distance !== null ? props.marker && props.marker.providerHospital.Distance : "0"} Miles
                            </div>
                            
                            <div className="custom-provider-otherdetails">
                                {props.marker && props.marker.accesptsNewPatients === "Y" ? "Accepting New Patients |" : ""} Other Language: {props.marker && props.marker.otherLanguages[0]}
                            </div>
                            </div>
                        </div>
                        <div className="d-flex justify-content-end w-100 provider-card-btn-block">
                        <button className={props.selectedMarkerId === props.providerId ? "provider-card-btn  mr-r-2 selectProvider activeProvider  " : "provider-card-btn mr-r-2 selectProvider"} onClick={/* istanbul ignore next */() => props.setSelectedMarker(props.providerId, props.marker && props.marker.providerName, props.marker && props.marker.providerNPI, props.marker && props.marker.PlanDetails)}>{props.selectLabel}</button>
                        </div> 
                         {/* <div className="col-md-5">
                            <button className={props.selectedMarkerId === props.providerId ? "btn btn-outline-dark selectProvider activeProvider" : "btn btn-outline-dark selectProvider"} onClick={() => props.setSelectedMarker(props.providerId, props.marker && props.marker.providerName, props.marker && props.marker.providerNPI)}>{props.selectLabel}</button>
                        </div> */} 
                    </div>



                </div>
            </div>

        </div>
    )
}


export default providerCard;