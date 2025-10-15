/*
 * This component is used to render
 * content of dashboard inbox Notifications.
 */

import React from "react";
import { withRouter } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import DashboardInboxNotificationContent from '../dashboardInboxNotificationContent/dashboardInboxNotificationContent';
import {stringToDate} from '../dashboardMyBenefitsComponent/myBenefitUtil'
import './dashboardNotificationsInbox.less';

class DashboardNotificationsInbox extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            backToInbox:false,
            scanDoc:null
        }
    }



    /**
     * function name: convertDate
     * functionality: conver date to specific format
     * @param {*} recDate : Notification received date from service
     * @returns returns date time in mm/dd/yyyy hh:ss AM/PM format
     */
    convertDate = (recDate) => {
        var newDate = stringToDate(recDate);

        var sMonth = this.padValue(newDate.monthFromDate);
        var sDay = this.padValue(newDate.dayFromDate);
        var sYear = newDate.yearFromDate;
        var sHours = newDate.hoursFromDat;
        var sMinute = this.padValue(newDate.minuteFromDate);
        var sAMPM = 'AM';

        var isHourCheck = parseInt(sHours);

        if(isHourCheck > 12){
            sAMPM = 'PM';
            sHours = isHourCheck - 12;
        }else if(isHourCheck === 0){
            sHours = '12';
        }

        sHours = this.padValue(sHours);

        return `${sMonth}/${sDay}/${sYear} ${sHours}:${sMinute} ${sAMPM}`;

    }

    padValue = (val) => {
        return (val < 10) ? `0${val}` : val;
    }

    //for navigating to back page
    navigateBack(){
       this.setState({backToInbox: true})
    }
    render() {
        if(this.state.backToInbox){
            return <DashboardInboxNotificationContent backToInbox={false} clearId={true} langCode={this.props.langCode}/>
        }else{
        return (
            <Container className="notifications-inbox">
                <Row>
                <Col sm={12}>
                    <div className="form_details">
                        <span className="category_inbox">
                            {this.props.notificationData && this.props.notificationData.category}
                        </span>
                        <span className="attachment_icon">
                            {this.props.notificationData && this.props.notificationData.attachments && 
                            this.props.notificationData.attachments.length > 0 && this.props.notificationData.attachments[0].fileName ? 
                            <a onClick={() => this.props.handelAttachment()} href="javascript:void(0)" >
                                <img src={this.props.jsonData && this.props.jsonData.content 
                                    && this.props.jsonData.content.sections[0].content.attachmentIcon} width="30px" height="30px" alt={'attachment-icon'} />
                            </a> : ""}{' '}
                            
                        </span>
                    </div>
                    <div className="form_details">
                    <span className="from_sender">{this.props.jsonData && this.props.jsonData.content 
                        && this.props.jsonData.content.sections[0].content.fromText}&nbsp;:&nbsp;</span>
                        <span className="from_sender">
                            {this.props.notificationData && this.props.notificationData.sender}<br/>
                            {this.props.recieveDate && this.convertDate(this.props.recieveDate)}
                        </span>
                    </div>
                    {/* <div className="form_details">
                        <span className="from_sender">
                            {this.props.notificationData && this.props.notificationData.sender}</span>
                    </div> */}
                    <div>
                        <span className="re_subject">{this.props.jsonData && this.props.jsonData.content 
                            && this.props.jsonData.content.sections[0].content.reText}&nbsp;:&nbsp;
                            </span>
                            <span className="re_subject">
                            {this.props.notificationData && this.props.notificationData.subject}</span><br /><br />
                        <p>{this.props.notificationData && this.props.notificationData.body}</p>
                    </div>   
                    </Col>
                    <Col sm={12} className="btn_section">
                        <Button className="inbox-noti" onClick={() => this.navigateBack()}>
                            {this.props.jsonData && this.props.jsonData.content && this.props.jsonData.content.sections[0].content.buttonText}
                        </Button>
                    </Col>
                </Row>
            </Container>
        );
        }
    }
};

export default withRouter(DashboardNotificationsInbox);