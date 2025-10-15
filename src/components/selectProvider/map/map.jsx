import React , { useState, useCallback } from 'react'
import { GoogleMap, LoadScript,InfoWindow, Marker, useJsApiLoader } from '@react-google-maps/api';
import './style.css'
import { Button } from 'react-bootstrap';
import CONFIG from "../../../config/index";

const containerStyle = {
  width: '',
  height: '482px'
};

 /* const center = {
  lat: 40.66,
  lng: -74.31
};  */



function map(props) {
  const [activeMarker, setActiveMarker] = useState(null);
  const [mapCenter, setMapCenter] = useState(props.latLngCenter);
  const [map, setMap] = useState(null)
  const { isLoaded } = useJsApiLoader({
    
    //googleMapsApiKey: ""
    googleMapsApiKey : CONFIG.mapApiKey
  })
/* istanbul ignore next */
  const onLoad = React.useCallback(function callback(map) {
    /* const bounds = new window.google.maps.LatLngBounds();
    map.fitBounds(bounds);
    setMap(map) */
  }, [])
/* istanbul ignore next */
  const onUnmount = useCallback(function callback(map) {
    setMap(null)
  }, [])
  /* istanbul ignore next */
  const handleActiveMarker = (marker) => {
    if (marker === activeMarker) {
      return;
    }

    setActiveMarker(marker);
    
  };
/* istanbul ignore next */
  const saveProvider=(providerId)=> {
    //alert("Provider saved");
    props.getTheStateOfMarker(providerId);
  }
 
/* istanbul ignore next */
  return isLoaded ? (
    /* <LoadScript
      googleMapsApiKey = {CONFIG.mapApiKey}
      // googleMapsApiKey = ''
    > */
    
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={mapCenter}
        zoom={props.mapZoomSize}
        onUnmount={onUnmount}
        options={{draggable: false, zoomControl: false, scrollwheel: false, disableDoubleClickZoom: true, fullscreenControl: false, screenViewControl: false, mapTypeControl: false, streetViewControl: false}}
        id='provider-map-container'
      >
        {props.markers.map(({ providerNPI, providerName, position, speciality,providerHospital, providerId, PlanDetails }) => (
        position.lat !== "" ?
        
        <Marker
          key={providerId}
          position={position}
          onClick={() => handleActiveMarker(providerId)}
          onMouseOver={() => props.getTheStateOfMarker(providerId)}
          onMouseOut = {() => props.getTheStateOfMarker(0)}

        >
          {activeMarker === providerId ? (
            <InfoWindow  onCloseClick={() => setActiveMarker(null)}>
              <div>
                <div>
                  <p><strong>{providerName} {speciality[0] !== ""? "|" : null} {speciality[0]} </strong></p>
                  <p>{providerHospital.NameOfCenter}</p>
                  <p>{`${providerHospital.AddressLine1}, 
                    ${providerHospital.City}`}</p>
                    <p>{`${providerHospital.State}, 
                    ${providerHospital.ZipCode}`}</p>
              </div>
              <div style={{textAlign: "center"}}><Button className='btn-dark small px-3 py-1 select-btn  ripple' onClick={()=>props.setSelectedMarker(providerId, providerName, providerNPI, PlanDetails)}>
                        Select
                    </Button></div></div>
            </InfoWindow>
          ) : null}
        </Marker>
        :null
      ))}
      </GoogleMap>
    //</LoadScript>
  ): <></>
}

export default React.memo(map)