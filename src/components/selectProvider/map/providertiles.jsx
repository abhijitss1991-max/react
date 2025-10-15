import React from 'react';
import './style.css'
import Map from './map';
import ProviderCard from '../providerCard.jsx';

function ProviderTiles(props) {
    
    return (
        <div>
            <div id="1" class="row provider-tile">
                <div class="col-lg-8 col-md-12 mb-4 mb-lg-3"><Map latLngCenter = {props.latLngCenter} getTheStateOfMarker={props.getTheStateOfMarker}  markers={props.markers} setSelectedMarker={props.setSelectedMarker} mapZoomSize = {props.selectProviderLabelData && props.selectProviderLabelData.selectProvider && props.selectProviderLabelData.selectProvider.config.mapZoomLevel}></Map></div>
               
                <div class="col-lg-4 mb-4 mb-lg-4">
                    {props.markers.map((marker, index) => (
                    index <= 1 ?
                    
                        <div className={props.markerId == marker.providerId || props.selectedMarkerId === marker.providerId ? "custom-single-cardChecked custom-single-card-margin" :"custom-provider-card custom-single-card-margin"}>
                            <ProviderCard 
                                marker = {marker} 
                                providerId = {marker.providerId} 
                                setSelectedMarker={props.setSelectedMarker}
                                selectedMarkerId={props.selectedMarkerId}
                                selectProviderLabelData = {props.selectProviderLabelData}
                                saveSelectedProviderData = {props.saveSelectedProviderData}
                                selectLabel = {props.selectLabel}
                                />
                        </div>
                        
                        :
                        ""
                    ))}
                </div>
            </div>
            <div id="2" class="row provider-tile">

                {props.markers.map((marker, index) => (
                index > 1 ?
                        <div class="col-lg-4 mb-0 mb-lg-0">
                           <div className={props.markerId == marker.providerId || props.selectedMarkerId === marker.providerId ? "custom-single-cardChecked custom-single-card-margin" :"custom-provider-card custom-single-card-margin"}>
                                <ProviderCard 
                                    marker = {marker} 
                                    providerId = {marker.providerId} 
                                    setSelectedMarker={props.setSelectedMarker}
                                    selectedMarkerId={props.selectedMarkerId}
                                    selectProviderLabelData = {props.selectProviderLabelData}
                                    selectLabel = {props.selectLabel}
                                    />
                            </div>
                        </div>
                    :
                    null
                ))}
                
            </div>
        </div>
    );
    
}

export default ProviderTiles;