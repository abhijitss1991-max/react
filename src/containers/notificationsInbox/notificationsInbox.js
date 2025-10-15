import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import htmlToReact from 'html-to-react';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';
import {
	fectchNotificationsInboxData, 
	readNotificationJSONData, 
	downloadAttachmentScanResult,
	fectchNotificationsAttachmentData
} from '../../actions/notificationsInbox/notificationsInboxActions';
import ErrorMessage from "../../components/errorMessage/errorMessage";
import CustomModal from '../../components/modal/customModal';
import Storage from '../../utils/storage';
import DashboardNotificationsInbox from '../../components/dashboardNotificationsInbox/dashboardNotificationsInbox';
import { ERROR_MESSAGES } from '../../resources/data/errorMessages';
import CONFIG from "../../config/index";
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';



class NotificationsInbox extends Component {
	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();
		this.state = {
            notificationData: {},
            decryptedContent:"",
			jsonData:[],
			loading: true,
			showScanningPopup: false,
			showVirusEffectedFilePopup: false,
			error: false,
			attachmentId: 0,
			attachmentDetails: {},
			langId: this.props.langCode
			//bannerText : document.getElementsByClassName('banner-headline')[0].innerHTML
        };
	}
	scrollToTop = () => {
		document.getElementsByClassName('menu-container')[0].scrollIntoView();
	};
	componentDidMount() {
		if(document.getElementsByClassName('menu-container')[0])this.scrollToTop()
		//for fetching json
		const defaultLangObj = this.state.langId ? this.state.langId : Storage.getItem('defaultLangCode');
		if (defaultLangObj) {
			this.props.readNotificationJSONData(defaultLangObj).then((jsonData) => {
				this.setState({jsonData : jsonData});  
			});
		} else {
			this.props.readNotificationJSONData('en').then((jsonData) => {
				this.setState({jsonData : jsonData});

			});
		}

		let authToken = Storage.getItem('token')
		let consumerAccountId = Storage.getItem('consumerAccountId')
        let userId = Storage.getItem('userId')
        let msgId = this.props.messageId;
        let notificationData = {
            authToken: authToken,
            consumerAccountId:consumerAccountId,
            messageId: msgId,
            userId:userId
        }
        if (consumerAccountId) {
            this.props.fectchNotificationsInboxData(notificationData).then((notiInboxData) => {
				if(notiInboxData && notiInboxData.statusCode == 200){
					//console.log(notiInboxData);
					this.setState({notificationData : notiInboxData});  
					if(notiInboxData.attachments.length > 0){
						this.setState({attachmentId : notiInboxData.attachments[0].id});  
					}
					this.setState({loading: false});
					//document.getElementsByClassName('banner-headline')[0].innerHTML = this.state.notificationData.subject;
				}else{
					this.setState({loading: false});
					this.setState({error: true});
				}
				
            });
        }
    }

	dataURLtoFile = (dataurl, filename) => {
        var arr = dataurl.split(','),
            mime = arr[0].match(/:(.*?);/)[1],
            bstr = window.atob(arr[1]), 
            n = bstr.length, 
            u8arr = new Uint8Array(n);
            
        while(n--){
            u8arr[n] = bstr.charCodeAt(n);
        }
        
        return new File([u8arr], filename, {type:mime});
    }

	/**
	 * Below function is to call service and download attachment when attachment icon is clicked 
	 */
	handelAttachment = () => {
		this.setState({loading: true});
		let authToken = Storage.getItem('token')
		let consumerAccountId = Storage.getItem('consumerAccountId')
        let userId = Storage.getItem('userId')
        let attachmentId = this.state.attachmentId;
        let attachmentData = {
            authToken: authToken,
            consumerAccountId:consumerAccountId,
            attachmentId: attachmentId,
            userId:userId
        }
        if (consumerAccountId && attachmentId) {
            this.props.fectchNotificationsAttachmentData(attachmentData).then((attachmentDetails) => {
				if(attachmentDetails && attachmentDetails.statusCode == 200){
					
					this.setState({attachmentDetails : attachmentDetails});  

					if(attachmentDetails){
						var file = this.dataURLtoFile('data:application/pdf;base64,'+ 
							encodeURI(this.state.attachmentDetails.content),
							this.state.notificationData.attachments[0].fileName);

						const fd = new FormData();
						fd.append('file',file);
						this.scanDoc(fd);
						this.setState({loading: false});
					}
				}else{
					this.setState({loading: false});
					this.setState({error: true});
				}
				
            });
        }
	}
	componentDidUpdate(prevProps){
		if(prevProps.langCode !== this.props.langCode){
			this.setState({loading: true});
			const defaultLangObj = this.props.langCode;
			if (defaultLangObj) {
				this.props.readNotificationJSONData(defaultLangObj).then((jsonData) => {
					this.setState({jsonData : jsonData});  
					this.setState({loading: false});
				});
			} else {
				this.props.readNotificationJSONData('en').then((jsonData) => {
					this.setState({jsonData : jsonData});
					this.setState({loading: false});
				});
			}
		}
	}
	// componentWillUnmount(){
	// 	document.getElementsByClassName('banner-headline')[0].innerHTML = this.state.bannerText;
	// }


    base64ToArrayBuffer(base64) {
		const binaryString = window.atob(base64);
		const binaryLen = binaryString.length;
		const bytes = new Uint8Array(binaryLen);
		for (let i = 0; i < binaryLen; i++) {
			const ascii = binaryString.charCodeAt(i);
			bytes[i] = ascii;
		}
		return bytes;
    }
    
    saveByteArray(fileName, byte, type) {
		if (window.navigator.msSaveOrOpenBlob) {
			navigator.msSaveOrOpenBlob(new Blob([byte], { type: type }), fileName);
		} else {
			const blob = new Blob([byte], { type: type });
			const link = document.createElement('a');
			link.style = 'display: none';
			const url = window.URL.createObjectURL(blob);
			link.href = url;
			link.download = fileName;
			document.body.appendChild(link);
			link.click();
			createSetTimeoutPolyFill(function () {
				document.body.removeChild(link);
				window.URL.revokeObjectURL(url);
			}, 100);
		}

	}

	scanDoc = (fd) => {
		this.setState({
			showScanningPopup: true
		});
		this.props.downloadAttachmentScanResult(fd)
			.then((uploadDocumentScanData) => {
				if (uploadDocumentScanData.statusCode === 200) {
					this.setState({
						showScanningPopup: false
					});
					this.saveByteArray(
						this.state.notificationData.attachments[0].fileName,
						this.base64ToArrayBuffer(this.state.attachmentDetails.content),
						this.state.notificationData.attachments[0].fileType
					);
				} else {
					this.setState({
						showScanningPopup: false,
						showVirusEffectedFilePopup: true,
					});
					return false;
				}
			}, (error) => {
				
				this.setState({
					showScanningPopup: false,
					showVirusEffectedFilePopup: true,
				});
				return false;
			});
	}
    
		renderComponents() {
			return (
				<ReactAux>
				<React.Fragment>
					<DashboardNotificationsInbox
						notificationData={this.state.notificationData} 
						jsonData={this.state.jsonData} 
						scanDoc={this.scanDoc}
						recieveDate={this.props.recieveDate}
						handelAttachment={this.handelAttachment}
						langCode={this.props.langCode}
						/>
						{this.showModal(
							this.state.jsonData && this.state.jsonData.content && 
							this.state.jsonData.content.sections[0].content
								.showScanningPopup
								? this.state.jsonData && this.state.jsonData.content && 
								this.state.jsonData.content.sections[0].content
								.showScanningPopup[0].scanPopupMsg
								: '',
							'showScanningPopup',
							true,
							true
						)}
						{this.showModal(
							this.state.jsonData && this.state.jsonData.content && 
							this.state.jsonData.content.sections[0].content
							.showScanningPopup
							? this.state.jsonData && this.state.jsonData.content && 
							this.state.jsonData.content.sections[0].content
							.showScanningPopup[0].scanErrorMsg
								: '',
							'showVirusEffectedFilePopup',
							true,
							true
						)}
				</React.Fragment>
			</ReactAux>	
		);
    }

	render() {
		return (
			<ReactAux>
					<React.Fragment>
					{this.state.loading ? (
						<Loader />
					) : (
						<React.Fragment>
						{this.state.error ? (
							<ErrorMessage text={ERROR_MESSAGES[Storage.getItem("defaultLangCode")
							? Storage.getItem("defaultLangCode") : CONFIG.defaultLang]} />
						) : (
						<React.Fragment>
							{this.state.notificationData && this.renderComponents()}
						</React.Fragment>
						)}
					</React.Fragment>
					)}
				</React.Fragment>
			</ReactAux>
		);
	}


	//scanning modal
	showModal = (message, key, isError = false, manageState = false, deletePopup = false) => {
		let jsonDataText = null
		if(this.state.jsonData.content && this.state.jsonData.content.sections && this.state.jsonData.content.sections.length > 0 ){
			jsonDataText = this.state.jsonData.content.sections[0].content
		}
		const config = {
			id: '4085',
			title: '',
			iconDetails: {
				url: isError ? (key === 'showScanningPopup') ? jsonDataText && jsonDataText.showScanningPopup[0].updateIcon : 
				jsonDataText && jsonDataText.showScanningPopup[0].errorIcon : jsonDataText && jsonDataText.showScanningPopup[0].successIcon,
				altText: isError ? 'error' : 'success'
			},
			guidelineInfo: {
				config: {
					id: '4089',
					align: '',
					theme: ''
				},
				content: {
					title: '',
					iconDetails: {
						url: '',
						altText: ''
					},
					guidelines: []
				}
			},
			primaryButton: (key !== 'showScanningPopup') ? {
				id: '4086',
				href: '#',
				name: 'okButton',
				text: jsonDataText && jsonDataText.showScanningPopup[0].okButtonText ? jsonDataText.showScanningPopup[0].okButtonText : '',
				target: '_self'
			} : null,
			closeLink: {
				id: '6118',
				url: '#closelink',
				title: '',
				altText: 'close',
				image_url: (key !== 'showScanningPopup') ? jsonDataText && jsonDataText.showScanningPopup[0].closeIcon : ''
			},
			paragraph: message
		};
		return this.renderModal(config, key, manageState, deletePopup);
	};
	renderModal = (config, key, manageState, deletePopup) => {
		return (
			<CustomModal
				{...config}
				size="lg"
				show={manageState ? this.state[key] : this.props[key]}
				onHide={() => {
					this.handleClose(key, manageState);
				}}
				onModalButtonClick={() => {
					deletePopup
						? this.deleteConfirm()
						: this.handleClose(key, manageState);
				}}
			/>
		);
	};

	handleClose = (ModalName, manageState) => {
		if (manageState) {
			this.setState({ [ModalName]: false });
		} else {
			this.props.setUploadDataValue(ModalName, false);
		}
	};
	deleteConfirm = () => {
		const { documentId } = this.state;
		const { deleteDocument, setUploadDataValue } = this.props;
		if (documentId) {
			deleteDocument(documentId).then(res => {
				if (res.success) {
					let uploadedDocData = this.props.uploadedDocData.map(o => ({ ...o }));
					let uploadSubmitData = this.props.uploadSubmitData.map(o => ({
						...o
					}));

					uploadSubmitData = uploadSubmitData.filter(
						submitRow => submitRow.id !== documentId
					);

					uploadedDocData = uploadedDocData.filter(
						submitRow => submitRow.id !== documentId
					);

					setUploadDataValue('uploadedDocData', uploadedDocData);
					setUploadDataValue('uploadSubmitData', uploadSubmitData);
				}
			});
		}

		this.setState({ showConfirmPopup: false, documentId: false });
	};
}

const mapStateToProps = state => ({
    notificationsInboxData : state.notificationsInboxReducer
		.notificationsInboxData.notificationsInboxData,
})

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		readNotificationJSONData,
		fectchNotificationsInboxData,
		downloadAttachmentScanResult,
		fectchNotificationsAttachmentData
	},
	dispatch
);

export default connect(mapStateToProps, mapDispatchToProps)(NotificationsInbox);
