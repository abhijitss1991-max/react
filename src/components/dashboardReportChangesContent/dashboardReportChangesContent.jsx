/*
 * This component is used to render
 * content of dashboard inbox my documents.
 */

import React from 'react';
import { withRouter } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import PropTypes from 'prop-types';
import Storage from '../../utils/storage';

import './dashboardReportChangesContent.less';
import CustomModal from '../../components/modal/customModal';

class DashboardReportChangesContent extends React.Component {
	constructor(props) {
		super(props);
		this.modalButton = null;
		this.state={isPopupOpen: true, hasReportchangeLinkOpen: false}
	}

	onToggleDataModal = () => {
		this.setState({isPopupOpen: false});
	}
	handleClick = (reportLink, secondaryLink, name) => {
		/**
         * if and else for resource link disabling / enabling
         */
        if(name && this.props.isResourceLink === true && name === "resources"){
            return true;
        } else {
			if(this.props.hasOpenReportChangePopup === false){
				this.props.history.push({pathname: "/user/application-summary",state: {reportLink :reportLink}});
					Storage.setItem("secondaryLink", secondaryLink ? secondaryLink : null);
					Storage.setItem("retrievalType", "ReportAChange");
					/* start - this has been added to make trackingId as null(as this have to be save as a new application)
					for the first save call of report a change */ 
					Storage.removeItem("trackingId");
					/* end */
			} else {
				this.setState({hasReportchangeLinkOpen: true});
				if(!this.state.isPopupOpen)
				this.setState({isPopupOpen: true});
			}
		}
	}
	render() {
		return (
			<Container id={`${this.props.config.id}`} className="main-report-changes">
				<Row style={{"margin-left": "-28px","margin-right": "-27px"}}>
					{this.props.content.sections.map((section, i) => {
						return (
							< Col id={section.config.id}
								md={12} sm={12}
								key={`inbox-section-${section.config.id}-${i}`} >
								{section.content.paragraph ?
									<div className='uploadDocsIntro-paragraph' style={{ "border": "1px dashed #aaafb9", "padding": "30px", "text-align": "center" }}>
										{section.content.paragraph.text ?
											<React.Fragment>
												{
													this.props.htmlToReactParser.parse(
														section.content.paragraph.text
													)
												}
											</React.Fragment>
											: ''
										}
									</div> : ''
								}
								<br/>
								{this.props.hasOpenReportChangePopup === true ?  
									(<div className='uploadDocsIntro-paragraph' style={{ "border": "1px dashed #aaafb9", "padding": "30px", "text-align": "center" }}>
										{section.content.conditionalText.text ?
											<React.Fragment>
												{
													this.props.htmlToReactParser.parse(
														section.content.conditionalText.text
													)
												}
											</React.Fragment>
											: ''
										}
									</div>) : ''
								}
							</Col>
						);
					})}
				</Row>
				<br />
				<br />
				<Row>
					< Col id={this.props.content.sections[0].config.id}
						md={12} sm={12}
						key={`inbox-section-${this.props.content.sections[0].config.id}`} >
						{this.props.content.sections[0].content && this.props.content.sections[0].content.selectChangeType ?
							<div className='uploadDocsIntro-paragraph' style={{ "margin-left": "-10px" }}>
								{this.props.content.sections[0] && this.props.content.sections[0].content && this.props.content.sections[0].content.selectChangeType.text ?
									<React.Fragment>
										<p className="application-headline-text mb-0">{
											this.props.htmlToReactParser.parse(
												this.props.content.sections[0].content.selectChangeType.text
											)
										}</p>
									</React.Fragment>
									: ''
								}
							</div> : ''
						}
					</Col>
				</Row>
				<br />
				<Row>
					{this.props.content.sections[0] && this.props.content.sections[0].content && this.props.content.sections[0].content.changeType.map((section, i) => {
						return (
							<div className={`card ${section.style.className}`}>
								<h5 className="card-header" style={{ "background-color": "#274463", "color": "#ffffff" }}>{section.header.text}</h5>
								<div className="card-body" style={{ "padding": "0rem !important" }}>
									{section.options.length ? (<ul class="list-group list-group-flush" style={{ "list-style-type": "none" }}>
										{section.options.map(({ reportLink, reportTarget, secondaryLink, name }, index) => (
											<a tabIndex={0} onKeyDown={e => e.key === 'Enter' && this.handleClick(reportLink, secondaryLink, name)} onClick={()=>this.handleClick(reportLink, secondaryLink, name)}><li class="list-group-item report-changes-evenodd" style={{ "cursor":"pointer", "height": "85px" }} value={reportLink} key={`${reportLink}_${index}`}>{reportTarget}</li></a>
										))}
									</ul>) : ''}
								</div>
							</div>
						);
					})}
					{this.state.hasReportchangeLinkOpen ? <CustomModal
			paragraph=""
			title={this.props.content && this.props.content.sections[0] && this.props.content.sections[0].content && this.props.content.sections[0].content.popupMessage && this.props.content.sections[0].content.popupMessage.text}
			onHide={() => {
				this.onToggleDataModal()
			}}
			onModalButtonClick={() => {
				this.onToggleDataModal()
			}}
			primaryButton= {{
				id: '',
				href: '#',
				text: this.props.content && this.props.content.sections[0] && this.props.content.sections[0].content && this.props.content.sections[0].content.popupMessage && this.props.content.sections[0].content.popupOk.text,
				target: '_blank'
			}}
			show={this.state.isPopupOpen}
			  secondaryButton={null}
			closeLink={{
				image_url: '/src/resources/images/modal_close.png',
				altText: 'close',
				title: ''
			}}
	  />:""
  }
				</Row>
			</Container>
		);
	}
};



export default withRouter(DashboardReportChangesContent);
