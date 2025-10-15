import React, { Component } from 'react';
import { connect } from 'react-redux';
import Map from './map';
import ProviderTiles from './providertiles';
import PaginationMap from '../paginationMap'
import {storeSelectedProviderData} from '../../../actions/selectProvider/selectProviderActions'
import { bindActionCreators } from 'redux';

class googlemap extends Component {
  constructor(props) {
    super(props);
    //This json will fetch from service so added this in the file itself
    this.state = {
      pageCount: 1,
      markers: [],
      allMarkers:[],
      currentPageNo:1,
      pageCountToShow:5,
    };
    this.getTheStateOfMarker = this.getTheStateOfMarker.bind(this)
    this.callPagination = this.callPagination.bind(this)
  }

  componentDidMount(){

    if(this.props.selectProviderServiceData !== undefined){
      
      this.setState({ pageCount: Math.ceil((this.props.selectProviderServiceData.length)/this.state.pageCountToShow)});
      this.setState({allMarkers:this.props.selectProviderServiceData})
      this.sortByDistance(this.props.selectProviderServiceData)
      
    }
    
      if(this.props.selectedProviderData.data !== undefined) {
        this.setState({ selectedMarkerId: this.props.selectedProviderData.data.providerId})
      }
  }
  /* istanbul ignore next */
  getTheStateOfMarker = (id) => {
    this.setState({ markerId: id })
  }
  /* istanbul ignore next */
  setSelectedMarker = (id, providerName, providerNPI, PlanDetails) => {
    this.props.storeSelectedProviderData({npi:providerNPI, providerName:providerName, providerId:id, PlanDetails:PlanDetails})
    this.setState({ selectedMarkerId: id })
    this.props.saveSelectedProviderData(id,providerName, providerNPI)
  }


  callPagination = (pageNumber,providerData) => {
    providerData === undefined ? providerData = this.state.allMarkers : this.setState({allMarkers:providerData
    });
    this.setState({currentPageNo:pageNumber})
    const trimStart = (pageNumber - 1) * this.state.pageCountToShow;
    const trimEnd = trimStart + this.state.pageCountToShow; 
    let providerSelectDataArray = providerData.slice(trimStart, trimEnd);

    this.setState({markers:providerSelectDataArray})
    window.scroll(1050,1050);
  }



  // An optimized version of Bubble Sort
  /* istanbul ignore next */
  sortByDistance = (providerDetails) => {
    
    //let allProviderData = providerDetails.providerDetails && providerDetails.providerDetails;
    let allProviderData = providerDetails && providerDetails;
    //let allProviderData = [64, 34, 25, 12, 22, 11, 90]
    if (allProviderData != undefined) {
      
      allProviderData.sort(function (a, b) {
        if (parseFloat(a.providerHospital.Distance) < parseFloat(b.providerHospital.Distance)) {
          return -1;
        }
        if (parseFloat(a.providerHospital.Distance) > parseFloat(b.providerHospital.Distance)) {
          return 1;
        }
        return 0;
      })
     // this.setState({markers: allProviderData})
     //console.log("allProviderData", allProviderData);
      this.callPagination(1, allProviderData)
    }
  }
/* istanbul ignore next */
  sortByLastName = (providerDetails) => {

    let allProviderData = providerDetails && providerDetails;
    if (allProviderData != undefined) {

      allProviderData.sort(function (a, b) {
        let firstProvider = a.providerName.split(' ');
        let secondProvider = b.providerName.split(' ');
        if (firstProvider[1] < secondProvider[1]) {
          return -1;
        }
        if (firstProvider[1] > secondProvider[1]) {
          return 1;
        }
        return 0;
      })

      //this.setState({markers: allProviderData})
      this.callPagination(1, allProviderData)
     
    }


  }

  render() {

    return (

      <div>
        <div className="mb-3 mb-lg-0 d-flex col-lg-12 custom-benefit-title-section custom-title-section map-fill">
          <div className="col-md-6 " style={{ paddingLeft: '0px' }}><p className="headline">{this.props.selectProviderLabelData && this.props.selectProviderLabelData.selectProvider
            && this.props.selectProviderLabelData.selectProvider.content.sectionText &&
            this.props.selectProviderLabelData.selectProvider.content.sectionText.sectionThree.defaultValue}</p></div>
          <div className="col-md-6  text-right map-text"><p className="headline">{this.props.selectProviderLabelData && this.props.selectProviderLabelData.selectProvider
            && this.props.selectProviderLabelData.selectProvider.content.sectionText &&
            this.props.selectProviderLabelData.selectProvider.content.sectionText.sectionTwo.sortBy.primaryText} : <span className = "distance-lastname"> <a role="button" onClick={/* istanbul ignore next */()=>this.sortByDistance(this.props.selectProviderServiceData && this.props.selectProviderServiceData)}>{this.props.selectProviderLabelData && this.props.selectProviderLabelData.selectProvider
              && this.props.selectProviderLabelData.selectProvider.content.sectionText &&
              this.props.selectProviderLabelData.selectProvider.content.sectionText.sectionTwo.sortBy.distance}</a> | <a role="button" onClick={/* istanbul ignore next */()=> this.sortByLastName(this.props.selectProviderServiceData && this.props.selectProviderServiceData)}>{this.props.selectProviderLabelData && this.props.selectProviderLabelData.selectProvider
                && this.props.selectProviderLabelData.selectProvider.content.sectionText &&
                this.props.selectProviderLabelData.selectProvider.content.sectionText.sectionTwo.sortBy.lastName}</a></span></p></div>
        </div>
        <ProviderTiles
          markers={this.state.markers}
          markerId={this.state.markerId}
          getTheStateOfMarker={this.getTheStateOfMarker}
          setSelectedMarker={this.setSelectedMarker}
          selectedMarkerId={this.state.selectedMarkerId}
          selectProviderLabelData = {this.props.selectProviderLabelData}
          saveSelectedProviderData = {this.props.saveSelectedProviderData}
          latLngCenter = {this.props.latLngCenter}
          selectLabel = {this.props.selectProviderLabelData && this.props.selectProviderLabelData.label && this.props.selectProviderLabelData.label.select}
        >

        </ProviderTiles>
        <hr />
        <PaginationMap
          callPagination={this.callPagination}
          pageCount={this.state.pageCount}
          currentPageNo = {this.state.currentPageNo}
        />
      </div>

    );
  }
}

const mapStateToProps = state => {
  return {
    	//for plan selection
      selectedProviderData: state.selectProviderReducer.selectedProviderData,
  }
};

const mapDispatchToProps = (dispatch) => bindActionCreators(
  {
    storeSelectedProviderData
    
  },
  dispatch
);

export default connect(mapStateToProps, mapDispatchToProps)(googlemap)