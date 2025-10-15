import React from 'react';
import CustomModal from './components/modal/customModal';
import { logErrorService } from "./errorNodeLogService";



export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
        this.handleClose = this.handleClose.bind(this);
    }



    handleClose() {
        this.setState({ hasError: false });
       // this.props.history.push('/logout');
    }




    componentDidCatch(error, errorInfo) {
		let err = error.toString()
        logErrorService(err);
        this.setState({ hasError: true });

    }



    render() {
        if (this.state.hasError) {
          /*  return (<CustomModal
                title={"You have LoggedIn to another session, you will be Loggedout here"}
                paragraph=""
                show={this.state.hasError}
                onHide={this.handleClose}
                onModalButtonClick={this.handleClose}
                primaryButton={{
                    id: '',
                    href: '#',
                    text: "OK",
                    target: '_blank'
                  }}
            />);*/
			
			return <h1> Something went wrong</h1>;
        }
        return this.props.children;
    }
}