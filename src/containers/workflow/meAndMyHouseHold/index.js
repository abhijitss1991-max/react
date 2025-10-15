import React from 'react';
import { connect } from 'react-redux';

import { fetchData } from '../../../actions/workflow/meAndMyHouseHold';

class MeAndMyHousehold extends React.Component {
	constructor(props){
		super(props);
		this.state = {

		};
	}

	componentDidMount() {

	}
	/*
    render() {
        const data = this.props.workflow_meAndMyHouseholdReducer; //will come from main reducer

        return (

        )
    }
    */
}

const mapStateToProps = (state) => {
	return{
		workflow_meAndMyHousehold: state.workflow_meAndMyHousehold
	};
};

const mapDispatchToProps = (dispatch) => {
	return{
		fetchData: (state) => {
			dispatch(fetchData(state));
		}
	};
};

export default connect(mapStateToProps, mapDispatchToProps)(MeAndMyHousehold)
;
